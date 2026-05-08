import { getDb } from "./db";

export function getRecommendations(input: { userId: string; preferenceCategory?: string; tierId?: string }) {
  const db = getDb();
  const animals = db.prepare("SELECT * FROM animal_options WHERE is_available = 1").all() as any[];

  const scored = animals.map((animal) => {
    let score = 50;
    if (input.preferenceCategory) {
      switch (input.preferenceCategory) {
        case "Exotic": if (animal.rarity === "rare") score += 30; if (animal.category === "reptile") score += 20; break;
        case "Mythical": if (animal.rarity === "mythical") score += 50; break;
        case "Compact": if (animal.category === "bird") score += 20; break;
        case "DigitalTwin": if (animal.rarity === "mythical") score += 20; break;
        case "Family": if (animal.category === "mammal") score += 25; break;
      }
    }
    if (animal.rarity === "mythical") score += 5;
    else if (animal.rarity === "rare") score += 2;
    return { ...animal, score };
  });

  return scored.sort((a, b) => b.score - a.score);
}
