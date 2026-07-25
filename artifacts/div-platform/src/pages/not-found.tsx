import { Link } from "wouter"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center pt-16">
      <div className="font-mono text-primary mb-4 animate-pulse text-6xl">404</div>
      <h1 className="text-4xl font-display font-bold mb-4">Route Not Found</h1>
      <p className="text-muted-foreground font-mono mb-8">
        The requested module does not exist in this sector.
      </p>
      <Link href="/">
        <Button variant="cyber">
          Return to Base
        </Button>
      </Link>
    </div>
  )
}
