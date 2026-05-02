import { useCallback, useState, type DragEvent, type ChangeEvent } from "react";
import { Upload, X, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TryOnUploadProps {
  label: string;
  preview: string | null;
  onSelect: (base64: string) => void;
  onRemove: () => void;
  disabled?: boolean;
  locked?: boolean;
}

export default function TryOnUpload({ label, preview, onSelect, onRemove, disabled, locked }: TryOnUploadProps) {
  const [dragging, setDragging] = useState(false);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => onSelect(reader.result as string);
    reader.readAsDataURL(file);
  }, [onSelect]);

  const onDrop = useCallback((e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
  }, [handleFile]);

  const onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) handleFile(e.target.files[0]);
  };

  if (preview) {
    return (
      <div className="relative rounded-xl overflow-hidden border border-border bg-secondary aspect-square">
        <img src={preview} alt={label} className="h-full w-full object-cover" />
        {locked ? (
          <div className="absolute top-2 right-2 rounded-full bg-foreground/70 p-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-background" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </div>
        ) : (
          <button onClick={onRemove} className="absolute top-2 right-2 rounded-full bg-foreground/70 p-1.5 hover:bg-foreground/90 transition-colors">
            <X className="h-4 w-4 text-background" />
          </button>
        )}
      </div>
    );
  }

  return (
    <label
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      className={`flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed aspect-square cursor-pointer transition-colors ${
        dragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
      } ${disabled ? "opacity-50 pointer-events-none" : ""}`}
    >
      <div className="rounded-full bg-secondary p-3">
        {label.includes("Photo") ? <Upload className="h-6 w-6 text-muted-foreground" /> : <ImageIcon className="h-6 w-6 text-muted-foreground" />}
      </div>
      <div className="text-center px-4">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground mt-1">Drag & drop or click to browse</p>
      </div>
      <input type="file" accept="image/*" className="hidden" onChange={onInputChange} disabled={disabled} />
    </label>
  );
}