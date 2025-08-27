import { Tool } from "@anthropic-ai/sdk/resources/messages";

export const hikingTools: Tool[] = [
  {
    name: "check_weather",
    description: "Get weather forecast for hiking location",
    input_schema: {
      type: "object",
      properties: {
        location: {
          type: "string",
          description: "Trail location or nearby city",
        },
        date: {
          type: "string",
          description: "Date for forecast (YYYY-MM-DD)",
        },
      },
      required: ["location", "date"],
    },
  },
  {
    name: "check_trail_conditions",
    description: "Get current trail conditions and status",
    input_schema: {
      type: "object",
      properties: {
        trail_name: {
          type: "string",
          description: "Name of the hiking trail",
        },
        park: {
          type: "string",
          description: "Park or area name",
        },
      },
      required: ["trail_name"],
    },
  },
  {
    name: "get_safety_alerts",
    description: "Check for safety alerts and warnings",
    input_schema: {
      type: "object",
      properties: {
        location: {
          type: "string",
          description: "Area to check for alerts",
        },
      },
      required: ["location"],
    },
  },
];
