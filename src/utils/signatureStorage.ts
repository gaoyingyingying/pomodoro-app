export const DEFAULT_SIGNATURE = '世上无难事，只怕有心人';
export const SIGNATURE_STORAGE_KEY = 'pomodoro-signature';

export function readSignature(): string {
  try {
    const savedSignature = window.localStorage.getItem(SIGNATURE_STORAGE_KEY)?.trim();

    return savedSignature || DEFAULT_SIGNATURE;
  } catch {
    return DEFAULT_SIGNATURE;
  }
}

export function saveSignature(signature: string): string {
  const nextSignature = signature.trim() || DEFAULT_SIGNATURE;

  try {
    window.localStorage.setItem(SIGNATURE_STORAGE_KEY, nextSignature);
  } catch {
    return readSignature();
  }

  return nextSignature;
}
