import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Send, Sparkles } from 'lucide-react';

export default function PromptInput({ onSubmit, isLoading, selectedModels }) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = () => {
    if (prompt.trim() && selectedModels.length > 0) {
      onSubmit(prompt.trim());
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <Card className="p-6 bg-gradient-card border-border shadow-card">
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold text-card-foreground">Enter Your Prompt</h2>
        </div>
        
        <div className="space-y-4">
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything... (Ctrl/Cmd + Enter to submit)"
            className="min-h-[120px] resize-none bg-input border-border focus:border-primary focus:ring-1 focus:ring-primary text-foreground placeholder:text-muted-foreground"
            disabled={isLoading}
          />
          
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              {selectedModels.length === 0 
                ? 'Select at least one model to continue'
                : `Will query ${selectedModels.length} model${selectedModels.length > 1 ? 's' : ''}`
              }
            </div>
            
            <Button
              onClick={handleSubmit}
              disabled={!prompt.trim() || selectedModels.length === 0 || isLoading}
              className="bg-gradient-primary hover:opacity-90 text-primary-foreground font-medium px-6"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent mr-2" />
                  Generating...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Generate
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}