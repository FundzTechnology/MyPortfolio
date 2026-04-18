
"use client";

import { useState } from "react";
import { aiAssistedContactMessage } from "@/ai/flows/ai-assisted-contact-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Send, Copy, CheckCircle2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ContactAssistant() {
  const [interest, setInterest] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!interest) return;
    
    setLoading(true);
    try {
      const result = await aiAssistedContactMessage({ interest });
      setSuggestion(result.suggestedMessage);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate a message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(suggestion);
    toast({
      title: "Copied!",
      description: "Message template copied to clipboard.",
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-12">
      <Card className="glass-panel border-primary/20">
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-xs font-headline uppercase tracking-widest text-primary/80">AI Inquiry Assistant</span>
          </div>
          <CardTitle className="font-headline text-2xl">Draft your inquiry with AI</CardTitle>
          <CardDescription>Tell me what you're looking to build, and I'll generate a professional message for you to send to Emmanuel.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleGenerate} className="flex gap-2">
            <Input 
              placeholder="e.g. A copy trading bot for Solana" 
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="bg-background/50 border-white/10"
            />
            <Button 
              type="submit" 
              disabled={loading || !interest}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Generate"}
            </Button>
          </form>

          {suggestion && (
            <div className="relative animate-in fade-in slide-in-from-top-4 duration-500">
              <div className="p-4 rounded-md bg-background/80 border border-primary/20 text-sm font-mono whitespace-pre-wrap text-muted-foreground leading-relaxed">
                {suggestion}
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute top-2 right-2 hover:bg-primary/20 hover:text-primary"
                onClick={copyToClipboard}
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
