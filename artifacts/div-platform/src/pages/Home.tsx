import { motion } from "framer-motion"
import { Link } from "wouter"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { developers, templates } from "@/data/mock"
import { 
  Terminal, Code2, Cpu, Globe, ShoppingCart, Utensils, Hotel, ArrowRight, Star, MessageSquare 
} from "lucide-react"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
}

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } }
}

const whatsappLink = "https://wa.me/201094705519"

export function Home() {
  const featuredDevs = developers.slice(0, 4)
  const featuredTemplates = templates.slice(0, 3)

  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none mix-blend-overlay z-0" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-[100px] z-0" />
        <div className="absolute top-40 -left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-[100px] z-0" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto text-center"
          >
            <Badge variant="cyber" className="mb-6 px-3 py-1">SYS.BOOT // ONLINE</Badge>
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8">
              Real code by <span className="text-primary text-glow">real humans</span>.
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto font-mono">
              The developer marketplace where businesses connect with actual craftspeople, not AI generators. Build dashboards, portfolios, e-commerce, and more.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/developers">
                <Button size="lg" className="w-full sm:w-auto font-mono text-base h-12 px-8">
                  <Terminal className="mr-2 h-5 w-5" />
                  Find a Developer
                </Button>
              </Link>
              <Link href="/templates">
                <Button variant="outline" size="lg" className="w-full sm:w-auto font-mono text-base h-12 px-8">
                  <Code2 className="mr-2 h-5 w-5" />
                  Browse Free Templates
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-card border-y border-white/5">
        <div className="container mx-auto px-4">
          <motion.div 
            {...fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-display font-bold mb-4">The Protocol</h2>
            <p className="text-muted-foreground font-mono">Execute your vision in 3 phases.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-px bg-white/10 -translate-y-1/2 z-0" />
            
            {[
              { num: "01", title: "Initialize Request", desc: "Describe your project constraints, goals, and desired tech stack." },
              { num: "02", title: "Handshake Protocol", desc: "Get matched with a specialized human developer who understands nuance." },
              { num: "03", title: "Deploy & Scale", desc: "Receive clean, maintainable code built with actual architectural intent." }
            ].map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative z-10 flex flex-col items-center text-center bg-background border border-white/5 p-8 rounded-xl shadow-lg"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary font-mono text-lg font-bold mb-6">
                  {step.num}
                </div>
                <h3 className="text-xl font-display font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIALIZATIONS */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold mb-2">Target Sectors</h2>
              <p className="text-muted-foreground font-mono">Specialized modules ready for deployment.</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { icon: Cpu, label: "Dashboards", color: "text-blue-400", bg: "bg-blue-400/10" },
              { icon: Globe, label: "Portfolios", color: "text-purple-400", bg: "bg-purple-400/10" },
              { icon: ShoppingCart, label: "E-Commerce", color: "text-emerald-400", bg: "bg-emerald-400/10" },
              { icon: Utensils, label: "Restaurants", color: "text-orange-400", bg: "bg-orange-400/10" },
              { icon: Hotel, label: "Hotels", color: "text-cyan-400", bg: "bg-cyan-400/10" }
            ].map((spec, i) => (
              <motion.div 
                key={spec.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/developers?tab=${spec.label}`} className="group block">
                  <Card className="h-full hover:bg-white/5 transition-colors border-white/5">
                    <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                      <div className={`p-4 rounded-full ${spec.bg} ${spec.color} group-hover:scale-110 transition-transform`}>
                        <spec.icon size={24} />
                      </div>
                      <span className="font-mono text-sm font-semibold">{spec.label}</span>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPER REEL */}
      <section className="py-24 bg-card border-y border-white/5">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-display font-bold mb-2">Active Operatives</h2>
              <p className="text-muted-foreground font-mono">Available 24/7. Ready to code.</p>
            </div>
            <Link href="/developers">
              <Button variant="ghost" className="font-mono text-primary hover:text-primary hover:bg-primary/10">
                View All Operatives <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDevs.map((dev, i) => (
              <motion.div
                key={dev.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="flex flex-col h-full border-white/10 hover:border-primary/50 transition-colors">
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold font-mono border border-primary/30">
                        {dev.avatar}
                      </div>
                      <Badge variant="outline" className="bg-white/5 text-[10px]">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mr-1.5 animate-pulse" />
                        AVAILABLE
                      </Badge>
                    </div>
                    <h3 className="text-lg font-display font-bold">{dev.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4 font-mono">{dev.specialty}</p>
                    
                    <div className="flex items-center gap-1 mb-6 text-primary">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} size={14} className={j < Math.floor(dev.rating) ? "fill-primary" : "opacity-30"} />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1">{dev.rating}</span>
                    </div>

                    <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                      <span className="font-mono font-bold text-lg">${dev.price}<span className="text-xs text-muted-foreground font-normal">/hr</span></span>
                      <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                        <Button size="sm" className="bg-[#25D366] hover:bg-[#25D366]/90 text-white gap-2">
                          <MessageSquare size={14} /> Connect
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FREE PRODUCTS TEASER */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div {...fadeInUp} className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-display font-bold mb-2">Open Source Assets</h2>
              <p className="text-muted-foreground font-mono">Premium templates. Zero cost.</p>
            </div>
            <Link href="/templates">
              <Button variant="ghost" className="font-mono text-primary hover:text-primary hover:bg-primary/10">
                Browse Repository <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredTemplates.map((template, i) => (
              <motion.div
                key={template.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="rounded-xl border border-white/10 bg-card overflow-hidden">
                  <div className="h-48 bg-gradient-to-br from-white/5 to-white/10 relative p-6 flex flex-col justify-between">
                    <Badge variant="secondary" className="self-start">{template.category}</Badge>
                    <h3 className="text-2xl font-display font-bold text-glow opacity-80 group-hover:opacity-100 transition-opacity">{template.name}</h3>
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{template.desc}</p>
                    <Link href="/templates">
                      <Button variant="cyber" className="w-full">
                        Inspect Source
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
