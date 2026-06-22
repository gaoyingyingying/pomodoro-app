# Personal Signature Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a persisted personal signature to the Pomodoro card with a hover/focus edit affordance.

**Architecture:** Keep signature persistence in a focused localStorage utility, keep signature UI in small presentational components, and let `App.tsx` coordinate reading/saving state. The signature sits under the existing title copy and does not affect timer, task prompt, or history behavior.

**Tech Stack:** React 18, TypeScript, Tailwind CSS, Vite, Vitest, React Testing Library.

## Global Constraints

- Default signature is `世上无难事，只怕有心人`.
- Signature can be edited repeatedly and saved to localStorage.
- Empty or whitespace-only saved input falls back to the default signature.
- Edit control appears on signature-area hover and focus; on touch/mobile it remains subtly visible.
- UI must match the existing soft card/modal Tailwind style.

---

## File Structure

- Create `src/utils/signatureStorage.ts` for localStorage read/save helpers.
- Create `src/utils/signatureStorage.test.ts` for storage behavior.
- Create `src/components/SignatureDisplay.tsx` for the displayed signature and hover/focus edit button.
- Create `src/components/SignaturePrompt.tsx` for the edit modal.
- Modify `src/App.tsx` to load, display, edit, and persist the signature.
- Modify `src/App.test.tsx` to test display, editing, persistence, and existing Pomodoro behavior.

## Tasks

### Task 1: Signature storage utility

**Files:**
- Create: `src/utils/signatureStorage.ts`
- Test: `src/utils/signatureStorage.test.ts`

**Interfaces:**
- Produces: `DEFAULT_SIGNATURE`, `SIGNATURE_STORAGE_KEY`, `readSignature()`, `saveSignature(signature: string): string`.

- [ ] Write failing tests for default read, saved read, trimmed save, and whitespace fallback.
- [ ] Run `npm test -- src/utils/signatureStorage.test.ts` and confirm red.
- [ ] Implement the utility.
- [ ] Run the storage utility test and confirm green.

### Task 2: Signature UI and App integration

**Files:**
- Create: `src/components/SignatureDisplay.tsx`
- Create: `src/components/SignaturePrompt.tsx`
- Modify: `src/App.tsx`
- Test: `src/App.test.tsx`

**Interfaces:**
- Consumes: `readSignature()`, `saveSignature(signature)`.
- Produces: rendered signature, `编辑个性签名` button, `编辑个性签名` dialog, saved updated signature.

- [ ] Add failing app tests for default signature display, editing/saving, and loading saved signature.
- [ ] Run `npm test -- src/App.test.tsx` and confirm red.
- [ ] Implement display and prompt components.
- [ ] Integrate signature state into `App.tsx`.
- [ ] Run app tests and confirm green.

### Task 3: Full verification

**Files:**
- All changed source and tests.

**Interfaces:**
- Verifies the complete app still works.

- [ ] Run `npm test`.
- [ ] Run `npm run build`.
- [ ] Report exact output.

## Self-Review

- Spec coverage: default signature, repeat edit, save, hover/focus edit affordance, and style fit are covered.
- Placeholder scan: no placeholders.
- Type consistency: storage utility and App/component props use the same `string` signature contract.
