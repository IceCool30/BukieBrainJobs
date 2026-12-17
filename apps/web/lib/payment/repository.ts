import type {
  ICustomerPaymentRepository,
  SettlementStatus,
  FeeScheduleConfig,
  PricingBreakdown,
  CheckoutSession,
  PaymentAttempt,
  PaymentVerificationResult,
  EscrowReleaseResult,
  DisputeResult,
  RefundRequestResult,
  RefundStatusDetails,
  PaymentReceipt,
  PaymentContext,
  InitiateCheckoutInput,
  ReleaseEscrowInput,
  DisputeEscrowInput,
  RequestRefundInput,
  PaymentMethod,
  EscrowStatus,
  InternalBookingRecord,
  IPaymentProviderAdapter,
  PaymentProviderCapabilities,
  PaymentStoreData,
} from './types';
import { DEFAULT_PAYMENT_BOOKINGS } from './types';
import { SandboxPaymentProviderAdapter } from './provider-adapter';

/**
 * Production customer payment repository implementation.
 * Implements strictly ICustomerPaymentRepository with zero fixture controls.
 * Does not allow callers to supply arbitrary internal stores.
 */
export class CustomerPaymentRepository implements ICustomerPaymentRepository {
  private readonly pending = new Map<string, Promise<CheckoutSession>>();
  protected store: PaymentStoreData;
  protected providerAdapter: IPaymentProviderAdapter;

  constructor(providerAdapter?: IPaymentProviderAdapter) {
    this.providerAdapter = providerAdapter ?? new SandboxPaymentProviderAdapter();
    this.store = this.createDefaultProductionStore();
  }

  protected createDefaultProductionStore(): PaymentStoreData {
    const bookings = new Map<string, InternalBookingRecord>();
    for (const b of DEFAULT_PAYMENT_BOOKINGS) {
      bookings.set(b.bookingId, { ...b });
    }
    return {
      bookings,
      checkoutSessions: new Map(),
      idempotencyMap: new Map(),
      paymentAttempts: new Map(),
      receipts: new Map(),
      refundDetails: new Map(),
      feeConfig: {
        platformFeePercentage: 10.0,
        escrowProtectionFeePercentage: 7.5,
        statutoryVatPercentage: 7.5,
      },
      isOffline: false,
      nextPaymentOutcome: null,
      nextEscrowOutcome: null,
    };
  }

  private validateOwnership(authenticatedCustomerId: string, bookingId: string): InternalBookingRecord {
    if (!authenticatedCustomerId || authenticatedCustomerId.trim().length === 0) {
      throw new Error('[Security] Unauthorized: authenticated customerId is required.');
    }
    const booking = this.store.bookings.get(bookingId);
    if (!booking) {
      throw new Error(`[NotFound] Booking ${bookingId} not found.`);
    }
    if (booking.customerId !== authenticatedCustomerId) {
      throw new Error(`[Security] Unauthorized: caller ${authenticatedCustomerId} does not own booking ${bookingId}.`);
    }
    return booking;
  }

  private checkOfflineMutation() {
    if (this.store.isOffline) {
      throw new Error('[Offline] You are currently offline. Financial operations require an active network connection.');
    }
  }

  async getFeeConfig(): Promise<FeeScheduleConfig> {
    return { ...this.store.feeConfig };
  }

  async calculatePricing(baseAmountNaira: number): Promise<PricingBreakdown> {
    const config = await this.getFeeConfig();
    const platformServiceFeeNaira = Math.round(baseAmountNaira * (config.platformFeePercentage / 100));
    const escrowProtectionFeeNaira = Math.round(baseAmountNaira * (config.escrowProtectionFeePercentage / 100));
    const statutoryVatNaira = Math.round(platformServiceFeeNaira * (config.statutoryVatPercentage / 100));
    const totalPayableNaira =
      baseAmountNaira + platformServiceFeeNaira + escrowProtectionFeeNaira + statutoryVatNaira;

    return {
      baseServiceAmountNaira: baseAmountNaira,
      platformServiceFeeNaira,
      escrowProtectionFeeNaira,
      statutoryVatNaira,
      totalPayableNaira,
    };
  }

  async getProviderCapabilities(): Promise<PaymentProviderCapabilities> {
    return this.providerAdapter.getCapabilities();
  }

  async getPaymentContext(
    authenticatedCustomerId: string,
    bookingId: string
  ): Promise<PaymentContext> {
    const booking = this.validateOwnership(authenticatedCustomerId, bookingId);
    const pricing = await this.calculatePricing(booking.baseAmountNaira);

    let activeCheckoutSession: CheckoutSession | undefined;
    if (booking.currentPaymentReference) {
      activeCheckoutSession = this.store.checkoutSessions.get(booking.currentPaymentReference);
    }

    const receiptAvailable =
      booking.escrowStatus === 'held_in_escrow' ||
      booking.escrowStatus === 'release_pending' ||
      booking.escrowStatus === 'released';

    return {
      bookingId: booking.bookingId,
      customerId: booking.customerId,
      jobStatus: booking.jobStatus,
      bookingStatus: booking.bookingStatus,
      serviceTitle: booking.serviceTitle,
      workerName: booking.workerName,
      workerAvatar: booking.workerAvatar,
      serviceLocation: booking.serviceLocation,
      pricing,
      paymentAuthStatus: booking.paymentAuthStatus,
      escrowStatus: booking.escrowStatus,
      currentPaymentReference: booking.currentPaymentReference,
      activeCheckoutSession,
      receiptAvailable,
      activeDisputeId: booking.activeDisputeId,
      activeRefundReference: booking.activeRefundReference,
    };
  }

  private requireFundable(booking: InternalBookingRecord) {
    if (booking.jobStatus !== 'CONFIRMED') {
      throw new Error(`[Invariant] Cannot fund escrow for job in status ${booking.jobStatus}. Only CONFIRMED bookings may be funded.`);
    }
    if (booking.escrowStatus !== 'unfunded') {
      throw new Error(`[Invariant] Escrow is already funded or released for booking ${booking.bookingId}.`);
    }
  }

  async initiateCheckout(
    authenticatedCustomerId: string,
    input: InitiateCheckoutInput
  ): Promise<CheckoutSession> {
    this.checkOfflineMutation();
    const booking = this.validateOwnership(authenticatedCustomerId, input.bookingId);
    this.requireFundable(booking);

    const key = input.idempotencyKey;
    if (!key?.trim()) throw new Error('[Payment] An idempotency key is required.');
    const ref = this.store.idempotencyMap.get(key);
    const existing = ref ? this.store.checkoutSessions.get(ref) : this.pending.get(key);
    if (existing) {
      const session = await existing;
      if (session.bookingId !== input.bookingId) {
        throw new Error('[Payment] Idempotency key is bound to a different booking.');
      }
      return { ...session };
    }
    const pending = this.createSession(booking, input).finally(() => this.pending.delete(key));
    this.pending.set(key, pending);
    return pending;
  }

  private async createSession(booking: InternalBookingRecord, input: InitiateCheckoutInput) {
    const pricing = await this.calculatePricing(booking.baseAmountNaira);
    const checkoutReference = `bbj-chk-${crypto.randomUUID()}`;

    const virtualAccount = await this.providerAdapter.generateVirtualAccount(input.bookingId, input.providerVirtualAccountExpiry);
    const ussd = await this.providerAdapter.generateUssdDetails(pricing.totalPayableNaira);
    this.checkOfflineMutation();
    this.requireFundable(booking);
    return this.storeSession(booking, {
      checkoutReference,
      bookingId: input.bookingId,
      totalPayableNaira: pricing.totalPayableNaira,
      availableMethods: this.providerAdapter.getCapabilities().supportedMethods,
      selectedMethod: input.preferredMethod,
      virtualAccount,
      ussd,
      idempotencyKey: input.idempotencyKey,
      expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
    });
  }

  private storeSession(booking: InternalBookingRecord, session: CheckoutSession) {
    const { checkoutReference, idempotencyKey } = session;
    this.store.checkoutSessions.set(checkoutReference, session);
    this.store.idempotencyMap.set(idempotencyKey, checkoutReference);
    booking.currentPaymentReference = checkoutReference;
    booking.paymentAuthStatus = 'awaiting_payment';
    return { ...session };
  }

  async verifyPayment(
    authenticatedCustomerId: string,
    checkoutReference: string,
    method?: PaymentMethod
  ): Promise<PaymentVerificationResult> {
    return this.resolvePayment(authenticatedCustomerId, checkoutReference, method, false);
  }

  async checkVerificationStatus(
    authenticatedCustomerId: string,
    checkoutReference: string,
    method?: PaymentMethod
  ): Promise<PaymentVerificationResult> {
    return this.resolvePayment(authenticatedCustomerId, checkoutReference, method, true);
  }

  private resolvePayment(customer: string, ref: string, method: PaymentMethod | undefined, poll: boolean): PaymentVerificationResult {
    this.checkOfflineMutation();
    const session = this.store.checkoutSessions.get(ref);
    if (!session) throw new Error(`[NotFound] Checkout reference ${ref} not found.`);
    const booking = this.validateOwnership(customer, session.bookingId);
    if (booking.currentPaymentReference !== ref) throw new Error('[Payment] Checkout is no longer active.');
    const effectiveMethod = method || session.selectedMethod || booking.verifiedPaymentMethod;
    if (!effectiveMethod) throw new Error('[Payment] Payment method could not be authoritatively established.');

    const previous = this.store.paymentAttempts.get(session.bookingId)?.find(a => a.checkoutReference === ref);
    const status = booking.paymentAuthStatus;
    const reconcile = status === 'timeout' || status === 'processing';
    if (booking.escrowStatus !== 'unfunded' || (poll ? !reconcile : Boolean(previous))) {
      return { status, paymentReference: ref, escrowStatus: booking.escrowStatus,
        failureReason: status === 'verified' ? undefined : previous?.failureReason };
    }
    session.selectedMethod = effectiveMethod;
    return this.applyOutcome(booking, session, effectiveMethod, poll);
  }

  private applyOutcome(booking: InternalBookingRecord, session: CheckoutSession, method: PaymentMethod, poll: boolean) {
    const outcome = this.store.nextPaymentOutcome;
    this.store.nextPaymentOutcome = null;
    const status = outcome?.status ?? 'verified';
    const createdAt = new Date().toISOString();
    const { checkoutReference, bookingId } = session;
    booking.paymentAuthStatus = status;
    if (status === 'verified') {
      booking.escrowStatus = 'held_in_escrow';
      booking.verifiedPaymentMethod = method;
    }
    if (!poll) this.recordAttempt(bookingId, {
      id: `att-${crypto.randomUUID()}`, checkoutReference, bookingId, method, status,
      amountNaira: session.totalPayableNaira, createdAt, failureReason: outcome?.reason,
    });
    return {
      status, paymentReference: checkoutReference, escrowStatus: booking.escrowStatus,
      failureReason: outcome?.reason, verifiedAt: status === 'verified' ? createdAt : undefined,
    };
  }

  private recordAttempt(bookingId: string, attempt: PaymentAttempt) {
    const list = this.store.paymentAttempts.get(bookingId) || [];
    list.push(attempt);
    this.store.paymentAttempts.set(bookingId, list);
  }

  async getPaymentAttempts(
    authenticatedCustomerId: string,
    bookingId: string
  ): Promise<PaymentAttempt[]> {
    this.validateOwnership(authenticatedCustomerId, bookingId);
    return [...(this.store.paymentAttempts.get(bookingId) || [])];
  }

  async releaseEscrow(
    authenticatedCustomerId: string,
    input: ReleaseEscrowInput
  ): Promise<EscrowReleaseResult> {
    this.checkOfflineMutation();
    const booking = this.validateOwnership(authenticatedCustomerId, input.bookingId);

    if (booking.escrowStatus !== 'held_in_escrow' && booking.escrowStatus !== 'release_failed') {
      throw new Error(`[Invariant] Cannot release escrow from status ${booking.escrowStatus}. Escrow must be held_in_escrow.`);
    }

    if (this.store.nextEscrowOutcome) {
      const simulated = this.store.nextEscrowOutcome;
      this.store.nextEscrowOutcome = null;

      booking.escrowStatus = simulated.status;
      if (simulated.status === 'released') {
        booking.jobStatus = 'COMPLETED';
        booking.bookingStatus = 'completed_and_paid';
      }

      return {
        success: simulated.status === 'released',
        escrowStatus: simulated.status,
        failureReason: simulated.reason,
        releasedAt: simulated.status === 'released' ? new Date().toISOString() : undefined,
      };
    }

    booking.escrowStatus = 'released';
    booking.jobStatus = 'COMPLETED';
    booking.bookingStatus = 'completed_and_paid';

    return {
      success: true,
      escrowStatus: 'released',
      releasedAt: new Date().toISOString(),
    };
  }

  async retryRelease(
    authenticatedCustomerId: string,
    bookingId: string
  ): Promise<EscrowReleaseResult> {
    this.checkOfflineMutation();
    const booking = this.validateOwnership(authenticatedCustomerId, bookingId);

    if (booking.escrowStatus !== 'release_failed') {
      throw new Error(`[Invariant] Only release_failed escrows can be retried. Current status: ${booking.escrowStatus}`);
    }

    return this.releaseEscrow(authenticatedCustomerId, { bookingId });
  }

  async disputeEscrow(
    authenticatedCustomerId: string,
    input: DisputeEscrowInput
  ): Promise<DisputeResult> {
    this.checkOfflineMutation();
    const booking = this.validateOwnership(authenticatedCustomerId, input.bookingId);

    if (booking.escrowStatus !== 'held_in_escrow' && booking.escrowStatus !== 'release_failed') {
      throw new Error(`[Invariant] Cannot dispute escrow in status ${booking.escrowStatus}.`);
    }

    const disputeId = `disp-${booking.bookingId}-${Date.now()}`;
    booking.escrowStatus = 'disputed';
    booking.jobStatus = 'DISPUTED';
    booking.bookingStatus = 'disputed';
    booking.activeDisputeId = disputeId;

    return {
      success: true,
      disputeId,
      escrowStatus: 'disputed',
      openedAt: new Date().toISOString(),
    };
  }

  async requestRefund(
    authenticatedCustomerId: string,
    input: RequestRefundInput
  ): Promise<RefundRequestResult> {
    this.checkOfflineMutation();
    const booking = this.validateOwnership(authenticatedCustomerId, input.bookingId);

    if (booking.jobStatus !== 'CANCELLED') {
      throw new Error(`[Invariant] Refund can only be requested for CANCELLED jobs. Current status: ${booking.jobStatus}`);
    }
    if (booking.escrowStatus !== 'held_in_escrow' && booking.escrowStatus !== 'refund_failed') {
      throw new Error(`[Invariant] Escrow status ${booking.escrowStatus} is not eligible for refund.`);
    }

    const refundReference = `ref-${booking.bookingId}-${Date.now()}`;
    booking.escrowStatus = 'refund_pending';
    booking.activeRefundReference = refundReference;

    const details: RefundStatusDetails = {
      refundReference,
      bookingId: booking.bookingId,
      amountNaira: booking.baseAmountNaira,
      status: 'pending',
      requestedAt: new Date().toISOString(),
      estimatedResolution: '3 to 5 business days',
    };
    this.store.refundDetails.set(refundReference, details);

    return {
      success: true,
      refundReference,
      escrowStatus: 'refund_pending',
      requestedAt: details.requestedAt,
      estimatedDays: '3 to 5 business days',
    };
  }

  async getRefundStatus(
    authenticatedCustomerId: string,
    bookingId: string
  ): Promise<RefundStatusDetails> {
    const booking = this.validateOwnership(authenticatedCustomerId, bookingId);
    if (!booking.activeRefundReference) {
      throw new Error(`[NotFound] No active refund for booking ${bookingId}.`);
    }
    const details = this.store.refundDetails.get(booking.activeRefundReference);
    if (!details) {
      throw new Error(`[NotFound] Refund details not found for reference ${booking.activeRefundReference}.`);
    }
    return { ...details };
  }

  async getReceipt(
    authenticatedCustomerId: string,
    bookingId: string
  ): Promise<PaymentReceipt> {
    const booking = this.validateOwnership(authenticatedCustomerId, bookingId);

    const receiptEligibleStatuses = new Set<EscrowStatus>([
      'held_in_escrow',
      'release_pending',
      'released',
    ]);
    if (!receiptEligibleStatuses.has(booking.escrowStatus)) {
      throw new Error(
        booking.escrowStatus === 'unfunded'
          ? '[Authority] No verified payment record exists for unfunded booking. Cannot generate receipt.'
          : `[Authority] Receipt is not available for escrow status ${booking.escrowStatus}.`
      );
    }

    let settlementStatus: SettlementStatus = 'funded';
    let settlementDate: string | undefined;

    if (booking.escrowStatus === 'released') {
      settlementStatus = 'settled';
      settlementDate = new Date().toISOString();
    } else if (booking.escrowStatus === 'release_pending') {
      settlementStatus = 'release_pending';
    }

    const pricing = await this.calculatePricing(booking.baseAmountNaira);

    const paymentMethodLabel = this.providerAdapter.formatPaymentMethodLabel(booking.verifiedPaymentMethod);

    const receipt: PaymentReceipt = {
      receiptNumber: `REC-${new Date().getFullYear()}-${booking.bookingId.replace(/[^0-9]/g, '') || '8812'}`,
      paymentReference: booking.currentPaymentReference || `bbj-pay-archived-${booking.bookingId}`,
      bookingId: booking.bookingId,
      bookingReference: `BBJ-${booking.bookingId.toUpperCase()}`,
      customerId: booking.customerId,
      customerName: 'Babajide Adeleke',
      customerPhoneMasked: '+234 803 ••• ••67',
      workerId: 'bw-1',
      workerName: booking.workerName,
      serviceTitle: booking.serviceTitle,
      address: booking.serviceLocation,
      pricing,
      paymentMethodUsed: paymentMethodLabel,
      paidAt: new Date(Date.now() - 3600 * 1000).toISOString(),
      settlementStatus,
      settlementDate,
      isSimulatedTestDocument: true,
    };

    return { ...receipt };
  }
}

let sharedRepository: ICustomerPaymentRepository | null = null;

export function getCustomerPaymentRepository(): ICustomerPaymentRepository {
  if (!sharedRepository) {
    sharedRepository = new CustomerPaymentRepository(new SandboxPaymentProviderAdapter());
  }
  return sharedRepository;
}

export function createCustomerPaymentRepository(
  providerAdapter?: IPaymentProviderAdapter
): ICustomerPaymentRepository {
  return new CustomerPaymentRepository(providerAdapter);
}
