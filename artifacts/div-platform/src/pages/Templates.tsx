import { useState } from "react"
import { motion } from "framer-motion"
import { Terminal, Check, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { templates } from "@/data/mock"

const WHATSAPP_LINK = "https://wa.me/201094705519"

export function Templates() {
  const [selectedTemplate, setSelectedTemplate] = useState<typeof templates[0] | null>(null)

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl font-display font-bold mb-4">Open Repository</h1>
          <p className="text-muted-foreground font-mono">Premium boilerplate templates. Zero cost.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {templates.map((template, i) => (
            <motion.div
              key={template.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="flex flex-col h-full border-white/10 bg-card overflow-hidden group">
                <div className="h-40 bg-gradient-to-br from-white/5 to-white/10 relative p-6 flex flex-col justify-between border-b border-white/5">
                  <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay"></div>
                  <Badge variant="cyber" className="self-start relative z-10">{template.category}</Badge>
                  <h3 className="text-2xl font-display font-bold text-glow opacity-80 group-hover:opacity-100 transition-opacity relative z-10">
                    {template.name}
                  </h3>
                </div>
                <CardContent className="p-6 flex-1 flex flex-col">
                  <p className="text-sm text-muted-foreground mb-6 flex-1">{template.desc}</p>
                  <Button 
                    variant="outline" 
                    className="w-full font-mono border-white/20 hover:border-primary hover:text-primary transition-colors"
                    onClick={() => setSelectedTemplate(template)}
                  >
                    <Terminal className="mr-2 h-4 w-4" /> View Source
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedTemplate} onOpenChange={(open) => !open && setSelectedTemplate(null)}>
        <DialogContent className="max-w-3xl bg-background border-primary/20 shadow-[0_0_50px_rgba(0,229,89,0.1)] overflow-hidden flex flex-col max-h-[90vh]">
          {selectedTemplate && (
            <>
              <DialogHeader className="p-6 pb-2">
                <div className="flex items-center gap-3 mb-2">
                  <Badge variant="cyber">{selectedTemplate.category}</Badge>
                  <DialogTitle className="text-2xl font-display">{selectedTemplate.name}</DialogTitle>
                </div>
                <DialogDescription className="text-base text-muted-foreground">
                  {selectedTemplate.desc}
                </DialogDescription>
              </DialogHeader>

              <div className="flex-1 overflow-y-auto p-6 pt-4 space-y-6">
                <div>
                  <h4 className="font-mono text-sm uppercase tracking-wider text-primary mb-3">Key Features</h4>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {selectedTemplate.features.map(feat => (
                      <li key={feat} className="flex items-center text-sm text-muted-foreground">
                        <Check size={16} className="text-primary mr-2" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-sm uppercase tracking-wider text-primary mb-3">Source Snippet</h4>
                  <div className="rounded-lg bg-[#0d1117] border border-white/10 overflow-hidden font-mono text-sm">
                    <div className="bg-[#161b22] px-4 py-2 border-b border-white/10 flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-destructive/80" />
                      <div className="w-3 h-3 rounded-full bg-orange-400/80" />
                      <div className="w-3 h-3 rounded-full bg-primary/80" />
                    </div>
                    <div className="p-4 overflow-x-auto text-[#e6edf3]">
                      <pre className="whitespace-pre">
                        <code>
                          {selectedTemplate.codeSnippet.split('\n').map((line, i) => {
                            // extremely basic syntax highlighting rules
                            let highlightedLine = line
                              .replace(/\b(import|export|from|default|const|let|return|function)\b/g, '<span style="color: var(--sh-keyword)">$1</span>')
                              .replace(/(['"`])(.*?)\1/g, '<span style="color: var(--sh-string)">$1$2$1</span>')
                              .replace(/\b([A-Z][a-zA-Z0-9_]*)\b/g, '<span style="color: var(--sh-class)">$1</span>')
                              .replace(/(\/\/.*)/g, '<span style="color: var(--sh-comment)">$1</span>')
                              .replace(/(<[a-zA-Z0-9_]+|>|<\/[a-zA-Z0-9_]+>)/g, '<span style="color: var(--sh-entity)">$1</span>');
                            
                            return (
                              <div key={i} className="table-row">
                                <span className="table-cell text-right pr-4 text-white/20 select-none">{i + 1}</span>
                                <span className="table-cell" dangerouslySetInnerHTML={{ __html: highlightedLine }} />
                              </div>
                            )
                          })}
                        </code>
                      </pre>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-4 border-t border-white/10 bg-card mt-auto flex justify-end">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button className="w-full bg-[#25D366] hover:bg-[#25D366]/90 text-white gap-2 font-mono h-12 px-8">
                    <MessageSquare size={18} /> Request Full Source
                  </Button>
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
