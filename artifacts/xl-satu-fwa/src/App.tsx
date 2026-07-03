import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wifi, Zap, Briefcase, Check, ShieldCheck, MessageCircle } from "lucide-react";

import promoImage1 from "@assets/1783058963932_1783059490452.jpg";
import promoImage2 from "@assets/IMG-20260617-WA0014(2)_1783059490528.jpg";

const queryClient = new QueryClient();

function Home() {
  const whatsappUrl = "https://wa.me/6283128613838?text=Halo%2C%20saya%20ingin%20berlangganan%20XL%20Satu%20FWA%2050%20Mbps.%20Mohon%20informasinya%20lebih%20lanjut.";

  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground pb-24 font-sans">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-3xl">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-sm">XL</div>
            <span className="font-bold text-lg text-primary tracking-tight">SATU FWA</span>
          </div>
          <Badge variant="secondary" className="bg-accent/10 text-accent font-semibold px-3 py-1">
            5G Ready
          </Badge>
        </div>
      </header>

      <main className="container mx-auto px-4 max-w-3xl pt-8 pb-8 flex flex-col gap-8">
        {/* Hero Section */}
        <section className="flex flex-col gap-6 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="space-y-4">
            <div className="inline-block mx-auto mb-2 animate-bounce">
              <Badge className="bg-destructive hover:bg-destructive/90 text-white font-bold px-4 py-1.5 text-sm uppercase tracking-wide rounded-full shadow-md" data-testid="promo-badge">
                🔥 PROMO SPESIAL: Bayar 3 Bulan, Gratis 1 Bulan!
              </Badge>
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-foreground leading-tight tracking-tight">
              Internet Rumah <span className="text-primary block mt-1">Tanpa Kabel (5G)</span>
            </h1>
            <p className="text-lg text-muted-foreground font-medium max-w-[280px] md:max-w-md mx-auto">
              Wifi Rumah Terbaru Yang Selalu Bisa Diandalkan
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-border bg-white aspect-[4/5] sm:aspect-square relative group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <img 
                src={promoImage1} 
                alt="Promo XL Satu FWA 1" 
                className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-border bg-white aspect-[4/5] sm:aspect-square relative group hidden sm:block">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <img 
                src={promoImage2} 
                alt="Promo XL Satu FWA 2" 
                className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
          
          {/* Mobile only visible second image if needed, but per design maybe just grid-1 mobile is better, or both stacked. Let's stack both on mobile */}
          <div className="rounded-2xl overflow-hidden shadow-lg border border-border bg-white aspect-[4/5] sm:aspect-square relative group sm:hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <img 
                src={promoImage2} 
                alt="Promo XL Satu FWA 2" 
                className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
              />
          </div>
        </section>

        {/* Package Card */}
        <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 fill-mode-both">
          <Card className="border-2 border-primary/20 shadow-xl relative overflow-hidden bg-white">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/5 rounded-tr-full -z-10" />
            
            <CardHeader className="text-center pb-4 border-b border-border/50 bg-primary/5">
              <CardTitle className="text-2xl font-bold text-primary">FWA Smart 50 Mbps</CardTitle>
              <CardDescription className="text-base font-medium text-foreground/80 mt-1">Paket 4 Bulan Pertama</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Total Pembayaran Awal</p>
                <div className="flex items-start justify-center">
                  <span className="text-xl font-bold text-foreground mt-1 mr-1">Rp</span>
                  <span className="text-5xl font-black text-foreground tracking-tighter">721.500</span>
                </div>
                <div className="inline-block bg-accent/10 px-4 py-1.5 rounded-full mt-2">
                  <p className="text-sm font-semibold text-accent">
                    Setara dengan Rp 180.375 / bulan
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-border/50">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-1.5 rounded-full">
                    <Check className="w-5 h-5 text-primary" strokeWidth={3} />
                  </div>
                  <span className="font-medium text-foreground">Gratis Instalasi</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 p-1.5 rounded-full">
                    <Check className="w-5 h-5 text-primary" strokeWidth={3} />
                  </div>
                  <span className="font-medium text-foreground">Gratis 3 Bulan Vidio Lite & Catchplay</span>
                </div>
              </div>
              
              <Button 
                className="w-full text-lg h-14 font-bold bg-accent hover:bg-accent/90 text-white shadow-lg shadow-accent/20 rounded-xl hover:scale-[1.02] transition-transform"
                onClick={() => window.open(whatsappUrl, '_blank')}
                data-testid="button-package-cta"
              >
                Pesan Sekarang
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Keunggulan */}
        <section className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-both">
          <h2 className="text-2xl font-bold text-center text-foreground">Keunggulan XL Satu FWA</h2>
          <div className="grid gap-4">
            <Card className="border border-border/50 hover:border-primary/30 transition-colors shadow-sm bg-white">
              <CardContent className="p-5 flex items-start gap-4">
                <div className="bg-blue-50 p-3 rounded-xl shrink-0 text-primary">
                  <Wifi className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-1">Tanpa Kabel</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">Instalasi praktis tanpa ribet. Langsung nyala tanpa tunggu tarik kabel.</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border border-border/50 hover:border-primary/30 transition-colors shadow-sm bg-white">
              <CardContent className="p-5 flex items-start gap-4">
                <div className="bg-blue-50 p-3 rounded-xl shrink-0 text-primary">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-1">Kecepatan Stabil</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">Cocok untuk streaming HD & gaming tanpa lag. Main dan nonton puas.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border/50 hover:border-primary/30 transition-colors shadow-sm bg-white">
              <CardContent className="p-5 flex items-start gap-4">
                <div className="bg-blue-50 p-3 rounded-xl shrink-0 text-primary">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-1">Cocok untuk WFH</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">Koneksi andalan kerja dari rumah. Meeting Zoom lancar tanpa putus.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Syarat & Ketentuan */}
        <section className="bg-slate-100 rounded-2xl p-6 border border-border animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500 fill-mode-both">
          <h2 className="text-lg font-bold text-foreground mb-4">Syarat & Ketentuan</h2>
          <ul className="space-y-3 text-sm text-muted-foreground list-disc pl-5 marker:text-primary">
            <li>Pembayaran awal Rp 721.500 mencakup bulan ke-1 hingga bulan ke-4.</li>
            <li>Mulai bulan ke-5, tagihan akan kembali ke pembayaran bulanan reguler sebesar Rp 222.000/bulan (sudah termasuk PPN 11%).</li>
            <li>Paket ini juga bisa diperpanjang dengan metode bayar 4 bulan sekaligus.</li>
          </ul>
        </section>

        {/* Trust Section */}
        <section className="text-center space-y-3 py-6 animate-in fade-in duration-1000 delay-700 fill-mode-both">
          <div className="flex justify-center text-primary/80">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <p className="text-sm font-medium text-muted-foreground max-w-[280px] mx-auto">
            Website ini dikelola oleh Account Executive resmi XL Satu
          </p>
        </section>
      </main>

      {/* Sticky CTA Footer for Mobile & Desktop */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-lg border-t border-border shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.1)] z-50">
        <div className="container mx-auto max-w-3xl flex justify-center">
          <Button 
            className="w-full sm:w-[80%] h-14 rounded-2xl text-lg font-bold bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-xl shadow-[#25D366]/20 flex items-center justify-center gap-2 hover:-translate-y-1 transition-all duration-300"
            onClick={() => window.open(whatsappUrl, '_blank')}
            data-testid="button-sticky-whatsapp-cta"
          >
            <MessageCircle className="w-6 h-6" />
            <span>💬 Hubungi Kami via WhatsApp</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
