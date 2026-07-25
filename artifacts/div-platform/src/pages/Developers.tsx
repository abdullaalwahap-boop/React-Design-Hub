import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { Search, Star, MessageSquare } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { developers } from "@/data/mock"

const TABS = ["All", "Dashboards", "Portfolios", "E-Commerce", "Restaurants", "Hotels"]
const WHATSAPP_LINK = "https://wa.me/201094705519"

export function Developers() {
  const [search, setSearch] = useState("")
  const [activeTab, setActiveTab] = useState("All")

  const filteredDevs = useMemo(() => {
    return developers.filter(dev => {
      const matchesSearch = dev.name.toLowerCase().includes(search.toLowerCase()) || 
                            dev.specialty.toLowerCase().includes(search.toLowerCase())
      const matchesTab = activeTab === "All" || dev.specialty === activeTab
      return matchesSearch && matchesTab
    })
  }, [search, activeTab])

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl font-display font-bold mb-4">Active Operatives</h1>
          <p className="text-muted-foreground font-mono">Select a specialist for your deployment.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-6 mb-12">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by name or specialty..." 
              className="pl-10 h-12"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="flex overflow-x-auto pb-2 scrollbar-hide gap-2 flex-1 items-center">
            {TABS.map(tab => (
              <Button
                key={tab}
                variant={activeTab === tab ? "cyber" : "outline"}
                className={`rounded-full whitespace-nowrap ${activeTab !== tab && 'border-white/10 hover:border-white/20'}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </Button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDevs.map((dev, i) => (
            <motion.div
              key={dev.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, delay: i * 0.05 }}
              layout
            >
              <Card className="flex flex-col h-full border-white/10 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,229,89,0.1)]">
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-14 h-14 rounded-full bg-card border border-primary/30 flex items-center justify-center text-primary font-bold font-mono text-xl relative shadow-[0_0_15px_rgba(0,229,89,0.2)]">
                      {dev.avatar}
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-background rounded-full flex items-center justify-center">
                        <div className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse" />
                      </div>
                    </div>
                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 text-[10px]">
                      AVAILABLE 24/7
                    </Badge>
                  </div>
                  
                  <h3 className="text-xl font-display font-bold mb-1">{dev.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4 font-mono">{dev.specialty}</p>
                  
                  <div className="flex items-center gap-1 mb-6 text-primary">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star 
                        key={j} 
                        size={16} 
                        className={j < Math.floor(dev.rating) ? "fill-primary" : "opacity-30"} 
                      />
                    ))}
                    <span className="text-sm text-foreground ml-2 font-mono font-medium">{dev.rating}</span>
                  </div>

                  <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="font-mono font-bold text-xl text-glow">${dev.price}<span className="text-sm text-muted-foreground font-normal">/hr</span></span>
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                      <Button className="bg-[#25D366] hover:bg-[#25D366]/90 text-white gap-2 shadow-[0_0_15px_rgba(37,211,102,0.3)]">
                        <MessageSquare size={16} /> Hire
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
          
          {filteredDevs.length === 0 && (
            <div className="col-span-full py-20 text-center border border-dashed border-white/10 rounded-xl">
              <p className="text-muted-foreground font-mono">No operatives match your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
