# 🏔️ Hiking Concierge - Claude Tool Calling Demo

Let's take a look at how Claude's tool calling works by building a hiking assistant that can check weather, trail conditions, safety alerts, and recommend gear.

* 📽️ [Presentation Slides](https://www.canva.com/design/DAGxSE6aXKI/Qc_UJgeViicxf3JPMauv6A/edit?utm_content=DAGxSE6aXKI&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton)

## You'll Learn:

1. **Intelligent tool selection** - How Claude decides which tools to use based on context
2. **Multi-turn conversations** - Building agents that gather information across multiple steps
3. **Tool definition patterns** - Structuring tools with clear schemas and descriptions
4. **Mock vs. real data** - How to prototype with mock data before connecting real APIs

## What This Demo Does

Ask the hiking concierge questions like:
- "What should I pack for Mount Rainier this weekend?"
- "Is it safe to hike Yellowstone trails right now?"
- "What's the weather forecast for my Yosemite trip?"

Watch as Claude:
- 🌤️ Checks weather conditions
- 🥾 Evaluates trail status
- ⚠️ Reviews safety alerts
- 🎒 Recommends appropriate gear

## Project Setup

```bash
git clone https://github.com/eveporcello/hiking-concierge
cd hiking-concierge
npm install
```

### Add your API key to `.env` file

Go to [https://console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys) to generate your own.

```
ANTHROPIC_API_KEY=<your-api-key-here>
```

### Run the demo

```bash
npm run demo
```

## Project Structure

```
├── src/
│   ├── index.ts           # Main demo runner
│   ├── hikingConcierge.ts # Core conversation loop
│   ├── tools.js           # Tool definitions
│   ├── toolExecutor.js    # Tool execution logic
│   ├── mockData.js        # Mock data generators
│   └── types.js           # TypeScript type definitions
```

## Key Concepts

### Tool Definition
Each tool needs a clear name, description, and input schema:
```javascript
{
  name: "check_weather",
  description: "Gets weather forecast for hiking planning",
  input_schema: {
    // JSON Schema for parameters
  }
}
```

## Next Steps

Ready to build your own tool-calling agent? Try:
- Adding new tools (restaurant recommendations, gear reviews)
- Connecting real APIs (replace mock data with live weather services)
- Building different types of assistants (travel planning, fitness coaching)

Happy hiking! 🥾