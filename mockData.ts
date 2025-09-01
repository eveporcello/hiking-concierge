import {
  TrailConditions,
  WeatherForecast,
  SafetyAlert,
  GearRecommendations
} from "./types.js";

export function generateWeather(
  location: string,
  date: string
): WeatherForecast {
  const conditions = [
    "Clear skies",
    "Partly cloudy",
    "Thunderstorms possible",
    "Light rain"
  ];

  return {
    location,
    date,
    temperature_high: Math.round(Math.random() * 25 + 65),
    temperature_low: Math.round(Math.random() * 20 + 45),
    conditions:
      conditions[
        Math.floor(Math.random() * conditions.length)
      ] || "Clear skies",
    precipitation_chance: Math.round(Math.random() * 100),
    wind_speed: Math.round(Math.random() * 20)
  };
}

export function generateTrailConditions(
  trailName: string,
  park?: string
): TrailConditions {
  const difficulties: Array<
    "easy" | "moderate" | "hard" | "very_hard"
  > = ["easy", "moderate", "hard", "very_hard"];
  const conditions = [
    "Excellent - dry and well-maintained",
    "Good - some muddy sections",
    "Fair - rocky with loose gravel",
    "Poor - muddy and slippery"
  ];

  const difficulty = difficulties[
    Math.floor(Math.random() * difficulties.length)
  ] as "easy" | "moderate" | "hard" | "very_hard";

  return {
    trail_name: trailName,
    difficulty,
    distance_miles:
      Math.round((Math.random() * 12 + 2) * 10) / 10,
    elevation_gain_ft: Math.round(
      Math.random() * 3000 + 500
    ),
    current_conditions:
      conditions[
        Math.floor(Math.random() * conditions.length)
      ] || "Good condition",
    trail_status: Math.random() > 0.15 ? "open" : "limited",
    water_availability: Math.random() > 0.3
  };
}

export function generateSafetyAlerts(
  location: string
): SafetyAlert[] {
  const possibleAlerts = [
    {
      alert_type: "wildlife" as const,
      severity: "moderate" as const,
      description: "Increased bear activity in the area",
      recommendations: [
        "Store food properly",
        "Make noise while hiking",
        "Carry bear spray"
      ]
    },
    {
      alert_type: "weather" as const,
      severity: "high" as const,
      description: "Afternoon thunderstorms expected",
      recommendations: [
        "Start early",
        "Be prepared to turn back",
        "Avoid exposed areas"
      ]
    }
  ];

  // Return 0-2 alerts randomly
  const numAlerts = Math.floor(Math.random() * 3);
  return possibleAlerts.slice(0, numAlerts);
}

export function generateGearRecommendations(
  difficulty: "easy" | "moderate" | "hard" | "very_hard",
  weather: string
): GearRecommendations {
  const gearItems = [
    "Hiking boots",
    "Moisture-wicking base layer",
    "Rain jacket",
    "First aid kit",
    "Headlamp",
    "Water bottles",
    "Navigation device"
  ];

  const weatherNotes = {
    sunny: [
      "Bring sun protection",
      "Extra water essential"
    ],
    rainy: [
      "Waterproof everything",
      "Pack extra dry clothes"
    ],
    cold: ["Layer up", "Insulated boots recommended"],
    windy: [
      "Secure all loose items",
      "Wind-resistant outer layer"
    ]
  };

  // Add more gear for harder difficulties
  const numItems =
    difficulty === "easy"
      ? 5
      : difficulty === "moderate"
      ? 6
      : 7;

  return {
    difficulty,
    weather,
    recommended_items: gearItems.slice(0, numItems),
    estimated_cost: Math.round(Math.random() * 500 + 200),
    notes: weatherNotes[
      weather as keyof typeof weatherNotes
    ] || ["Standard hiking precautions apply"]
  };
}
