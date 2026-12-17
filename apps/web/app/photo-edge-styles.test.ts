import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const styles = readFileSync('app/globals.css', 'utf8');

describe('shared photo edge treatment', () => {
  it('keeps edge blending narrow for photos, wide photos, and portraits', () => {
    expect(styles).toMatch(/\.bbj-photo,\s*\.bbj-portrait\s*\{[^}]*--fade:\s*4%;/s);
    expect(styles).toMatch(/\.bbj-photo-wide\s*\{[^}]*--fade:\s*8%;/s);
    expect(styles).toMatch(/\.bbj-portrait\s*\{[^}]*--fade:\s*5%;/s);
    expect(styles).toMatch(/radial-gradient\(ellipse farthest-corner,\s*#000 82%,\s*rgb\(0 0 0 \/ 92%\) 94%,\s*rgb\(0 0 0 \/ 60%\) 100%\)/);
  });
});
