import { describe, it, expect } from 'vitest';

describe('@briefmate/api — smoke test', () => {
  it('should have a valid package.json', async () => {
    const pkg = await import('../package.json');
    expect(pkg.name).toBe('@briefmate/api');
    expect(pkg.scripts).toHaveProperty('test');
  });
});
