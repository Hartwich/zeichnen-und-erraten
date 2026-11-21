import type { SupportedLanguage } from "@open-party-lab/game-core";

const words: Readonly<Record<string, Readonly<Partial<Record<SupportedLanguage, string>>>>> = {
  Cactus: { es: "Cactus", fr: "Cactus", "pt-BR": "Cacto" }, Bicycle: { es: "Bicicleta", fr: "Vélo", "pt-BR": "Bicicleta" },
  Rocket: { es: "Cohete", fr: "Fusée", "pt-BR": "Foguete" }, Castle: { es: "Castillo", fr: "Château", "pt-BR": "Castelo" },
  Cloud: { es: "Nube", fr: "Nuage", "pt-BR": "Nuvem" }, Pineapple: { es: "Piña", fr: "Ananas", "pt-BR": "Abacaxi" },
  Dinosaur: { es: "Dinosaurio", fr: "Dinosaure", "pt-BR": "Dinossauro" }, Umbrella: { es: "Paraguas", fr: "Parapluie", "pt-BR": "Guarda-chuva" },
  "Blackout": { es: "Laguna mental", fr: "Trou noir", "pt-BR": "Amnésia alcoólica" },
  "Blood alcohol level": { es: "Nivel de alcohol en sangre", fr: "Taux d’alcoolémie", "pt-BR": "Teor de álcool no sangue" },
  Breathalyser: { es: "Alcoholímetro", fr: "Éthylotest", "pt-BR": "Bafômetro" },
  "Smoking weed": { es: "Fumar marihuana", fr: "Fumer du cannabis", "pt-BR": "Fumar maconha" },
  Cannabis: { es: "Cannabis", fr: "Cannabis", "pt-BR": "Cannabis" }, Marijuana: { es: "Marihuana", fr: "Marijuana", "pt-BR": "Maconha" },
  Weed: { es: "Hierba", fr: "Herbe", "pt-BR": "Erva" }, Hashish: { es: "Hachís", fr: "Haschisch", "pt-BR": "Haxixe" },
  Joint: { es: "Porro", fr: "Joint", "pt-BR": "Baseado" }, Bong: { es: "Pipa de agua", fr: "Bang", "pt-BR": "Bongue" },
  "Smoking a joint": { es: "Fumar un porro", fr: "Fumer un joint", "pt-BR": "Fumar um baseado" },
  Grinder: { es: "Triturador", fr: "Grinder", "pt-BR": "Dichavador" }, "Rolling paper": { es: "Papel de liar", fr: "Feuille à rouler", "pt-BR": "Seda" },
  "Space cake": { es: "Pastel de cannabis", fr: "Gâteau au cannabis", "pt-BR": "Bolo de maconha" },
  "Hash cookie": { es: "Galleta de cannabis", fr: "Cookie au cannabis", "pt-BR": "Biscoito de maconha" },
  "The munchies": { es: "Antojo después de fumar", fr: "Fringale", "pt-BR": "Larica" },
  "Cannabis cafe": { es: "Cafetería de cannabis", fr: "Café cannabis", "pt-BR": "Cafeteria de cannabis" },
  Stoner: { es: "Piedrero", fr: "Fumeur de cannabis", "pt-BR": "Maconheiro" }
};

export function translatedDrawingWord(english: string, language: SupportedLanguage): string | undefined {
  return language === "de" || language === "en" ? undefined : words[english]?.[language];
}
