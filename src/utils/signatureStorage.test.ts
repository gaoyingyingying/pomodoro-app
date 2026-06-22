import { beforeEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_SIGNATURE,
  SIGNATURE_STORAGE_KEY,
  readSignature,
  saveSignature,
} from './signatureStorage';

describe('signatureStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns the default signature when nothing is saved', () => {
    expect(readSignature()).toBe('世上无难事，只怕有心人');
    expect(DEFAULT_SIGNATURE).toBe('世上无难事，只怕有心人');
  });

  it('returns a saved signature from localStorage', () => {
    localStorage.setItem(SIGNATURE_STORAGE_KEY, '今天只做最重要的一件事');

    expect(readSignature()).toBe('今天只做最重要的一件事');
  });

  it('trims saved signatures before persisting them', () => {
    expect(saveSignature('  先完成，再完美  ')).toBe('先完成，再完美');
    expect(localStorage.getItem(SIGNATURE_STORAGE_KEY)).toBe('先完成，再完美');
  });

  it('falls back to the default signature when saving whitespace', () => {
    expect(saveSignature('   ')).toBe(DEFAULT_SIGNATURE);
    expect(localStorage.getItem(SIGNATURE_STORAGE_KEY)).toBe(DEFAULT_SIGNATURE);
  });
});
