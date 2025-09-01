export interface TrailConditions {
  trail_name: string;
  difficulty: "easy" | "moderate" | "hard" | "very_hard";
  distance_miles: number;
  elevation_gain_ft: number;
  current_conditions: string;
  trail_status: "open" | "closed" | "limited";
  water_availability: boolean;
}

export interface WeatherForecast {
  location: string;
  date: string;
  temperature_high: number;
  temperature_low: number;
  conditions: string;
  precipitation_chance: number;
  wind_speed: number;
}

export interface SafetyAlert {
  alert_type:
    | "wildlife"
    | "weather"
    | "fire"
    | "trail_closure";
  severity: "low" | "moderate" | "high" | "extreme";
  description: string;
  recommendations: string[];
}

export interface GearRecommendations {
  difficulty: "easy" | "moderate" | "hard" | "very_hard";
  weather: string;
  recommended_items: string[];
  estimated_cost: number;
  notes: string[];
}
