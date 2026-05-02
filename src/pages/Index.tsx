import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles, Zap, Eye } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function Index() {
  const trending = products.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden py-24 md:py-36">
        <div className="absolute inset-0 bg-hero-gradient opacity-5" />
        <div className="container mx-auto px-4 relative z-10 text-center space-y-8">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight text-foreground leading-tight animate-fade-in">
            Try Before You Buy<br />
            <span className="text-hero-gradient">with AI</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Upload your photo and instantly see yourself wearing any outfit. Powered by cutting-edge AI for realistic virtual try-ons.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <Button asChild size="lg" className="bg-hero-gradient text-primary-foreground px-8 text-base">
              <Link to="/shop">Shop Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="px-8 text-base">
              <Link to="/try-on">Try On</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Sparkles, title: "AI-Powered", desc: "Advanced AI generates photorealistic try-on results in seconds." },
              { icon: Zap, title: "Instant Results", desc: "No waiting. See yourself in any outfit with a single click." },
              { icon: Eye, title: "Realistic Fitting", desc: "Preserves your natural pose, skin tone, and accessories." },
            ].map((f) => (
              <div key={f.title} className="text-center space-y-3 p-6">
                <div className="mx-auto w-12 h-12 rounded-xl bg-hero-gradient flex items-center justify-center">
                  <f.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground text-lg">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-foreground">Trending Now</h2>
            <p className="text-muted-foreground mt-2">Our most popular picks this season</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {trending.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg">
              <Link to="/shop">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
