import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChatInterface } from "@/components/chat-messages";

export default function ChatPage() {
  return (
    <div className="h-[calc(100vh-8rem)]">
      <Card className="h-full flex flex-col">
        <CardHeader>
          <CardTitle>AI Companion</CardTitle>
          <CardDescription>
            A friendly, non-judgmental ear is here to listen.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col p-0">
            <ChatInterface />
        </CardContent>
      </Card>
    </div>
  );
}
