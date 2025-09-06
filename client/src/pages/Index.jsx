import { useState } from "react";
import ModelSelector from "@/components/ModelSelector";
import PromptInput from "@/components/PromptInput";
import ResponseDisplay from "@/components/ResponseDisplay";
import { Badge } from "@/components/ui/badge";
import { Brain, Zap } from "lucide-react";
import { useModelContext } from "@/context/ModelContext";

// Mock API call function - replace with actual API integration
const generateResponse = async (prompt, modelId) => {
  try {
    const response = await fetch("http://localhost:3000/getResponse", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt, modelId }),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
 
    const data = await response.json();    
    return data;
  } catch (error) {
    console.error("Failed to generate response:", error);
    throw error;
  }
};

export default function Index() {
  const { selectedModels, setSelectedModels } = useModelContext();
  const [responses, setResponses] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [currentPrompt, setCurrentPrompt] = useState("");

  const handleModelToggle = (modelId) => {
    setSelectedModels((prev) => {
      const newSelectedModels = prev.includes(modelId)
        ? prev.filter((id) => id !== modelId)
        : [...prev, modelId];
      console.log("Selected models:", newSelectedModels);
      return newSelectedModels;
    });
  };

  const handlePromptSubmit = async (prompt) => {
    setCurrentPrompt(prompt);
    setIsLoading(true);
    setResponses({});

    // Generate responses for all selected models concurrently
    const responsePromises = selectedModels.map(async (modelId) => {
      try {
        const response = await generateResponse(prompt, modelId);
        return { modelId, response };
      } catch (error) {
        return {
          modelId,
          response: {
            error: error.message || "Failed to generate response",
            content: null,
          },
        };
      }
    });

    // Update responses as they complete
    responsePromises.forEach(async (promise) => {
      const { modelId, response } = await promise;
      setResponses((prev) => ({
        ...prev,
        [modelId]: response,
      }));
    });

    // Wait for all responses to complete
    await Promise.all(responsePromises);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Brain className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Multi-Model LLM Comparison
            </h1>
            <Zap className="h-8 w-8 text-primary-glow" />
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Compare responses from multiple AI models simultaneously. Select
            your preferred models, enter a prompt, and see how different LLMs
            approach the same question.
          </p>
          <div className="flex items-center justify-center space-x-2 mt-4">
            <Badge
              variant="outline"
              className="bg-primary/10 text-primary border-primary/30"
            >
              Real-time comparison
            </Badge>
            <Badge
              variant="outline"
              className="bg-success/10 text-success border-success/30"
            >
              Multiple providers
            </Badge>
            <Badge
              variant="outline"
              className="bg-warning/10 text-warning border-warning/30"
            >
              Side-by-side analysis
            </Badge>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Model Selection Section */}
          <div className="w-full">
            <ModelSelector
              selectedModels={selectedModels}
              onModelToggle={handleModelToggle}
            />
          </div>

          {/* Prompt Input Section */}
          <div className="w-full">
            <PromptInput
              onSubmit={handlePromptSubmit}
              isLoading={isLoading}
              selectedModels={selectedModels}
            />
          </div>

          {/* Responses Section */}
          <div className="w-full">
            <ResponseDisplay
              responses={responses}
              isLoading={isLoading}
              selectedModels={selectedModels}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-border">
          <p className="text-muted-foreground">
            Powered by multiple AI providers • Compare and analyze different
            model capabilities
          </p>
        </div>
      </div>
    </div>
  );
}
