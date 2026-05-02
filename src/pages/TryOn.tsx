import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { products } from "@/data/products";
import TryOnUpload from "@/components/TryOnUpload";
import TryOnResult from "@/components/TryOnResult";
import { Button } from "@/components/ui/button";

export default function TryOn() {
  const [params] = useSearchParams();
  const productId = params.get("product");
  const preselected = productId ? products.find((p) => p.id === productId) : null;

  const [userImage, setUserImage] = useState<string | null>(null);
  const [clothImage, setClothImage] = useState<string | null>(preselected?.image ?? null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (preselected) {
      // Convert product image to base64
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        canvas.getContext("2d")!.drawImage(img, 0, 0);
        setClothImage(canvas.toDataURL("image/jpeg"));
      };
      img.src = preselected.image;
    }
  }, [preselected]);

  const generate = async () => {
    if (!userImage || !clothImage) {
      toast.error("Please upload both your photo and a clothing image.");
      return;
    }

    setLoading(true);
    setResultImage(null);

    try {
      const { data, error } = await supabase.functions.invoke("virtual-tryon", {
        body: {
          userImageBase64: userImage,
          clothImageBase64: clothImage,
        },
      });

      if (error) throw error;

      if (data?.error) {
        if (data.error.includes("Rate limit")) {
          toast.error("Rate limit exceeded. Please wait a moment and try again.");
        } else if (data.error.includes("credits") || data.error.includes("Payment")) {
          toast.error("AI credits exhausted. Please try again later.");
        } else {
          toast.error(data.error);
        }
        return;
      }

      if (data?.resultImage) {
        setResultImage(data.resultImage);
        toast.success("Try-on generated successfully!");
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setUserImage(null);
    if (!preselected) setClothImage(null);
    setResultImage(null);
  };

  return (
    <div className="container mx-auto px-4 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-foreground">Virtual Try-On</h1>
        <p className="text-muted-foreground mt-1">
          {preselected
            ? `Trying on: ${preselected.name}`
            : "Upload your photo and a clothing image to see yourself wearing it"}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left — uploads */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Step 1: Your Photo</h3>
            <TryOnUpload
              label="Upload Your Photo"
              preview={userImage}
              onSelect={setUserImage}
              onRemove={() => setUserImage(null)}
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Step 2: Select Clothing</h3>
            <TryOnUpload
              label="Upload Clothing Image"
              preview={clothImage}
              onSelect={setClothImage}
              onRemove={() => setClothImage(null)}
              disabled={loading}
              locked={!!preselected}
            />
          </div>

          <Button
            size="lg"
            className="w-full bg-hero-gradient text-primary-foreground"
            disabled={!userImage || !clothImage || loading}
            onClick={generate}
          >
            {loading ? "Generating..." : "Generate Try-On"}
          </Button>
        </div>

        {/* Right — result */}
        <div>
          <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-2">Result Preview</h3>
          <TryOnResult loading={loading} resultImage={resultImage} onReset={reset} />
        </div>
      </div>
    </div>
  );
}