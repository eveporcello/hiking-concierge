import { hikingConcierge } from "./hikingConcierge.js";

async function runDemo(): Promise<void> {
  console.log(
    "🏔️ === Hiking Assistant Tool Calling Demo === 🏔️\n"
  );

  const scenarios = [
    "What gear should I bring to Angels Landing in bad weather?",
    "I'm a beginner - recommend something easy near Yosemite this weekend",
    "Planning Half Dome next Saturday - is it safe with current conditions?"
  ];

  for (let i = 0; i < scenarios.length; i++) {
    console.log(`\n🎯 Demo ${i + 1}:`);
    console.log("─".repeat(60));

    await hikingConcierge(
      scenarios[i] || "Generic hiking question"
    );

    if (i < scenarios.length - 1) {
      console.log("\n" + "🏃‍♂️".repeat(15) + "\n");
    }
  }
}

// Error handling
async function main(): Promise<void> {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      throw new Error("ANTHROPIC_API_KEY required");
    }

    await runDemo();
  } catch (error) {
    console.error("Demo failed:", error);
  }
}

main();
