import { Download, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TryOnResultProps {
  loading: boolean;
  resultImage: string | null;
  onReset: () => void;
}

export default function TryOnResult({ loading, resultImage, onReset }: TryOnResultProps) {
  const handleDownload = () => {
    if (!resultImage) return;
    const link = document.createElement("a");
    link.href = resultImage;
    link.download = "styleai-tryon.png";
    link.click();
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-secondary aspect-square gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        <p className="text-sm font-medium text-muted-foreground animate-pulse-soft">AI is working its magic...</p>
      </div>
    );
  }

  if (resultImage) {
    return (
      <div className="space-y-3">
        <div className="rounded-xl overflow-hidden border border-border bg-secondary">
          <img src={resultImage} alt="Try-on result" className="w-full object-cover" />
        </div>
        <div className="flex gap-2">
          <Button onClick={handleDownload} className="flex-1 bg-hero-gradient text-primary-foreground">
            <Download className="h-4 w-4 mr-2" /> Download
          </Button>
          <Button variant="outline" onClick={onReset}>
            <RotateCcw className="h-4 w-4 mr-2" /> Reset
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-secondary/50 aspect-square gap-3">
      <div className="rounded-full bg-muted p-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m21 21-6-6m6 6v-4.8m0 4.8h-4.8"/><path d="M3 16.2V21h4.8"/><path d="M21 7.8V3h-4.8"/><path d="M3 7.8V3h4.8"/></svg>
      </div>
      <p className="text-sm text-muted-foreground">Your result will appear here</p>
    </div>
  );
}