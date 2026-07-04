import { describe, it, expect } from 'vitest';

describe('@briefmate/web — smoke test', () => {
  it('should have a valid package.json', async () => {
    const pkg = await import('../package.json');
    expect(pkg.name).toBe('@briefmate/web');
  });

  it('should resolve @briefmate/shared module', async () => {
    const shared = await import('@briefmate/shared');
    expect(shared).toBeDefined();
  });
});
