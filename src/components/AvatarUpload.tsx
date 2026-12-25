import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Camera, Trash2, Upload } from 'lucide-react';
import {
  clearStoredAvatar,
  getInitials,
  processAvatarFileToDataUrl,
  readStoredAvatar,
  saveStoredAvatar,
  validateAvatarFile,
} from '../utils/avatar';
import { PROFILE } from '../data/portfolioData';

export function AvatarUpload() {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(() => {
    if (typeof window === 'undefined') return PROFILE.defaultAvatarUrl;
    return readStoredAvatar(window.localStorage) ?? PROFILE.defaultAvatarUrl;
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!statusMessage) return;
    const timer = window.setTimeout(() => setStatusMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [statusMessage]);

  const handleTriggerUpload = () => {
    setErrorMessage(null);
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Reset input value so re-selecting the same file still fires onChange
    event.target.value = '';
    if (!file) return;

    const validation = validateAvatarFile(file);
    if (!validation.valid) {
      setErrorMessage(validation.error ?? 'Invalid image file.');
      setStatusMessage(null);
      return;
    }

    setErrorMessage(null);
    setIsProcessing(true);

    try {
      const dataUrl = await processAvatarFileToDataUrl(file);
      const saved = saveStoredAvatar(window.localStorage, dataUrl);
      setAvatarUrl(dataUrl);
      setStatusMessage(saved ? 'Saved locally' : 'Preview updated');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to process this image.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRemoveAvatar = () => {
    clearStoredAvatar(window.localStorage);
    setAvatarUrl(PROFILE.defaultAvatarUrl);
    setErrorMessage(null);
    setStatusMessage('Photo removed');
  };

  const initials = getInitials(PROFILE.name);

  return (
    <div className="flex flex-col items-start gap-2 sm:items-end shrink-0">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleTriggerUpload}
          disabled={isProcessing}
          aria-label={avatarUrl ? 'Change profile picture' : 'Upload profile picture'}
          className="group relative h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-xl border border-[#00FF66]/40 bg-[#0A0E14] transition-all hover:border-[#00FF66] hover:shadow-[0_0_20px_-4px_rgba(0,255,102,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] cursor-pointer disabled:opacity-60"
        >
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={`${PROFILE.name} profile picture`}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-gradient-to-br from-[#0A0E14] via-[#151F2C] to-[#0A0E14]">
              <span className="font-mono text-xl font-bold tracking-wider text-[#00FF66]">
                {initials}
              </span>
              <span className="font-mono text-[10px] text-[#94A3B8]">SOC L1</span>
            </div>
          )}

          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-[#0A0E14]/85 py-1 font-mono text-[10px] text-[#E2E8F0] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <Camera className="h-3 w-3 text-[#00FF66]" />
            <span>{avatarUrl ? 'Edit' : 'Add'}</span>
          </span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          onChange={handleFileChange}
          aria-label="Profile picture file input"
          className="sr-only"
        />
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleTriggerUpload}
          disabled={isProcessing}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#0A0E14] px-2.5 py-1 font-mono text-[11px] text-[#E2E8F0] transition-colors hover:border-[#00FF66]/60 hover:text-[#00FF66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          <Upload className="h-3 w-3" aria-hidden="true" />
          <span>{isProcessing ? 'Saving...' : avatarUrl ? 'Change Photo' : 'Upload Photo'}</span>
        </button>

        {avatarUrl && (
          <button
            type="button"
            onClick={handleRemoveAvatar}
            aria-label="Remove profile picture"
            className="inline-flex items-center justify-center rounded-md border border-slate-700 bg-[#0A0E14] p-1.5 text-[#94A3B8] transition-colors hover:border-rose-500/50 hover:text-rose-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400 cursor-pointer"
          >
            <Trash2 className="h-3 w-3" aria-hidden="true" />
          </button>
        )}
      </div>

      {errorMessage && (
        <p role="alert" className="max-w-[200px] text-left sm:text-right font-mono text-[11px] text-rose-400">
          {errorMessage}
        </p>
      )}

      {!errorMessage && statusMessage && (
        <p role="status" className="font-mono text-[11px] text-[#00FF66]">
          {statusMessage}
        </p>
      )}
    </div>
  );
}
