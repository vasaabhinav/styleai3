import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold font-display tracking-tight text-foreground">StyleAI</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Home</Link>
          <Link to="/shop" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Shop</Link>
          <Link to="/try-on" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Try-On</Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <Button variant="outline" size="sm" onClick={() => { signOut(); navigate("/"); }}>
              Sign Out
            </Button>
          ) : (
            <Button size="sm" className="bg-hero-gradient text-primary-foreground" onClick={() => navigate("/auth")}>
              Sign In
            </Button>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background p-4 space-y-3">
          <Link to="/" className="block text-sm font-medium text-foreground" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link to="/shop" className="block text-sm font-medium text-foreground" onClick={() => setMobileOpen(false)}>Shop</Link>
          <Link to="/try-on" className="block text-sm font-medium text-foreground" onClick={() => setMobileOpen(false)}>Try-On</Link>
          {user ? (
            <Button variant="outline" size="sm" className="w-full" onClick={() => { signOut(); navigate("/"); setMobileOpen(false); }}>Sign Out</Button>
          ) : (
            <Button size="sm" className="w-full bg-hero-gradient text-primary-foreground" onClick={() => { navigate("/auth"); setMobileOpen(false); }}>Sign In</Button>
          )}
        </div>
      )}
    </nav>
  );
}