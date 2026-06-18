import { useEffect, useRef, useState } from "react";
import { Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageUploadFieldProps {
  id: string;
  label: string;
  value?: File;
  onChange: (file?: File) => void;
  error?: string;
}

export default function ImageUploadField({
  id,
  label,
  value,
  onChange,
  error,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!value) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(value);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [value]);

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>

      <div
        className={cn(
          "rounded-2xl border border-dashed border-border bg-card/60 p-4 transition-colors",
          error && "border-destructive/60",
        )}
      >
        {previewUrl ? (
          <div className="space-y-3">
            <div className="relative overflow-hidden rounded-xl border border-border bg-muted/30">
              <img src={previewUrl} alt={`${label} preview`} className="h-48 w-full object-cover" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground truncate">{value?.name}</p>
              <button
                type="button"
                onClick={() => {
                  onChange(undefined);
                  if (inputRef.current) inputRef.current.value = "";
                }}
                className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs font-semibold hover:border-primary hover:text-primary transition-colors"
              >
                <X className="h-3.5 w-3.5" />
                Remove
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex w-full flex-col items-center justify-center gap-3 rounded-xl border border-transparent px-4 py-10 text-center hover:border-primary/30 hover:bg-primary/5 transition-all"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-primary">
              <Upload className="h-5 w-5" />
            </span>
            <span className="text-sm font-semibold">Click to upload image</span>
            <span className="text-xs text-muted-foreground">JPG, PNG, or WEBP up to 5MB</span>
          </button>
        )}

        <input
          ref={inputRef}
          id={id}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            onChange(file);
          }}
        />
      </div>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
