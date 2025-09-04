import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Copy, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { useState } from 'react';

export default function ResponseDisplay({ responses, isLoading, selectedModels }) {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (text, modelId) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(modelId);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  const getModelName = (modelId) => {
    const modelNames = {
      'gpt-4': 'GPT-4',
      'gpt-3.5-turbo': 'GPT-3.5 Turbo',
      'gemini-pro': 'Gemini Pro',
      'claude-3': 'Claude 3 Sonnet',
      'llama-2': 'Llama 2',
      'palm-2': 'PaLM 2'
    };
    return modelNames[modelId] || modelId;
  };

  const getModelColor = (modelId) => {
    const colors = {
      'gpt-4': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      'gpt-3.5-turbo': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'gemini-pro': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'claude-3': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      'llama-2': 'bg-red-500/20 text-red-400 border-red-500/30',
      'palm-2': 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
    };
    return colors[modelId] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  };

  if (selectedModels.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-muted-foreground text-lg">
          Select models to see responses here
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Model Responses</h2>
      
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {selectedModels.map((modelId) => {
          const response = responses[modelId];
          const isModelLoading = isLoading && !response;
          const hasError = response?.error;
          
          return (
            <Card key={modelId} className="p-6 bg-gradient-card border-border shadow-card">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Badge variant="outline" className={getModelColor(modelId)}>
                      {getModelName(modelId)}
                    </Badge>
                    
                    {isModelLoading && (
                      <div className="flex items-center space-x-2 text-muted-foreground">
                        <Clock className="h-4 w-4 animate-pulse" />
                        <span className="text-sm">Generating...</span>
                      </div>
                    )}
                    
                    {hasError && (
                      <div className="flex items-center space-x-2 text-destructive">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm">Error</span>
                      </div>
                    )}
                    
                    {response?.content && !hasError && (
                      <div className="flex items-center space-x-2 text-success">
                        <CheckCircle className="h-4 w-4" />
                        <span className="text-sm">Complete</span>
                      </div>
                    )}
                  </div>
                  
                  {response?.content && !hasError && (
                    <button
                      onClick={() => handleCopy(response.content, modelId)}
                      className="p-2 rounded-md hover:bg-accent transition-colors"
                      title="Copy response"
                    >
                      {copiedId === modelId ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4 text-muted-foreground" />
                      )}
                    </button>
                  )}
                </div>
                
                {/* Content */}
                <div className="min-h-[120px]">
                  {isModelLoading ? (
                    <div className="flex items-center justify-center h-32">
                      <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent" />
                    </div>
                  ) : hasError ? (
                    <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                      <p className="text-destructive font-medium">Failed to generate response</p>
                      <p className="text-destructive/80 text-sm mt-1">{response.error}</p>
                    </div>
                  ) : response?.content ? (
                    <div className="prose prose-invert max-w-none">
                      <div className="text-card-foreground whitespace-pre-wrap leading-relaxed">
                        {response.content}
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-32 text-muted-foreground">
                      Waiting for prompt...
                    </div>
                  )}
                </div>
                
                {/* Footer with metrics */}
                {response?.content && !hasError && (
                  <div className="flex items-center justify-between pt-3 border-t border-border text-xs text-muted-foreground">
                    <span>{response.content.length} characters</span>
                    <span>Response time: {response.duration || 'N/A'}</span>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}