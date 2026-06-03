import { useState, useEffect, useRef } from "react";
import { Mail, Phone, MapPin, FileCheck, TrendingUp, Globe, Menu, X, Send, ClipboardCheck, Layers, ChevronRight, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import coffeeImage from "@assets/stock_images/fresh_coffee_beans_s_f377000b.jpg";
import sugarImage from "@assets/stock_images/sugar_cane_farm_fiel_5f8e3de9.jpg";
import cerealImage from "@assets/stock_images/cereal_grains_wheat__dd09ac34.jpg";
import vegetableImage from "@assets/stock_images/assorted_vegetable.jpg";
import fruitImage from "@assets/stock_images/assorted_fruits.jpg";
import meatImage from "@assets/stock_images/fresh_meat.jpg";
import teaImage from "@assets/stock_images/tea_image.jpg";
import flowersImage from "@assets/stock_images/flowers.jpeg";

const productCards = [
  {
    title: "Fresh Produce & Vegetables",
    image: vegetableImage,
    description: "Farm-fresh vegetables harvested and packed for export.",
  },
  {
    title: "Fresh Cut Flowers & Foliage",
    image: flowersImage,
    description: "Premium floral varieties grown for international buyers.",
  },
  {
    title: "Herbs & Spices",
    image: sugarImage,
    description: "Aromatic herbs and spices sourced from Kenya's finest fields.",
  },
  {
    title: "Fruits & Tropical Produce",
    image: fruitImage,
    description: "Sweet tropical fruits selected for flavor and freshness.",
  },
  {
    title: "Grains & Pulses",
    image: cerealImage,
    description: "Quality grains and pulses delivered with export-ready packaging.",
  },
  {
    title: "Coffee & Tea",
    image: teaImage,
    description: "Specialty coffee and tea products cultivated for global demand.",
  },
  {
    title: "Nuts & Seeds",
    image: cerealImage,
    description: "Premium nuts and seeds for food manufacturing and retail.",
  },
  {
    title: "Animal Products & Dairy",
    image: meatImage,
    description: "Carefully sourced animal products and dairy items for export.",
  },
];

const serviceCards = [
  {
    title: "Quality Inspection & Certification",
    description: "Rigorous quality checks and global certifications to ensure our products meet international standards.",
    icon: ClipboardCheck,
  },
  {
    title: "Cold Chain Logistics & Packaging",
    description: "State-of-the-art cold chain solutions preserving freshness from our farms to your destination.",
    icon: Package,
  },
  {
    title: "Customs Clearance & Documentation",
    description: "Hassle-free export documentation and streamlined customs clearance for seamless delivery.",
    icon: FileCheck,
  },
  {
    title: "Direct Farm Sourcing & Traceability",
    description: "Transparent supply chain allowing you to trace every product back to its farm of origin.",
    icon: Globe,
  },
  {
    title: "Bulk & Retail Packaging",
    description: "Customizable packaging options catering to wholesale bulk shipments or retail-ready sizes.",
    icon: Layers,
  },
  {
    title: "Market Advisory & Trade Consulting",
    description: "Expert insights into agricultural markets and trade regulations to empower your business.",
    icon: TrendingUp,
  },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    productInterest: "",
    message: "",
  });
  const { toast } = useToast();
  const observerRef = useRef<IntersectionObserver | null>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const lastMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => firstMenuLinkRef.current?.focus(), 0);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Tab") {
          const focusableElements = [firstMenuLinkRef.current, lastMenuLinkRef.current].filter(Boolean);
          const firstElement = focusableElements[0];
          const lastElement = focusableElements[focusableElements.length - 1];

          if (e.shiftKey && document.activeElement === firstElement) {
            e.preventDefault();
            lastElement?.focus();
          } else if (!e.shiftKey && document.activeElement === lastElement) {
            e.preventDefault();
            firstElement?.focus();
          }
        } else if (e.key === "Escape") {
          setMobileMenuOpen(false);
        }
      };

      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "";
        menuToggleRef.current?.focus();
      };
    }

    document.body.style.overflow = "";
  }, [mobileMenuOpen]);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-8");
          }
        });
      },
      { threshold: 0.1, rootMargin: "50px" }
    );

    const elements = document.querySelectorAll(".fade-in-up");
    elements.forEach((el) => {
      el.classList.add("opacity-0", "translate-y-8", "transition-all", "duration-700");
      observerRef.current?.observe(el);
    });

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Request sent!",
      description: "Your quote request has been received. We'll be in touch soon.",
    });
    setFormData({ name: "", email: "", phone: "", country: "", productInterest: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-foreground">
      <header className={`fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-transparent backdrop-blur-sm ${mobileMenuOpen ? "pointer-events-none" : ""}`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6 lg:px-8">
          <a href="#home" className="text-lg font-semibold tracking-tight text-foreground">
            Royal Ark
          </a>
          <nav className="hidden items-center gap-2 md:flex">
            <a href="#home" className="rounded-full px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/80">
              Home
            </a>
            <a href="#about" className="rounded-full px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/80">
              About Us
            </a>
            <a href="#products" className="rounded-full px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/80">
              Products
            </a>
            <a href="#services" className="rounded-full px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/80">
              Services
            </a>
            <a href="#contact" className="rounded-full px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/80">
              Contact Us
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="hidden rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:bg-primary/90 md:inline-flex">
              <a href="#contact">Get a Quote</a>
            </Button>
            <Button
              ref={menuToggleRef}
              size="icon"
              variant="ghost"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm md:hidden">
          <div className="absolute inset-0" onClick={() => setMobileMenuOpen(false)} />
          <nav className="relative mx-auto mt-20 flex max-w-md flex-col items-center gap-6 rounded-3xl bg-white p-8 shadow-2xl">
            <a ref={firstMenuLinkRef} href="#home" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold text-foreground">
              Home
            </a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold text-foreground">
              About Us
            </a>
            <a href="#products" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold text-foreground">
              Products
            </a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold text-foreground">
              Services
            </a>
            <a ref={lastMenuLinkRef} href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold text-foreground">
              Contact Us
            </a>
          </nav>
        </div>
      )}

      <main className="pt-16 lg:pt-20">
        <section id="home" className="relative min-h-[100dvh] overflow-hidden bg-[#faf8f5]">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-16 right-10 h-[420px] w-[420px] rounded-full bg-primary/10 blur-[100px]" />
            <div className="absolute bottom-24 left-0 h-[360px] w-[360px] rounded-full bg-emerald-200/20 blur-[70px]" />
          </div>

          <div className="relative z-10 mx-auto flex min-h-[100dvh] flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white/90 px-5 py-3 text-sm font-medium text-foreground shadow-sm">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              100% Natural • Sustainably Farmed
            </div>
            <h1 className="mt-8 max-w-4xl text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Pure From Kenya's Soil to <span className="text-primary italic">Your World</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-foreground/70 sm:text-lg">
              We connect global buyers to the finest naturally-grown agricultural products sourced directly from Kenyan farms. Pesticide-free, organic, and kissed by the equatorial sun.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:bg-primary/90">
                <a href="#products">Explore Our Products</a>
              </Button>
              <Button asChild variant="outline" className="inline-flex items-center justify-center rounded-full border border-border bg-white/90 px-8 py-4 text-base font-semibold text-foreground transition hover:bg-white">
                <a href="#contact">Contact Us</a>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
            <div className="grid gap-16 lg:grid-cols-[1.4fr_0.9fr] items-center">
              <div className="fade-in-up">
                <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">Deeply Rooted in Kenyan Soil.</h2>
                <p className="mt-6 text-lg leading-8 text-foreground/80">
                  Royal Ark was born from a deep connection to the land and a vision to share Kenya's agricultural bounty with the world. We are committed to natural, sustainable, and premium quality farming.
                </p>
                <p className="mt-6 text-base leading-7 text-muted-foreground">
                  Our unique advantage lies in Kenya's rich volcanic soils, diverse micro-climates, and abundant equatorial sun. This environment allows us to cultivate produce that is unmatched in flavor, nutrition, and vibrancy, entirely free from harmful chemicals.
                </p>
                <div className="mt-8 grid gap-3 text-sm text-foreground/80 sm:grid-cols-2">
                  {[
                    "100% Natural & Organic",
                    "Direct from Sustainable Farms",
                    "Uncompromising Premium Quality",
                    "Trusted Global Partner",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-2xl border border-border bg-white/90 p-4 shadow-sm">
                      <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { value: "20+", label: "Years Experience" },
                  { value: "25+", label: "Countries Served" },
                  { value: "3k+", label: "Farmers Network" },
                  { value: "100%", label: "Natural Certified" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-[1.25rem] border border-border bg-white/90 p-8 text-center shadow-sm fade-in-up">
                    <div className="mb-4 text-4xl font-semibold text-primary">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="products" className="py-16 lg:py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
            <div className="text-center mb-12 fade-in-up">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">Our Harvest</p>
              <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">A diverse selection of premium agricultural products.</h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
                A diverse selection of premium agricultural products, nurtured by the Kenyan sun and carefully selected for global export.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {productCards.map((product) => (
                <Card key={product.title} className="overflow-hidden group hover-elevate fade-in-up">
                  <div className="relative overflow-hidden">
                    <img src={product.image} alt={product.title} className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-5 left-5 text-xl font-semibold text-white">{product.title}</div>
                  </div>
                  <CardContent className="space-y-4 p-6">
                    <p className="text-sm leading-7 text-muted-foreground">{product.description}</p>
                    <Button variant="ghost" asChild className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      <a href="#contact">View Items <ChevronRight className="h-4 w-4" /></a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
            <div className="text-center mb-12 fade-in-up">
              <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">Export Services</h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
                Beyond sourcing the finest produce, we provide end-to-end export solutions ensuring your goods arrive fresh, safe, and on time.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {serviceCards.map((service) => {
                const Icon = service.icon;
                return (
                  <Card key={service.title} className="hover-elevate fade-in-up">
                    <CardContent className="p-6">
                      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mb-3 text-lg font-semibold text-foreground">{service.title}</h3>
                      <p className="text-sm leading-7 text-muted-foreground">{service.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="py-16 lg:py-24 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[1.3fr_0.9fr] items-start">
              <div className="fade-in-up">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">Get in Touch</p>
                <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">Ready to import premium Kenyan agricultural products?</h2>
                <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground">
                  Contact our team for quotes, samples, and partnership inquiries.
                </p>

                <div className="mt-10 grid gap-4">
                  <Card className="border border-border bg-white/90 p-6 shadow-sm">
                    <CardContent className="p-0">
                      <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                          <MapPin className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">Our Office</h3>
                          <p className="mt-2 text-sm leading-7 text-muted-foreground">
                            Westlands Commercial Center<br />Nairobi, Kenya
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="border border-border bg-white/90 p-6 shadow-sm">
                    <CardContent className="p-0">
                      <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                          <Phone className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">Phone</h3>
                          <p className="mt-2 text-sm leading-7 text-muted-foreground">+254 710 114 857 </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="border border-border bg-white/90 p-6 shadow-sm">
                    <CardContent className="p-0">
                      <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                          <Mail className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">Email</h3>
                          <p className="mt-2 text-sm leading-7 text-muted-foreground">info@royalark-ke.com</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-10 rounded-3xl border border-border bg-white/90 p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-foreground">Why Work With Us</h3>
                  <ul className="mt-6 space-y-4 text-sm text-foreground/80">
                    {[
                      "Guaranteed Freshness & Quality",
                      "Competitive Global Pricing",
                      "Dedicated Account Managers",
                      "Reliable Logistics",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="fade-in-up">
                <Card className="border border-border bg-white/95 shadow-sm">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-semibold text-foreground">Request a Quote</h3>
                    <form onSubmit={handleSubmit} className="mt-8 space-y-6" data-testid="form-contact">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="country">Country</Label>
                          <Input
                            id="country"
                            value={formData.country}
                            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="productInterest">Product Interest</Label>
                        <Select value={formData.productInterest} onValueChange={(value) => setFormData({ ...formData, productInterest: value })}>
                          <SelectTrigger id="productInterest">
                            <SelectValue placeholder="Select a product category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="fresh-produce">Fresh Produce</SelectItem>
                            <SelectItem value="flowers">Flowers</SelectItem>
                            <SelectItem value="herbs-spices">Herbs & Spices</SelectItem>
                            <SelectItem value="grains">Grains & Pulses</SelectItem>
                            <SelectItem value="coffee-tea">Coffee & Tea</SelectItem>
                            <SelectItem value="dairy">Animal Products & Dairy</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea
                          id="message"
                          rows={5}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            required
                          />
                      </div>

                      <Button type="submit" className="w-full rounded-full bg-primary px-6 py-4 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90">
                        Send Request
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-[#800080] py-8 text-center text-sm text-white/70">
        <p>© 2026 Royal Ark. All rights reserved.</p>
      </footer>
    </div>
  );
}
