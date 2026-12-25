export const AVATAR_STORAGE_KEY = 'faisal_soc_portfolio_avatar_v1';
export const MAX_AVATAR_FILE_BYTES = 5 * 1024 * 1024; // 5 MB raw upload cap
export const MAX_AVATAR_DIMENSION = 512;

export const ALLOWED_AVATAR_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
] as const;

export interface AvatarValidationResult {
  valid: boolean;
  error?: string;
}

export function validateAvatarFile(file: { type: string; size: number }): AvatarValidationResult {
  if (!ALLOWED_AVATAR_TYPES.includes(file.type as (typeof ALLOWED_AVATAR_TYPES)[number])) {
    return {
      valid: false,
      error: 'Please choose a PNG, JPG, WebP, or GIF image.',
    };
  }

  if (file.size <= 0) {
    return {
      valid: false,
      error: 'The selected image file is empty.',
    };
  }

  if (file.size > MAX_AVATAR_FILE_BYTES) {
    return {
      valid: false,
      error: 'Image must be 5 MB or smaller.',
    };
  }

  return { valid: true };
}

export function calculateResizedDimensions(
  width: number,
  height: number,
  maxDimension: number = MAX_AVATAR_DIMENSION
): { width: number; height: number } {
  if (width <= 0 || height <= 0) {
    return { width: maxDimension, height: maxDimension };
  }
  if (width <= maxDimension && height <= maxDimension) {
    return { width, height };
  }
  const scale = maxDimension / Math.max(width, height);
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

export function readStoredAvatar(storage: Pick<Storage, 'getItem'> | null): string | null {
  if (!storage) return null;
  try {
    const value = storage.getItem(AVATAR_STORAGE_KEY);
    if (!value) return null;
    return value.startsWith('data:image/') || value.startsWith('/') || value.startsWith('./')
      ? value
      : null;
  } catch {
    return null;
  }
}

export function saveStoredAvatar(
  storage: Pick<Storage, 'setItem'> | null,
  dataUrl: string
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(AVATAR_STORAGE_KEY, dataUrl);
    return true;
  } catch {
    return false;
  }
}

export function clearStoredAvatar(storage: Pick<Storage, 'removeItem'> | null): void {
  if (!storage) return;
  try {
    storage.removeItem(AVATAR_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
}

export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'FA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function processAvatarFileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read the image file.'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result.startsWith('data:image/')) {
        reject(new Error('Invalid image data.'));
        return;
      }

      const img = new Image();
      img.onerror = () => reject(new Error('Could not decode the selected image.'));
      img.onload = () => {
        try {
          const { width, height } = calculateResizedDimensions(img.width, img.height);
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(result);
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', 0.88);
          resolve(compressed);
        } catch {
          resolve(result);
        }
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}
