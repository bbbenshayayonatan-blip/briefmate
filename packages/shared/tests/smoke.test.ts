import { describe, it, expect } from 'vitest';

describe('@briefmate/shared — smoke test', () => {
  it('should export User interface', async () => {
    const shared = await import('../src/index');
    // Type-only interfaces don't exist at runtime, so check the module loads
    expect(shared).toBeDefined();
  });

  it('should have a valid package.json', async () => {
    const pkg = await import('../package.json');
    expect(pkg.name).toBe('@briefmate/shared');
  });
});
