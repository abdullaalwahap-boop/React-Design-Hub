import { useState } from "react"
import { motion } from "framer-motion"
import { LogIn, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

export function Login() {
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate auth
    setTimeout(() => {
      setIsLoading(false)
      toast({
        title: "Welcome back!",
        description: "Authentication successful. Connection established.",
        className: "bg-background border-primary text-foreground font-mono",
      })
    }, 1000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 pb-12 px-4 relative">
      <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none mix-blend-overlay z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] z-0 pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <div className="inline-block p-4 rounded-full bg-card border border-white/10 mb-4 shadow-[0_0_30px_rgba(0,229,89,0.1)]">
            <span className="font-display font-bold text-2xl text-glow flex items-center gap-1">
              <span className="text-primary">&lt;</span>
              Div
              <span className="text-primary">/&gt;</span>
            </span>
          </div>
          <h1 className="text-2xl font-display font-bold">System Access</h1>
          <p className="text-muted-foreground font-mono text-sm mt-2">Authenticate to manage your operatives.</p>
        </div>

        <Card className="p-1 w-full border-white/10 bg-background/50 backdrop-blur-xl">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-transparent p-1">
              <TabsTrigger value="login" className="data-[state=active]:bg-card data-[state=active]:text-primary font-mono">
                <LogIn size={14} className="mr-2" /> Login
              </TabsTrigger>
              <TabsTrigger value="register" className="data-[state=active]:bg-card data-[state=active]:text-primary font-mono">
                <UserPlus size={14} className="mr-2" /> Register
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="login" className="p-4 pt-6 outline-none">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Email</label>
                  <Input type="email" placeholder="admin@system.local" required className="bg-card" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Password</label>
                    <span className="text-xs text-primary hover:underline cursor-pointer font-mono">Reset?</span>
                  </div>
                  <Input type="password" placeholder="••••••••" required className="bg-card" />
                </div>
                <Button type="submit" variant="cyber" className="w-full mt-6 h-12" disabled={isLoading}>
                  {isLoading ? "Authenticating..." : "Initialize Session"}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="register" className="p-4 pt-6 outline-none">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Alias</label>
                  <Input type="text" placeholder="John Doe" required className="bg-card" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Email</label>
                  <Input type="email" placeholder="new@system.local" required className="bg-card" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Password</label>
                  <Input type="password" placeholder="••••••••" required className="bg-card" />
                </div>
                <Button type="submit" variant="cyber" className="w-full mt-6 h-12" disabled={isLoading}>
                  {isLoading ? "Provisioning..." : "Create Identity"}
                </Button>
              </form>
            </TabsContent>

            <div className="px-4 pb-4">
              <div className="relative mb-6 mt-2">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-white/10" />
                </div>
                <div className="relative flex justify-center text-xs uppercase font-mono">
                  <span className="bg-background/50 px-2 text-muted-foreground">Or</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" type="button" disabled className="bg-card/50 border-white/5 opacity-50 cursor-not-allowed">
                  GitHub
                </Button>
                <Button variant="outline" type="button" disabled className="bg-card/50 border-white/5 opacity-50 cursor-not-allowed">
                  Google
                </Button>
              </div>
            </div>
          </Tabs>
        </Card>
      </motion.div>
    </div>
  )
}
