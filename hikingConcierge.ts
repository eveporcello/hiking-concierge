import "dotenv/config";
import Anthropic from "@anthropic-ai/sdk";
import { hikingTools } from "./tools.js";
import { executeTools } from "./toolExecutor.js";

const anthropic = new Anthropic();

export async function hikingConcierge(
  userMessage: string
): Promise<void> {
  console.log(`\n🥾 Hiker: ${userMessage}\n`);

  const messages: {
    role: "user" | "assistant";
    content: string;
  }[] = [
    {
      role: "user",
      content: `You're an expert hiking guide. Help with: ${userMessage}`,
    },
  ];

  while (true) {
    // Get Claude's response
    const response = await anthropic.messages.create({
      model: "claude-opus-4-1-20250805",
      max_tokens: 1024,
      messages,
      tools: hikingTools,
    });

    // Show Claude's text response
    const textContent = response.content.find(
      (c) => c.type === "text"
    );
    if (textContent) {
      console.log(`🏔️ Guide: ${textContent.text}`);
    }

    // Check for tool usage
    const toolUses = response.content.filter(
      (content) => content.type === "tool_use"
    );

    if (toolUses.length === 0) {
      // No more tools needed
      break;
    }

    // Show which tools Claude is using
    console.log(
      `\n🔍 Checking: ${toolUses
        .map((t) => t.name)
        .join(", ")}...`
    );

    // Add Claude's response to conversation
    messages.push({
      role: "assistant",
      content: response.content
        .filter((c) => c.type === "text")
        .map((c: any) => c.text)
        .join("\n"),
    });

    // Execute tools and add results
    const toolResults = await executeTools(toolUses);
    messages.push({
      role: "user",
      content: toolResults
        .map((r) => r.content)
        .join("\n\n"),
    });

    console.log(`📊 Information gathered!\n`);
  }
}
