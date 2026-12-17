import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const files = ['AGENTS.md', 'CLAUDE.md', '.clinerules'];
const skills = [
  'mr-solomon-nine-command-engineering-loop',
  'mr-solomon-natural-voice',
  'bukiebrainjobs-content-style',
  'bukiebrainjobs-outlier-design-system',
  'bukiebrainjobs-experience-standards',
  'gemini-frontend-design',
  'shadcn',
  'emil-design-eng',
  'web-design-guidelines',
  'agent-skills-test-driven-development',
  'human-production-engineering',
];
const row = skill => `- ${skill}: APPLIED`;
const declaration = ['SKILL GATE', ...skills.map(row), 'GATE PASSED'].join('\n');

function fixture(t) {
  const home = mkdtempSync(join(tmpdir(), 'bbj-skill-gate-'));
  const root = join(home, 'repo');
  t.after(() => rmSync(home, { recursive: true, force: true }));
  mkdirSync(join(root, 'scripts'), { recursive: true });
  copyFileSync(new URL('./check-skill-gate.sh', import.meta.url), join(root, 'scripts/check-skill-gate.sh'));
  for (const file of files) writeFileSync(join(root, file), declaration);
  for (const skill of skills) {
    const dir = join(root, '.agents/skills', skill);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'SKILL.md'), `---\nname: ${skill}\n---\n`);
  }
  return { home, root, run: () => spawnSync('bash', ['scripts/check-skill-gate.sh'], { cwd: root, encoding: 'utf8' }) };
}

test('accepts complete declarations without global installs or specialist skills', t => {
  const result = fixture(t).run();
  assert.equal(result.status, 0, result.stdout);
  assert.match(result.stdout, /11 mandatory skills/);
});

test('accepts Windows line endings, specialist notes and specific scope reasons', t => {
  const { root, run } = fixture(t);
  const gate = declaration.replace(row('shadcn'), '- shadcn: OUT OF SCOPE (no component change)');
  writeFileSync(join(root, files[0]), `${gate}\nOptional: reverse-engineer-anything, ui-ux-pro-max`.replaceAll('\n', '\r\n'));
  assert.equal(run().status, 0);
});

for (const file of files) {
  test(`rejects an absent ${file}`, t => {
    const { root, run } = fixture(t);
    rmSync(join(root, file));
    assert.equal(run().status, 1);
  });
  for (const skill of skills) {
    test(`${file} must declare ${skill}, not just mention it`, t => {
      const { root, run } = fixture(t);
      writeFileSync(join(root, file), `${declaration.replace(row(skill) + '\n', '')}\n${row(skill)}`);
      const result = run();
      assert.equal(result.status, 1, result.stdout);
      assert.ok(result.stdout.includes(file) && result.stdout.includes(skill), result.stdout);
    });
  }
}

for (const skill of ['bukiebrainjobs-trades-design-system', 'reverse-engineer-anything', 'ui-ux-pro-max', 'shadcn']) {
  test(`rejects an extra gate entry for ${skill}`, t => {
    const { root, run } = fixture(t);
    writeFileSync(join(root, files[0]), declaration.replace('GATE PASSED', `${row(skill)}\nGATE PASSED`));
    assert.equal(run().status, 1);
  });
}

for (const token of ['SKILL GATE', 'GATE PASSED', 'APPLIED']) {
  test(`rejects a malformed declaration without ${token}`, t => {
    const { root, run } = fixture(t);
    writeFileSync(join(root, '.clinerules'), declaration.replace(token, 'OUT OF SCOPE'));
    assert.equal(run().status, 1);
  });
}

test('rejects a missing local skill even with a complete declaration', t => {
  const { root, run } = fixture(t);
  rmSync(join(root, '.agents/skills/emil-design-eng/SKILL.md'));
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /emil-design-eng/);
});

test('rejects a skill copied to the wrong directory', t => {
  const { root, run } = fixture(t);
  writeFileSync(join(root, '.agents/skills/shadcn/SKILL.md'), '---\nname: different\n---\n');
  assert.equal(run().status, 1);
});

for (const file of ['.clinerules', '.claude/CLAUDE.md']) {
  test(`checks ${file} in the parent only when present`, t => {
    const { home, run } = fixture(t);
    mkdirSync(join(home, '.claude'));
    writeFileSync(join(home, file), declaration);
    assert.equal(run().status, 0);
    writeFileSync(join(home, file), declaration.replace(row('web-design-guidelines'), ''));
    assert.equal(run().status, 1);
  });
}
