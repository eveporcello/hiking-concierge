import { Tool } from "@anthropic-ai/sdk/resources/messages";

export const hikingTools: Tool[] = [
  {
    name: "check_weather",
    description:
      "Retrieves detailed weather forecast including temperature, precipitation, wind conditions, and visibility for hiking planning at a specific location and date",
    input_schema: {
      type: "object",
      properties: {
        location: {
          type: "string",
          description: "Trail location or nearby city"
        },
        date: {
          type: "string",
          description: "Date for forecast (YYYY-MM-DD)"
        }
      },
      required: ["location", "date"]
    }
  },
  {
    name: "check_trail_conditions",
    description:
      "Checks current trail status including closures, maintenance work, difficulty changes, snow/ice conditions, and accessibility updates",
    input_schema: {
      type: "object",
      properties: {
        trail_name: {
          type: "string",
          description: "Name of the hiking trail"
        },
        park: {
          type: "string",
          description: "Park or area name"
        }
      },
      required: ["trail_name"]
    }
  },
  {
    name: "get_safety_alerts",
    description:
      "Monitors for active safety warnings including wildlife activity, weather advisories, trail hazards, and emergency notifications in a specified area",
    input_schema: {
      type: "object",
      properties: {
        location: {
          type: "string",
          description: "Area to check for alerts"
        }
      },
      required: ["location"]
    }
  },
  {
    name: "recommend_gear",
    description: "Suggest hiking gear based on conditions",
    input_schema: {
      type: "object",
      properties: {
        difficulty: { type: "string" },
        weather: { type: "string" }
      },
      required: ["difficulty"]
    }
  }
];
