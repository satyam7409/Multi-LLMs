import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';

const AVAILABLE_MODELS = [
  {
    id: 'gpt-4',
    name: 'GPT-4',
    provider: 'OpenAI',
    description: 'Most capable GPT model',
    color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
  },
  {
    id: 'gemini-1.5-flash',
    name: 'Gemini',
    provider: 'Google',
    description: 'Google\'s advanced model',
    color: 'bg-purple-500/20 text-purple-400 border-purple-500/30'
  },
  {
    id: 'claude-3',
    name: 'Claude 3 Sonnet',
    provider: 'Anthropic',
    description: 'Helpful and harmless',
    color: 'bg-orange-500/20 text-orange-400 border-orange-500/30'
  },
  {
    id: 'llama-2',
    name: 'Llama 2',
    provider: 'Meta',
    description: 'Open source LLM',
    color: 'bg-red-500/20 text-red-400 border-red-500/30'
  },
  {
    id: 'DeepSeek',
    name: 'PaLM 2',
    provider: 'Google',
    description: 'Pathways Language Model',
    color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
  },
    {
    id: 'Grok',
    name: 'Grok',
    provider: 'Elon Musk',
    description: 'Pathways Language Model',
    color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
  }
];

export default function ModelSelector({ selectedModels, onModelToggle }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          Select Models
        </h2>
        <Badge variant="secondary" className="text-muted-foreground">
          {selectedModels.length} selected
        </Badge>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {AVAILABLE_MODELS.map((model) => {
          const isSelected = selectedModels.includes(model.id);
          
          return (
            <Card 
              key={model.id}
              className={`p-4 cursor-pointer transition-all duration-300 hover:shadow-hover border ${
                isSelected 
                  ? 'border-primary shadow-glow bg-gradient-card' 
                  : 'border-border hover:border-primary/50 bg-card'
              }`}
              onClick={() => onModelToggle(model.id)}
            >
              <div className="flex items-start space-x-3">
                <Checkbox 
                  checked={isSelected}
                  onChange={() => onModelToggle(model.id)}
                  className="mt-1"
                />
                
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-card-foreground">{model.name}</h3>
                    <Badge variant="outline" className={model.color}>
                      {model.provider}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-muted-foreground">
                    {model.description}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}