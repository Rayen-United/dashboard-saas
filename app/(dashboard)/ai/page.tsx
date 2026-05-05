import { AiChatPanel } from "@/components/ai/ai-chat-panel";
import { SectionTitle } from "@/components/ui/section-title";

export default function AiAssistantPage() {
  return (
    <div className="p-6 lg:p-10">
      <div className="mx-auto max-w-3xl pb-6">
        <SectionTitle
          eyebrow="Copilot"
          title="AI Assistant"
          description="Chat runs through Groq (Llama 3.1 8B Instant). Ask about dashboard concepts, workflows, or how to interpret charts and tables."
        />
      </div>
      <AiChatPanel />
    </div>
  );
}
