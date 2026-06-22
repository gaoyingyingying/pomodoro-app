import { describe, expect, it } from 'vitest';
import { formatSeconds } from './time';

describe('formatSeconds', () => {
  it('formats 25 minutes as 25:00', () => {
    expect(formatSeconds(1500)).toBe('25:00');
  });

  it('pads minutes and seconds with leading zeros', () => {
    expect(formatSeconds(60)).toBe('01:00');
    expect(formatSeconds(5)).toBe('00:05');
    expect(formatSeconds(0)).toBe('00:00');
  });
});
