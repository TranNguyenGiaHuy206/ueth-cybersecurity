import { useEffect } from 'react';

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  itemLabel,
  confirmText = 'Xóa vĩnh viễn',
  cancelText = 'Hủy',
  loading = false,
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !loading) onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, loading, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-sm"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-desc"
      onClick={() => {
        if (!loading) onCancel();
      }}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl border border-uteh-border bg-white text-uteh-dark shadow-[0_24px_64px_rgba(11,11,13,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-uteh-red">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 6h18" />
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                <line x1="10" y1="11" x2="10" y2="17" />
                <line x1="14" y1="11" x2="14" y2="17" />
              </svg>
            </div>

            <div className="min-w-0 flex-1">
              <h3 id="confirm-dialog-title" className="m-0 text-base font-extrabold text-uteh-dark">
                {title}
              </h3>
              <p id="confirm-dialog-desc" className="mt-1.5 text-sm leading-relaxed text-uteh-muted">
                {message}
              </p>
              {itemLabel && (
                <div className="mt-3 rounded-lg border border-uteh-border bg-uteh-lightGray px-3 py-2 text-xs font-semibold text-uteh-dark">
                  {itemLabel}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-uteh-border bg-uteh-lightGray/60 px-6 py-4">
          <button
            type="button"
            disabled={loading}
            onClick={onCancel}
            className="rounded-full border border-uteh-border bg-white px-5 py-2 text-xs font-bold text-uteh-dark transition hover:bg-uteh-lightGray disabled:opacity-50"
          >
            {cancelText}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className="rounded-full bg-uteh-red px-5 py-2 text-xs font-bold text-white shadow-[0_4px_14px_rgba(215,25,32,0.28)] transition hover:bg-[#b8141a] disabled:opacity-60"
          >
            {loading ? 'Đang xóa...' : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
