import * as React from "react"
import { Link, useLocation } from "wouter"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [location] = useLocation()
  const [isOpen, setIsOpen] = React.useState(false)

  const links = [
    { href: "/", label: "Home" },
    { href: "/developers", label: "Developers" },
    { href: "/templates", label: "Templates" },
    { href: "/about", label: "About" },
  ]

  // Close mobile menu on route change
  React.useEffect(() => {
    setIsOpen(false)
  }, [location])

  return (
    <nav className="fixed top-0 inset-x-0 h-16 border-b border-white/5 bg-background/80 backdrop-blur-md z-50">
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        <Link href="/" className="font-display font-bold text-xl text-glow flex items-center gap-2">
          <span className="text-primary">&lt;</span>
          Div
          <span className="text-primary">/&gt;</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "text-sm font-mono transition-colors hover:text-primary",
                  location === link.href ? "text-primary" : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="h-4 w-px bg-white/10" />
          <Link href="/login" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-8 px-5 font-mono">
            Login
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-foreground p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-16 inset-x-0 bg-background border-b border-white/5 p-4 flex flex-col gap-4">
          {links.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={cn(
                "text-base font-mono p-2 rounded-md transition-colors",
                location === link.href ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/login" className="w-full mt-2 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-10 px-4 font-mono">
            Login
          </Link>
        </div>
      )}
    </nav>
  )
}
