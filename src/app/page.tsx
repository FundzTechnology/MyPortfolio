import Image from "next/image";
import Link from "next/link";
import { 
  ArrowRight, 
  Terminal, 
  Wallet, 
  Bot, 
  LineChart, 
  Rocket, 
  Code2, 
  Database, 
  Cpu, 
  Layers, 
  Webhook, 
  CandlestickChart,
  Lightbulb,
  Send,
  Twitter,
  Mail,
  Smartphone,
  CheckCircle2,
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Toaster } from "@/components/ui/toaster";

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-ui');
  const walletImg = PlaceHolderImages.find(img => img.id === 'project-wallet-tracker');
  const whaleImg = PlaceHolderImages.find(img => img.id === 'project-whale-bot');
  const dexImg = PlaceHolderImages.find(img => img.id === 'project-dex-aggregator');

  return (
    <div className="flex flex-col min-h-screen">
      <Toaster />
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-panel border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-bold font-headline tracking-tighter text-white">
            emma_fz
          </div>
          <div className="hidden md:flex gap-8 items-center text-sm font-headline tracking-wide uppercase">
            <Link href="#projects" className="text-muted-foreground hover:text-primary transition-colors">Proof</Link>
            <Link href="#services" className="text-muted-foreground hover:text-primary transition-colors">Services</Link>
            <Link href="#stack" className="text-muted-foreground hover:text-primary transition-colors">Stack</Link>
            <Link href="#process" className="text-muted-foreground hover:text-primary transition-colors">Process</Link>
          </div>
          <div className="w-10 sm:hidden"></div>
        </div>
      </nav>

      <main className="flex-1">
        {/* SECTION 1: HERO */}
        <section className="relative pt-32 pb-24 px-6 overflow-hidden min-h-[90vh] flex items-center">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse-subtle"></div>
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-headline uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                Available for Q2 Projects
              </div>
              <h1 className="text-5xl md:text-7xl font-bold font-headline leading-[0.95] tracking-tighter">
                I build trading dashboards, crypto tools, and Web3 MVPs that <span className="text-primary neon-glow italic">ship fast.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-xl font-body leading-relaxed">
                Wallet trackers, Telegram bots, and trading analytics tools for founders who need speed.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button asChild size="lg" className="btn-gradient text-primary-foreground font-headline font-bold text-base px-8 h-14 rounded-md shadow-[0_0_20px_hsla(182,100%,81%,0.3)] hover:shadow-[0_0_30px_hsla(182,100%,81%,0.5)] transition-all">
                  <Link href="#projects" className="flex items-center gap-2">
                    View Projects <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white/10 bg-white/5 hover:bg-white/10 font-headline font-bold text-base px-8 h-14 rounded-md">
                  <Link href="#contact">Message Me</Link>
                </Button>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute inset-0 bg-primary/20 blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative glass-panel rounded-xl overflow-hidden shadow-2xl border border-white/10 rotate-1 group-hover:rotate-0 transition-transform duration-500">
                <div className="h-8 bg-white/5 border-b border-white/10 flex items-center px-4 gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                </div>
                <Image 
                  src={heroImg?.imageUrl || ""} 
                  alt="Trading Terminal UI" 
                  width={800} 
                  height={600}
                  className="w-full h-auto object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                  data-ai-hint="trading dashboard"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: PROOF */}
        <section id="projects" className="py-24 px-6 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter uppercase italic">Proof of Work</h2>
                <p className="text-muted-foreground text-lg max-w-2xl font-body">High-performance tools built for the competitive edge.</p>
              </div>
              <div className="text-primary font-headline text-sm tracking-widest uppercase flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                Verified Deployments
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Wallet Tracker Dashboard",
                  img: walletImg,
                  desc: "Tracks wallet activity and real-time PnL across EVM chains.",
                  tag: "Built in 36h"
                },
                {
                  title: "Whale Alert Bot",
                  img: whaleImg,
                  desc: "Sub-second on-chain large transfer notifications via Telegram.",
                  tag: "Built in 24h"
                },
                {
                  title: "DEX Aggregator UI",
                  img: dexImg,
                  desc: "Optimal routing across Uniswap, Sushiswap, and more.",
                  tag: "Built in 48h"
                }
              ].map((project, idx) => (
                <div key={idx} className="glass-panel group hover:border-primary/40 transition-all overflow-hidden flex flex-col">
                  <div className="relative h-56 overflow-hidden">
                    <Image 
                      src={project.img?.imageUrl || ""} 
                      alt={project.title} 
                      fill 
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 px-2 py-1 bg-background/90 text-primary text-[10px] font-headline uppercase border border-primary/30 rounded">
                      {project.tag}
                    </div>
                  </div>
                  <div className="p-8 flex flex-col flex-1 gap-4">
                    <h3 className="text-2xl font-bold font-headline leading-tight">{project.title}</h3>
                    <p className="text-muted-foreground font-body text-sm leading-relaxed flex-1 italic">{project.desc}</p>
                    <Button variant="outline" className="w-full border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground font-headline text-sm uppercase tracking-widest gap-2 group/btn">
                      Live Demo <ExternalLink className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: SERVICES */}
        <section id="services" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter text-center uppercase mb-16 italic">Capabilities</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: LineChart, title: "Trading Dashboards", desc: "Custom UI for complex data visualization and execution." },
                { icon: Webhook, title: "Token Trackers", desc: "Real-time metrics and historical analysis for any asset." },
                { icon: Bot, title: "Telegram Bots", desc: "Whale alerts and automation built for speed." },
                { icon: Rocket, title: "Web3 MVPs", desc: "From idea to functional prototype in record time." }
              ].map((service, idx) => (
                <div key={idx} className="p-8 glass-panel hover:bg-white/[0.04] transition-colors group">
                  <service.icon className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-bold font-headline mb-3">{service.title}</h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: STACK */}
        <section id="stack" className="py-24 px-6 bg-white/[0.02] border-y border-white/5">
          <div className="max-w-7xl mx-auto flex flex-col items-center gap-12">
            <h2 className="text-2xl font-headline tracking-[0.3em] uppercase text-muted-foreground/60">Credibility Layer</h2>
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-8">
              {[
                { name: "Next.js", icon: Code2 },
                { name: "Supabase", icon: Database },
                { name: "Node.js", icon: Cpu },
                { name: "PostgreSQL", icon: Layers },
                { name: "Web3 APIs", icon: Webhook },
                { name: "TradingView", icon: CandlestickChart }
              ].map((tech, idx) => (
                <div key={idx} className="flex items-center gap-3 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-default group">
                  <tech.icon className="w-6 h-6 text-primary group-hover:neon-glow" />
                  <span className="font-headline font-bold text-lg">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: PROCESS */}
        <section id="process" className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter text-center uppercase mb-20 italic">The Engine</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              <div className="hidden md:block absolute top-12 left-0 w-full h-px bg-white/5 -z-10"></div>
              {[
                { step: "01", icon: Lightbulb, title: "Idea", desc: "Quick breakdown and strategy alignment." },
                { step: "02", icon: Code2, title: "Build", desc: "Fast iteration and high-frequency development.", highlight: true },
                { step: "03", icon: Rocket, title: "Delivery", desc: "Working product deployed and handed over." }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-8 border transition-all duration-500 ${item.highlight ? 'bg-primary border-primary shadow-[0_0_40px_hsla(182,100%,81%,0.4)]' : 'bg-background border-white/10 group-hover:border-primary/50'}`}>
                    <item.icon className={`w-10 h-10 ${item.highlight ? 'text-primary-foreground' : 'text-primary'}`} />
                  </div>
                  <span className="font-headline text-xs tracking-widest text-primary/60 mb-2 uppercase">{item.step}</span>
                  <h3 className="text-2xl font-bold font-headline mb-4 uppercase">{item.title}</h3>
                  <p className="text-muted-foreground font-body text-sm max-w-[200px] italic">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: ABOUT */}
        <section className="py-32 px-6 bg-primary/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 blur-[150px] -z-10 rotate-12"></div>
          <div className="max-w-4xl mx-auto text-center space-y-10">
            <h2 className="text-4xl md:text-6xl font-bold font-headline tracking-tighter leading-tight italic uppercase">
              Trader First. <br /> <span className="text-primary italic">Developer Second.</span>
            </h2>
            <p className="text-xl text-muted-foreground font-body leading-relaxed italic max-w-3xl mx-auto">
              I’m a trader + developer focused on building tools I actually use in the market. 
              I don't just write code; I understand the liquidations, the slippage, and the adrenaline of the trenches. 
              My edge is building tools that survive the real market.
            </p>
          </div>
        </section>

        {/* SECTION 7: CTA */}
        <section id="contact" className="py-32 px-6 border-t border-white/5 relative">
          <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter uppercase italic">Need a trading tool built <span className="text-primary neon-glow">fast?</span></h2>
              <p className="text-muted-foreground font-body text-lg">Stop waiting. Let's ship.</p>
            </div>
            
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="h-16 px-8 btn-gradient text-primary-foreground font-bold font-headline uppercase tracking-widest gap-3 rounded-none flex-1 max-w-[240px]">
                <Link href="https://t.me/fundztechnology" target="_blank">
                  <Send className="w-5 h-5" /> Telegram
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-16 px-8 border-white/10 bg-white/5 hover:bg-white/10 text-white font-bold font-headline uppercase tracking-widest gap-3 rounded-none flex-1 max-w-[240px]">
                <Link href="https://x.com/fundztechnology" target="_blank">
                  <Twitter className="w-5 h-5" /> DM on X
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-16 px-8 border-white/10 bg-white/5 hover:bg-white/10 text-white font-bold font-headline uppercase tracking-widest gap-3 rounded-none flex-1 max-w-[240px]">
                <Link href="mailto:fundztechnology@gmail.com">
                  <Mail className="w-5 h-5" /> Email
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-white/5 bg-background">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-bold font-headline tracking-tighter">
            emma_fz
          </div>
          <div className="flex gap-6 items-center">
            <Link 
              href="https://x.com/fundztechnology" 
              target="_blank" 
              className="text-muted-foreground hover:text-primary transition-colors p-2"
              aria-label="X (Twitter)"
            >
              <Twitter className="w-5 h-5" />
            </Link>
            <Link 
              href="https://www.tiktok.com/@fundztechnology" 
              target="_blank" 
              className="text-muted-foreground hover:text-primary transition-colors p-2"
              aria-label="TikTok"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.03 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.33-2.73 1.01-5.45 3.33-6.76.88-.53 1.88-.78 2.9-.83v4.17c-.45.06-.9.22-1.28.47-.94.66-1.4 1.76-1.4 2.88 0 1.1.44 2.16 1.25 2.92.83.74 1.98 1.11 3.07 1.03 1.23-.04 2.37-.8 2.88-1.92.27-.57.35-1.2.36-1.83V0h.02z"/>
              </svg>
            </Link>
            <Link 
              href="mailto:fundztechnology@gmail.com" 
              className="text-muted-foreground hover:text-primary transition-colors p-2"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </Link>
          </div>
          <p className="text-muted-foreground text-[10px] font-body uppercase tracking-widest opacity-40">
            © 2024 Emmanuel Fundz. Engineered for High-Frequency Performance.
          </p>
        </div>
      </footer>
    </div>
  );
}
