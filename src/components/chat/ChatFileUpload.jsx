import { useEffect, useRef } from 'react';
import { FileUp, Upload } from 'lucide-react';

const ACCEPTED_FILES =
  '.txt,.md,.pdf,.json,.py,.js,.jsx,.ts,.tsx,.java,.cpp,.c,.html,.css,.csv,.xml,.yaml,.yml';

export default function ChatFileUpload({
  onUpload,
  uploading = false,
  uploadLabel = null,
  openUploadTrigger = false,
  disabled = false,
  fileInputRef: externalRef,
}) {
  const internalRef = useRef(null);
  const fileInputRef = externalRef ?? internalRef;

  useEffect(() => {
    if (openUploadTrigger && !disabled && !uploading) {
      fileInputRef.current?.click();
    }
  }, [openUploadTrigger, disabled, uploading, fileInputRef]);

  const openPicker = () => {
    if (disabled || uploading) return;
    fileInputRef.current?.click();
  };

  const handleChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (file) onUpload?.(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    if (disabled || uploading) return;
    const file = event.dataTransfer.files?.[0];
    if (file) onUpload?.(file);
  };

  return (
    <div
      className={`flex-shrink-0 rounded-2xl border border-dashed px-4 py-3 transition-colors ${
        uploading
          ? 'border-indigo-500/50 bg-indigo-500/10'
          : 'border-slate-700/80 bg-[#0c0f1d]/40 hover:border-indigo-500/40'
      }`}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept={ACCEPTED_FILES}
        onChange={handleChange}
      />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#5b21b6]/20 flex items-center justify-center flex-shrink-0">
            <FileUp className="w-5 h-5 text-indigo-300" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white">Upload study files</p>
            <p className="text-xs text-slate-500 mt-0.5">
              {uploading
                ? `Uploading ${uploadLabel ?? 'file'}…`
                : 'TXT, MD, PDF, code — max 5 MB. Drop here or click Choose file.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openPicker}
          disabled={disabled || uploading}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#5b21b6] hover:bg-[#6d28d9] disabled:opacity-50 text-sm font-medium whitespace-nowrap transition-colors"
        >
          <Upload className="w-4 h-4" />
          {uploading ? 'Uploading…' : 'Choose file'}
        </button>
      </div>
    </div>
  );
}
