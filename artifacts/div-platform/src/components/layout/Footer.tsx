import { Link } from "wouter"

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background py-12 mt-20">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="font-display font-bold text-xl flex items-center gap-2 mb-4">
            <span className="text-primary">&lt;</span>
            Div
            <span className="text-primary">/&gt;</span>
          </Link>
          <p className="text-sm text-muted-foreground max-w-sm">
            Connecting real human developers with real business needs. 
            Because code is craft, not just generation.
          </p>
        </div>
        <div>
          <h3 className="font-mono text-sm uppercase tracking-wider text-foreground mb-4">Platform</h3>
          <ul className="space-y-2">
            <li><Link href="/developers" className="text-sm text-muted-foreground hover:text-primary transition-colors">Find a Developer</Link></li>
            <li><Link href="/templates" className="text-sm text-muted-foreground hover:text-primary transition-colors">Free Templates</Link></li>
            <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-sm uppercase tracking-wider text-foreground mb-4">Legal</h3>
          <ul className="space-y-2">
            <li><span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">Privacy Policy</span></li>
            <li><span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">Terms of Service</span></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/5 text-sm text-muted-foreground flex justify-between items-center">
        <p> {new Date().getFullYear()} Div Platform. All rights reserved.</p>
        <div className="font-mono text-xs opacity-50 text-glow">SYS_ONLINE</div>
      </div>
    </footer>
  )
}
