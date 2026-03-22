import { checkRateLimit } from '@/lib/rateLimit';

describe('checkRateLimit', () => {
  it('初回リクエストは許可される', () => {
    const ip = 'test-ip-' + Date.now();
    expect(checkRateLimit(ip)).toBe(true);
  });

  it('制限回数以内のリクエストは許可される', () => {
    const ip = 'test-ip-multi-' + Date.now();
    expect(checkRateLimit(ip, { windowMs: 60000, maxRequests: 3 })).toBe(true);
    expect(checkRateLimit(ip, { windowMs: 60000, maxRequests: 3 })).toBe(true);
    expect(checkRateLimit(ip, { windowMs: 60000, maxRequests: 3 })).toBe(true);
  });

  it('制限回数を超えるとリクエストが拒否される', () => {
    const ip = 'test-ip-over-' + Date.now();
    const config = { windowMs: 60000, maxRequests: 2 };
    expect(checkRateLimit(ip, config)).toBe(true);
    expect(checkRateLimit(ip, config)).toBe(true);
    expect(checkRateLimit(ip, config)).toBe(false);
  });

  it('異なるIPアドレスは独立してカウントされる', () => {
    const ts = Date.now();
    const ip1 = 'test-ip-a-' + ts;
    const ip2 = 'test-ip-b-' + ts;
    const config = { windowMs: 60000, maxRequests: 1 };

    expect(checkRateLimit(ip1, config)).toBe(true);
    expect(checkRateLimit(ip1, config)).toBe(false);
    expect(checkRateLimit(ip2, config)).toBe(true);
  });

  it('ウィンドウ期間経過後にカウントがリセットされる', () => {
    const ip = 'test-ip-reset-' + Date.now();
    const config = { windowMs: 1, maxRequests: 1 };

    expect(checkRateLimit(ip, config)).toBe(true);

    // Wait for window to expire
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        expect(checkRateLimit(ip, config)).toBe(true);
        resolve();
      }, 10);
    });
  });
});
