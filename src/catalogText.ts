import type { LocalizedGameTextMap } from "@open-party-lab/game-core";

export const zeichnenUndErratenText = {
  "de": {
    "displayName": "Zeichnen & Erraten",
    "description": "Eine Person zeichnet auf dem Handy, alle anderen raten das Wort.",
    "visual": {
      "eyebrow": "Zeichnen"
    }
  },
  "en": {
    "displayName": "Draw & Guess",
    "description": "One player draws on the phone while everyone else guesses the word.",
    "lobbySetup": {
      "title": "Word category",
      "description": "Choose which words may appear in this round.",
      "fields": {
        "category": {
          "label": "Category",
          "options": {
            "standard": {
              "label": "Family",
              "description": "Family-friendly drawing words."
            },
            "adult": {
              "label": "18+",
              "description": "Adult party words."
            },
            "all": {
              "label": "All",
              "description": "Family and adult words mixed together."
            }
          }
        },
        "roundSeconds": {
          "label": "Round time in seconds (0 = unlimited)",
          "description": "Choose how long players have to guess."
        }
      }
    },
    "visual": {
      "eyebrow": "Drawing"
    }
  }
} as const satisfies LocalizedGameTextMap;
