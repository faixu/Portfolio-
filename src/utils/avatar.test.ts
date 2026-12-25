import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AVATAR_STORAGE_KEY,
  calculateResizedDimensions,
  clearStoredAvatar,
  getInitials,
  MAX_AVATAR_FILE_BYTES,
  readStoredAvatar,
  saveStoredAvatar,
  validateAvatarFile,
} from './avatar';

test('validateAvatarFile accepts valid PNG/JPG/WebP/GIF images under 5 MB', () => {
  assert.deepEqual(validateAvatarFile({ type: 'image/png', size: 120_000 }), { valid: true });
  assert.deepEqual(validateAvatarFile({ type: 'image/jpeg', size: 2_000_000 }), { valid: true });
  assert.deepEqual(validateAvatarFile({ type: 'image/webp', size: 400_000 }), { valid: true });
  assert.deepEqual(validateAvatarFile({ type: 'image/gif', size: 500_000 }), { valid: true });
});

test('validateAvatarFile rejects unsupported types, empty files, and oversized files', () => {
  const badType = validateAvatarFile({ type: 'application/pdf', size: 1000 });
  assert.equal(badType.valid, false);
  assert.match(badType.error ?? '', /PNG, JPG, WebP, or GIF/);

  const empty = validateAvatarFile({ type: 'image/png', size: 0 });
  assert.equal(empty.valid, false);

  const tooBig = validateAvatarFile({ type: 'image/jpeg', size: MAX_AVATAR_FILE_BYTES + 1 });
  assert.equal(tooBig.valid, false);
  assert.match(tooBig.error ?? '', /5 MB/);
});

test('calculateResizedDimensions scales large images proportionally and leaves small images intact', () => {
  assert.deepEqual(calculateResizedDimensions(300, 200, 512), { width: 300, height: 200 });
  assert.deepEqual(calculateResizedDimensions(1024, 512, 512), { width: 512, height: 256 });
  assert.deepEqual(calculateResizedDimensions(800, 1600, 512), { width: 256, height: 512 });
});

test('storage helpers save, validate prefix, and clear avatar data URLs', () => {
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
    removeItem: (k: string) => {
      store.delete(k);
    },
  };

  assert.equal(readStoredAvatar(mockStorage), null);
  assert.equal(saveStoredAvatar(mockStorage, 'data:image/jpeg;base64,abc123'), true);
  assert.equal(readStoredAvatar(mockStorage), 'data:image/jpeg;base64,abc123');

  // Reject unsafe non-image schemes
  store.set(AVATAR_STORAGE_KEY, 'javascript:alert(1)');
  assert.equal(readStoredAvatar(mockStorage), null);

  clearStoredAvatar(mockStorage);
  assert.equal(readStoredAvatar(mockStorage), null);
});

test('getInitials extracts first and last initials cleanly', () => {
  assert.equal(getInitials('Faisal Hassan Dar'), 'FD');
  assert.equal(getInitials('Faisal'), 'FA');
  assert.equal(getInitials(''), 'FA');
});
