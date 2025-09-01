import {
  generateWeather,
  generateTrailConditions,
  generateSafetyAlerts,
  generateGearRecommendations
} from "./mockData.js";

export async function executeTools(
  toolCalls: any[]
): Promise<any[]> {
  const results = [];

  for (const toolCall of toolCalls) {
    let result;

    switch (toolCall.name) {
      case "check_weather":
        result = generateWeather(
          toolCall.input.location,
          toolCall.input.date
        );
        break;

      case "check_trail_conditions":
        result = generateTrailConditions(
          toolCall.input.trail_name,
          toolCall.input.park
        );
        break;

      case "get_safety_alerts":
        result = generateSafetyAlerts(
          toolCall.input.location
        );
        break;

      case "recommend_gear":
        result = generateGearRecommendations(
          toolCall.input.difficulty,
          toolCall.input.weather
        );
        break;

      default:
        result = {
          error: `Unknown tool: ${toolCall.name}`
        };
    }

    results.push({
      tool_call_id: toolCall.id,
      content: JSON.stringify(result, null, 2)
    });
  }

  return results;
}
