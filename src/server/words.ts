import type { SupportedLanguage } from "@open-party-lab/game-core";
import type { ZeichnenUndErratenWordCategory } from "../protocol.js";
import { translatedDrawingWord } from "./translatedWords.js";

// Authored bilingual pairs retain the existing category membership and vocabulary.
export const drawingWords = [
  {
    "de": "Kaktus",
    "en": "Cactus",
    "category": "standard"
  },
  {
    "de": "Fahrrad",
    "en": "Bicycle",
    "category": "standard"
  },
  {
    "de": "Rakete",
    "en": "Rocket",
    "category": "standard"
  },
  {
    "de": "Schloss",
    "en": "Castle",
    "category": "standard"
  },
  {
    "de": "Wolke",
    "en": "Cloud",
    "category": "standard"
  },
  {
    "de": "Ananas",
    "en": "Pineapple",
    "category": "standard"
  },
  {
    "de": "Dinosaurier",
    "en": "Dinosaur",
    "category": "standard"
  },
  {
    "de": "Regenschirm",
    "en": "Umbrella",
    "category": "standard"
  },
  {
    "de": "Pinguin",
    "en": "Penguin",
    "category": "standard"
  },
  {
    "de": "Leuchtturm",
    "en": "Lighthouse",
    "category": "standard"
  },
  {
    "de": "Trompete",
    "en": "Trumpet",
    "category": "standard"
  },
  {
    "de": "Vulkan",
    "en": "Volcano",
    "category": "standard"
  },
  {
    "de": "Apfel",
    "en": "Apple",
    "category": "standard"
  },
  {
    "de": "Banane",
    "en": "Banana",
    "category": "standard"
  },
  {
    "de": "Kirsche",
    "en": "Cherry",
    "category": "standard"
  },
  {
    "de": "Erdbeere",
    "en": "Strawberry",
    "category": "standard"
  },
  {
    "de": "Birne",
    "en": "Pear",
    "category": "standard"
  },
  {
    "de": "Zitrone",
    "en": "Lemon",
    "category": "standard"
  },
  {
    "de": "Orange",
    "en": "Orange",
    "category": "standard"
  },
  {
    "de": "Traube",
    "en": "Grape",
    "category": "standard"
  },
  {
    "de": "Wassermelone",
    "en": "Watermelon",
    "category": "standard"
  },
  {
    "de": "Kiwi",
    "en": "Kiwi",
    "category": "standard"
  },
  {
    "de": "Pfirsich",
    "en": "Peach",
    "category": "standard"
  },
  {
    "de": "Mango",
    "en": "Mango",
    "category": "standard"
  },
  {
    "de": "Kokosnuss",
    "en": "Coconut",
    "category": "standard"
  },
  {
    "de": "Avocado",
    "en": "Avocado",
    "category": "standard"
  },
  {
    "de": "Karotte",
    "en": "Carrot",
    "category": "standard"
  },
  {
    "de": "Tomate",
    "en": "Tomato",
    "category": "standard"
  },
  {
    "de": "Gurke",
    "en": "Cucumber",
    "category": "standard"
  },
  {
    "de": "Paprika",
    "en": "Bell pepper",
    "category": "standard"
  },
  {
    "de": "Pilz",
    "en": "Mushroom",
    "category": "standard"
  },
  {
    "de": "Brokkoli",
    "en": "Broccoli",
    "category": "standard"
  },
  {
    "de": "Kartoffel",
    "en": "Potato",
    "category": "standard"
  },
  {
    "de": "Zwiebel",
    "en": "Onion",
    "category": "standard"
  },
  {
    "de": "Knoblauch",
    "en": "Garlic",
    "category": "standard"
  },
  {
    "de": "Mais",
    "en": "Corn",
    "category": "standard"
  },
  {
    "de": "Brot",
    "en": "Bread",
    "category": "standard"
  },
  {
    "de": "Kaese",
    "en": "Cheese",
    "category": "standard"
  },
  {
    "de": "Pizza",
    "en": "Pizza",
    "category": "standard"
  },
  {
    "de": "Hamburger",
    "en": "Hamburger",
    "category": "standard"
  },
  {
    "de": "Pommes",
    "en": "Chips",
    "category": "standard"
  },
  {
    "de": "Spaghetti",
    "en": "Spaghetti",
    "category": "standard"
  },
  {
    "de": "Suppe",
    "en": "Soup",
    "category": "standard"
  },
  {
    "de": "Kuchen",
    "en": "Cake",
    "category": "standard"
  },
  {
    "de": "Eis",
    "en": "Ice cream",
    "category": "standard"
  },
  {
    "de": "Keks",
    "en": "Biscuit",
    "category": "standard"
  },
  {
    "de": "Tasse",
    "en": "Cup",
    "category": "standard"
  },
  {
    "de": "Loeffel",
    "en": "Spoon",
    "category": "standard"
  },
  {
    "de": "Gabel",
    "en": "Fork",
    "category": "standard"
  },
  {
    "de": "Messer",
    "en": "Knife",
    "category": "standard"
  },
  {
    "de": "Teller",
    "en": "Plate",
    "category": "standard"
  },
  {
    "de": "Topf",
    "en": "Cooking pot",
    "category": "standard"
  },
  {
    "de": "Pfanne",
    "en": "Frying pan",
    "category": "standard"
  },
  {
    "de": "Kuehlschrank",
    "en": "Fridge",
    "category": "standard"
  },
  {
    "de": "Toaster",
    "en": "Toaster",
    "category": "standard"
  },
  {
    "de": "Mixer",
    "en": "Blender",
    "category": "standard"
  },
  {
    "de": "Backofen",
    "en": "Oven",
    "category": "standard"
  },
  {
    "de": "Lampe",
    "en": "Lamp",
    "category": "standard"
  },
  {
    "de": "Sofa",
    "en": "Sofa",
    "category": "standard"
  },
  {
    "de": "Stuhl",
    "en": "Chair",
    "category": "standard"
  },
  {
    "de": "Tisch",
    "en": "Table",
    "category": "standard"
  },
  {
    "de": "Bett",
    "en": "Bed",
    "category": "standard"
  },
  {
    "de": "Kissen",
    "en": "Pillow",
    "category": "standard"
  },
  {
    "de": "Decke",
    "en": "Blanket",
    "category": "standard"
  },
  {
    "de": "Schrank",
    "en": "Wardrobe",
    "category": "standard"
  },
  {
    "de": "Spiegel",
    "en": "Mirror",
    "category": "standard"
  },
  {
    "de": "Fenster",
    "en": "Window",
    "category": "standard"
  },
  {
    "de": "Tuer",
    "en": "Door",
    "category": "standard"
  },
  {
    "de": "Teppich",
    "en": "Carpet",
    "category": "standard"
  },
  {
    "de": "Uhr",
    "en": "Clock",
    "category": "standard"
  },
  {
    "de": "Vase",
    "en": "Vase",
    "category": "standard"
  },
  {
    "de": "Kerze",
    "en": "Candle",
    "category": "standard"
  },
  {
    "de": "Schluessel",
    "en": "Key",
    "category": "standard"
  },
  {
    "de": "Rucksack",
    "en": "Backpack",
    "category": "standard"
  },
  {
    "de": "Koffer",
    "en": "Suitcase",
    "category": "standard"
  },
  {
    "de": "Brille",
    "en": "Glasses",
    "category": "standard"
  },
  {
    "de": "Hut",
    "en": "Hat",
    "category": "standard"
  },
  {
    "de": "Schuh",
    "en": "Shoe",
    "category": "standard"
  },
  {
    "de": "Jacke",
    "en": "Jacket",
    "category": "standard"
  },
  {
    "de": "Hose",
    "en": "Trousers",
    "category": "standard"
  },
  {
    "de": "Kleid",
    "en": "Dress",
    "category": "standard"
  },
  {
    "de": "Handschuh",
    "en": "Glove",
    "category": "standard"
  },
  {
    "de": "Schal",
    "en": "Scarf",
    "category": "standard"
  },
  {
    "de": "Fahne",
    "en": "Flag",
    "category": "standard"
  },
  {
    "de": "Ball",
    "en": "Ball",
    "category": "standard"
  },
  {
    "de": "Drachen",
    "en": "Kite",
    "category": "standard"
  },
  {
    "de": "Schaukel",
    "en": "Swing",
    "category": "standard"
  },
  {
    "de": "Rutsche",
    "en": "Slide",
    "category": "standard"
  },
  {
    "de": "Zelt",
    "en": "Tent",
    "category": "standard"
  },
  {
    "de": "Luftballon",
    "en": "Balloon",
    "category": "standard"
  },
  {
    "de": "Geschenk",
    "en": "Present",
    "category": "standard"
  },
  {
    "de": "Krone",
    "en": "Crown",
    "category": "standard"
  },
  {
    "de": "Roboter",
    "en": "Robot",
    "category": "standard"
  },
  {
    "de": "Pirat",
    "en": "Pirate",
    "category": "standard"
  },
  {
    "de": "Ritter",
    "en": "Knight",
    "category": "standard"
  },
  {
    "de": "Prinzessin",
    "en": "Princess",
    "category": "standard"
  },
  {
    "de": "Zauberer",
    "en": "Wizard",
    "category": "standard"
  },
  {
    "de": "Hexe",
    "en": "Witch",
    "category": "standard"
  },
  {
    "de": "Drache",
    "en": "Dragon",
    "category": "standard"
  },
  {
    "de": "Einhorn",
    "en": "Unicorn",
    "category": "standard"
  },
  {
    "de": "Monster",
    "en": "Monster",
    "category": "standard"
  },
  {
    "de": "Geist",
    "en": "Ghost",
    "category": "standard"
  },
  {
    "de": "Skelett",
    "en": "Skeleton",
    "category": "standard"
  },
  {
    "de": "Vampir",
    "en": "Vampire",
    "category": "standard"
  },
  {
    "de": "Werwolf",
    "en": "Werewolf",
    "category": "standard"
  },
  {
    "de": "Alien",
    "en": "Alien",
    "category": "standard"
  },
  {
    "de": "Astronaut",
    "en": "Astronaut",
    "category": "standard"
  },
  {
    "de": "Planet",
    "en": "Planet",
    "category": "standard"
  },
  {
    "de": "Stern",
    "en": "Star",
    "category": "standard"
  },
  {
    "de": "Mond",
    "en": "Moon",
    "category": "standard"
  },
  {
    "de": "Sonne",
    "en": "Sun",
    "category": "standard"
  },
  {
    "de": "Saturn",
    "en": "Saturn",
    "category": "standard"
  },
  {
    "de": "Komet",
    "en": "Comet",
    "category": "standard"
  },
  {
    "de": "Meteorit",
    "en": "Meteorite",
    "category": "standard"
  },
  {
    "de": "Ufo",
    "en": "UFO",
    "category": "standard"
  },
  {
    "de": "Feuerwehr",
    "en": "Fire engine",
    "category": "standard"
  },
  {
    "de": "Polizei",
    "en": "Police",
    "category": "standard"
  },
  {
    "de": "Krankenwagen",
    "en": "Ambulance",
    "category": "standard"
  },
  {
    "de": "Traktor",
    "en": "Tractor",
    "category": "standard"
  },
  {
    "de": "Motorrad",
    "en": "Motorbike",
    "category": "standard"
  },
  {
    "de": "Bus",
    "en": "Bus",
    "category": "standard"
  },
  {
    "de": "Zug",
    "en": "Train",
    "category": "standard"
  },
  {
    "de": "Flugzeug",
    "en": "Airplane",
    "category": "standard"
  },
  {
    "de": "Hubschrauber",
    "en": "Helicopter",
    "category": "standard"
  },
  {
    "de": "Boot",
    "en": "Boat",
    "category": "standard"
  },
  {
    "de": "U-Boot",
    "en": "Submarine",
    "category": "standard"
  },
  {
    "de": "Segelboot",
    "en": "Sailboat",
    "category": "standard"
  },
  {
    "de": "Lastwagen",
    "en": "Lorry",
    "category": "standard"
  },
  {
    "de": "Taxi",
    "en": "Taxi",
    "category": "standard"
  },
  {
    "de": "Ampel",
    "en": "Traffic light",
    "category": "standard"
  },
  {
    "de": "Strasse",
    "en": "Road",
    "category": "standard"
  },
  {
    "de": "Bruecke",
    "en": "Bridge",
    "category": "standard"
  },
  {
    "de": "Tunnel",
    "en": "Tunnel",
    "category": "standard"
  },
  {
    "de": "Berg",
    "en": "Mountain",
    "category": "standard"
  },
  {
    "de": "Fluss",
    "en": "River",
    "category": "standard"
  },
  {
    "de": "See",
    "en": "Lake",
    "category": "standard"
  },
  {
    "de": "Meer",
    "en": "Sea",
    "category": "standard"
  },
  {
    "de": "Insel",
    "en": "Island",
    "category": "standard"
  },
  {
    "de": "Palme",
    "en": "Palm tree",
    "category": "standard"
  },
  {
    "de": "Wald",
    "en": "Forest",
    "category": "standard"
  },
  {
    "de": "Baum",
    "en": "Tree",
    "category": "standard"
  },
  {
    "de": "Blume",
    "en": "Flower",
    "category": "standard"
  },
  {
    "de": "Rose",
    "en": "Rose",
    "category": "standard"
  },
  {
    "de": "Sonnenblume",
    "en": "Sunflower",
    "category": "standard"
  },
  {
    "de": "Klee",
    "en": "Clover",
    "category": "standard"
  },
  {
    "de": "Pilzhaus",
    "en": "Mushroom house",
    "category": "standard"
  },
  {
    "de": "Vogel",
    "en": "Bird",
    "category": "standard"
  },
  {
    "de": "Eule",
    "en": "Owl",
    "category": "standard"
  },
  {
    "de": "Ente",
    "en": "Duck",
    "category": "standard"
  },
  {
    "de": "Huhn",
    "en": "Chicken",
    "category": "standard"
  },
  {
    "de": "Hahn",
    "en": "Rooster",
    "category": "standard"
  },
  {
    "de": "Pferd",
    "en": "Horse",
    "category": "standard"
  },
  {
    "de": "Kuh",
    "en": "Cow",
    "category": "standard"
  },
  {
    "de": "Schaf",
    "en": "Sheep",
    "category": "standard"
  },
  {
    "de": "Schwein",
    "en": "Pig",
    "category": "standard"
  },
  {
    "de": "Ziege",
    "en": "Goat",
    "category": "standard"
  },
  {
    "de": "Hund",
    "en": "Dog",
    "category": "standard"
  },
  {
    "de": "Katze",
    "en": "Cat",
    "category": "standard"
  },
  {
    "de": "Maus",
    "en": "Mouse",
    "category": "standard"
  },
  {
    "de": "Hase",
    "en": "Rabbit",
    "category": "standard"
  },
  {
    "de": "Fuchs",
    "en": "Fox",
    "category": "standard"
  },
  {
    "de": "Baer",
    "en": "Bear",
    "category": "standard"
  },
  {
    "de": "Loewe",
    "en": "Lion",
    "category": "standard"
  },
  {
    "de": "Tiger",
    "en": "Tiger",
    "category": "standard"
  },
  {
    "de": "Elefant",
    "en": "Elephant",
    "category": "standard"
  },
  {
    "de": "Giraffe",
    "en": "Giraffe",
    "category": "standard"
  },
  {
    "de": "Zebra",
    "en": "Zebra",
    "category": "standard"
  },
  {
    "de": "Affe",
    "en": "Monkey",
    "category": "standard"
  },
  {
    "de": "Gorilla",
    "en": "Gorilla",
    "category": "standard"
  },
  {
    "de": "Panda",
    "en": "Panda",
    "category": "standard"
  },
  {
    "de": "Koala",
    "en": "Koala",
    "category": "standard"
  },
  {
    "de": "Kaenguru",
    "en": "Kangaroo",
    "category": "standard"
  },
  {
    "de": "Pinguinkueken",
    "en": "Penguin chick",
    "category": "standard"
  },
  {
    "de": "Wal",
    "en": "Whale",
    "category": "standard"
  },
  {
    "de": "Hai",
    "en": "Shark",
    "category": "standard"
  },
  {
    "de": "Delfin",
    "en": "Dolphin",
    "category": "standard"
  },
  {
    "de": "Krake",
    "en": "Octopus",
    "category": "standard"
  },
  {
    "de": "Schildkroete",
    "en": "Turtle",
    "category": "standard"
  },
  {
    "de": "Seepferdchen",
    "en": "Seahorse",
    "category": "standard"
  },
  {
    "de": "Fisch",
    "en": "Fish",
    "category": "standard"
  },
  {
    "de": "Qualle",
    "en": "Jellyfish",
    "category": "standard"
  },
  {
    "de": "Biene",
    "en": "Bee",
    "category": "standard"
  },
  {
    "de": "Schmetterling",
    "en": "Butterfly",
    "category": "standard"
  },
  {
    "de": "Marienkaefer",
    "en": "Ladybird",
    "category": "standard"
  },
  {
    "de": "Ameise",
    "en": "Ant",
    "category": "standard"
  },
  {
    "de": "Spinne",
    "en": "Spider",
    "category": "standard"
  },
  {
    "de": "Schnecke",
    "en": "Snail",
    "category": "standard"
  },
  {
    "de": "Regenbogen",
    "en": "Rainbow",
    "category": "standard"
  },
  {
    "de": "Blitz",
    "en": "Lightning",
    "category": "standard"
  },
  {
    "de": "Schnee",
    "en": "Snow",
    "category": "standard"
  },
  {
    "de": "Schneemann",
    "en": "Snowman",
    "category": "standard"
  },
  {
    "de": "Schlitten",
    "en": "Sledge",
    "category": "standard"
  },
  {
    "de": "Skateboard",
    "en": "Skateboard",
    "category": "standard"
  },
  {
    "de": "Inlineskates",
    "en": "Inline skates",
    "category": "standard"
  },
  {
    "de": "Gitarre",
    "en": "Guitar",
    "category": "standard"
  },
  {
    "de": "Klavier",
    "en": "Piano",
    "category": "standard"
  },
  {
    "de": "Geige",
    "en": "Violin",
    "category": "standard"
  },
  {
    "de": "Floete",
    "en": "Flute",
    "category": "standard"
  },
  {
    "de": "Mikrofon",
    "en": "Microphone",
    "category": "standard"
  },
  {
    "de": "Kamera",
    "en": "Camera",
    "category": "standard"
  },
  {
    "de": "Fernseher",
    "en": "Television",
    "category": "standard"
  },
  {
    "de": "Laptop",
    "en": "Laptop",
    "category": "standard"
  },
  {
    "de": "Tablet",
    "en": "Tablet",
    "category": "standard"
  },
  {
    "de": "Handy",
    "en": "Phone",
    "category": "standard"
  },
  {
    "de": "Kopfhoerer",
    "en": "Headphones",
    "category": "standard"
  },
  {
    "de": "Joystick",
    "en": "Joystick",
    "category": "standard"
  },
  {
    "de": "Buch",
    "en": "Book",
    "category": "standard"
  },
  {
    "de": "Heft",
    "en": "Notebook",
    "category": "standard"
  },
  {
    "de": "Stift",
    "en": "Pen",
    "category": "standard"
  },
  {
    "de": "Radiergummi",
    "en": "Eraser",
    "category": "standard"
  },
  {
    "de": "Lineal",
    "en": "Ruler",
    "category": "standard"
  },
  {
    "de": "Schere",
    "en": "Scissors",
    "category": "standard"
  },
  {
    "de": "Bumerang",
    "en": "Boomerang",
    "category": "standard"
  },
  {
    "de": "Taschenlampe",
    "en": "Torch",
    "category": "standard"
  },
  {
    "de": "Lupe",
    "en": "Magnifying glass",
    "category": "standard"
  },
  {
    "de": "Fernglas",
    "en": "Binoculars",
    "category": "standard"
  },
  {
    "de": "Kompass",
    "en": "Compass",
    "category": "standard"
  },
  {
    "de": "Sandburg",
    "en": "Sandcastle",
    "category": "standard"
  },
  {
    "de": "Muschel",
    "en": "Seashell",
    "category": "standard"
  },
  {
    "de": "Schaufel",
    "en": "Shovel",
    "category": "standard"
  },
  {
    "de": "Iglu",
    "en": "Igloo",
    "category": "standard"
  },
  {
    "de": "Pyramide",
    "en": "Pyramid",
    "category": "standard"
  },
  {
    "de": "Schatzkarte",
    "en": "Treasure map",
    "category": "standard"
  },
  {
    "de": "Schatztruhe",
    "en": "Treasure chest",
    "category": "standard"
  },
  {
    "de": "Zauberstab",
    "en": "Magic wand",
    "category": "standard"
  },
  {
    "de": "Hexenkessel",
    "en": "Witch's cauldron",
    "category": "standard"
  },
  {
    "de": "Feenfluegel",
    "en": "Fairy wings",
    "category": "standard"
  },
  {
    "de": "Regenstiefel",
    "en": "Rain boots",
    "category": "standard"
  },
  {
    "de": "Wecker",
    "en": "Alarm clock",
    "category": "standard"
  },
  {
    "de": "Zahnbuerste",
    "en": "Toothbrush",
    "category": "standard"
  },
  {
    "de": "Seifenblase",
    "en": "Soap bubble",
    "category": "standard"
  },
  {
    "de": "Springseil",
    "en": "Skipping rope",
    "category": "standard"
  },
  {
    "de": "Frisbee",
    "en": "Frisbee",
    "category": "standard"
  },
  {
    "de": "Hula-Hoop-Reifen",
    "en": "Hula hoop",
    "category": "standard"
  },
  {
    "de": "Rollschuh",
    "en": "Roller skate",
    "category": "standard"
  },
  {
    "de": "Tennisschlaeger",
    "en": "Tennis racket",
    "category": "standard"
  },
  {
    "de": "Basketballkorb",
    "en": "Basketball hoop",
    "category": "standard"
  },
  {
    "de": "Fussballtor",
    "en": "Football goal",
    "category": "standard"
  },
  {
    "de": "Medaille",
    "en": "Medal",
    "category": "standard"
  },
  {
    "de": "Pokal",
    "en": "Trophy",
    "category": "standard"
  },
  {
    "de": "Schlagzeug",
    "en": "Drum kit",
    "category": "standard"
  },
  {
    "de": "Akkordeon",
    "en": "Accordion",
    "category": "standard"
  },
  {
    "de": "Notenschluessel",
    "en": "Musical clef",
    "category": "standard"
  },
  {
    "de": "Flamingo",
    "en": "Flamingo",
    "category": "standard"
  },
  {
    "de": "Pfau",
    "en": "Peacock",
    "category": "standard"
  },
  {
    "de": "Krokodil",
    "en": "Crocodile",
    "category": "standard"
  },
  {
    "de": "Nilpferd",
    "en": "Hippopotamus",
    "category": "standard"
  },
  {
    "de": "Chamäleon",
    "en": "Chameleon",
    "category": "standard"
  },
  {
    "de": "Frosch",
    "en": "Frog",
    "category": "standard"
  },
  {
    "de": "Krabbe",
    "en": "Crab",
    "category": "standard"
  },
  {
    "de": "Hummer",
    "en": "Lobster",
    "category": "standard"
  },
  {
    "de": "Seestern",
    "en": "Starfish",
    "category": "standard"
  },
  {
    "de": "Fledermaus",
    "en": "Bat",
    "category": "standard"
  },
  {
    "de": "Eichhoernchen",
    "en": "Squirrel",
    "category": "standard"
  },
  {
    "de": "Igel",
    "en": "Hedgehog",
    "category": "standard"
  },
  {
    "de": "Reh",
    "en": "Deer",
    "category": "standard"
  },
  {
    "de": "Esel",
    "en": "Donkey",
    "category": "standard"
  },
  {
    "de": "Lama",
    "en": "Llama",
    "category": "standard"
  },
  {
    "de": "Biber",
    "en": "Beaver",
    "category": "standard"
  },
  {
    "de": "Otter",
    "en": "Otter",
    "category": "standard"
  },
  {
    "de": "Faultier",
    "en": "Sloth",
    "category": "standard"
  },
  {
    "de": "Papagei",
    "en": "Parrot",
    "category": "standard"
  },
  {
    "de": "Strauss",
    "en": "Ostrich",
    "category": "standard"
  },
  {
    "de": "Truthahn",
    "en": "Turkey",
    "category": "standard"
  },
  {
    "de": "Kochmuetze",
    "en": "Chef's hat",
    "category": "standard"
  },
  {
    "de": "Gummistiefel",
    "en": "Wellies",
    "category": "standard"
  },
  {
    "de": "Schlafsack",
    "en": "Sleeping bag",
    "category": "standard"
  },
  {
    "de": "Schneekugel",
    "en": "Snow globe",
    "category": "standard"
  },
  {
    "de": "Wasserpistole",
    "en": "Water pistol",
    "category": "standard"
  },
  {
    "de": "Seifenblasenstab",
    "en": "Bubble wand",
    "category": "standard"
  },
  {
    "de": "Schluesselbund",
    "en": "Keyring",
    "category": "standard"
  },
  {
    "de": "Zirkuszelt",
    "en": "Circus tent",
    "category": "standard"
  },
  {
    "de": "Jonglierbaelle",
    "en": "Juggling balls",
    "category": "standard"
  },
  {
    "de": "Detektivlupe",
    "en": "Detective's magnifier",
    "category": "standard"
  },
  {
    "de": "Gartenzwerg",
    "en": "Garden gnome",
    "category": "standard"
  },
  {
    "de": "Vogelscheuche",
    "en": "Scarecrow",
    "category": "standard"
  },
  {
    "de": "Briefkasten",
    "en": "Letterbox",
    "category": "standard"
  },
  {
    "de": "Waschmaschine",
    "en": "Washing machine",
    "category": "standard"
  },
  {
    "de": "Staubsauger",
    "en": "Vacuum cleaner",
    "category": "standard"
  },
  {
    "de": "Badewanne",
    "en": "Bathtub",
    "category": "standard"
  },
  {
    "de": "Zahnarztstuhl",
    "en": "Dentist's chair",
    "category": "standard"
  },
  {
    "de": "Feuerwerk",
    "en": "Fireworks",
    "category": "standard"
  },
  {
    "de": "Wetterhahn",
    "en": "Weather vane",
    "category": "standard"
  },
  {
    "de": "Wegweiser",
    "en": "Signpost",
    "category": "standard"
  },
  {
    "de": "Schneekette",
    "en": "Snow chain",
    "category": "standard"
  },
  {
    "de": "Schiffsschraube",
    "en": "Ship's propeller",
    "category": "standard"
  },
  {
    "de": "Wasserfall",
    "en": "Waterfall",
    "category": "standard"
  },
  {
    "de": "Vogelnest",
    "en": "Bird's nest",
    "category": "standard"
  },
  {
    "de": "Bienenstock",
    "en": "Beehive",
    "category": "standard"
  },
  {
    "de": "Cocktail",
    "en": "Cocktail",
    "category": "adult"
  },
  {
    "de": "Bierkrug",
    "en": "Beer mug",
    "category": "adult"
  },
  {
    "de": "Weinflasche",
    "en": "Wine bottle",
    "category": "adult"
  },
  {
    "de": "Whiskyglas",
    "en": "Whisky glass",
    "category": "adult"
  },
  {
    "de": "Sektflasche",
    "en": "Sparkling wine bottle",
    "category": "adult"
  },
  {
    "de": "Champagner",
    "en": "Champagne",
    "category": "adult"
  },
  {
    "de": "Nachtclub",
    "en": "Nightclub",
    "category": "adult"
  },
  {
    "de": "Diskokugel",
    "en": "Disco ball",
    "category": "adult"
  },
  {
    "de": "Afterparty",
    "en": "Afterparty",
    "category": "adult"
  },
  {
    "de": "Barkeeper",
    "en": "Bartender",
    "category": "adult"
  },
  {
    "de": "Karaoke-Bar",
    "en": "Karaoke bar",
    "category": "adult"
  },
  {
    "de": "Casino",
    "en": "Casino",
    "category": "adult"
  },
  {
    "de": "Poker",
    "en": "Poker",
    "category": "adult"
  },
  {
    "de": "Roulette",
    "en": "Roulette",
    "category": "adult"
  },
  {
    "de": "Zigarette",
    "en": "Cigarette",
    "category": "adult"
  },
  {
    "de": "Shisha",
    "en": "Hookah",
    "category": "adult"
  },
  {
    "de": "Katerfruehstueck",
    "en": "Hangover breakfast",
    "category": "adult"
  },
  {
    "de": "Junggesellenabschied",
    "en": "Stag party",
    "category": "adult"
  },
  {
    "de": "Limousine",
    "en": "Limousine",
    "category": "adult"
  },
  {
    "de": "Clubstempel",
    "en": "Club stamp",
    "category": "adult"
  },
  {
    "de": "High Heels",
    "en": "High heels",
    "category": "adult"
  },
  {
    "de": "Lippenstift",
    "en": "Lipstick",
    "category": "adult"
  },
  {
    "de": "Parfuem",
    "en": "Perfume",
    "category": "adult"
  },
  {
    "de": "Tattoo",
    "en": "Tattoo",
    "category": "adult"
  },
  {
    "de": "Piercing",
    "en": "Piercing",
    "category": "adult"
  },
  {
    "de": "Dessous",
    "en": "Lingerie",
    "category": "adult"
  },
  {
    "de": "BH",
    "en": "Bra",
    "category": "adult"
  },
  {
    "de": "Tanga",
    "en": "Thong",
    "category": "adult"
  },
  {
    "de": "Kondom",
    "en": "Condom",
    "category": "adult"
  },
  {
    "de": "Handschellen",
    "en": "Handcuffs",
    "category": "adult"
  },
  {
    "de": "Peitsche",
    "en": "Whip",
    "category": "adult"
  },
  {
    "de": "Massageoel",
    "en": "Massage oil",
    "category": "adult"
  },
  {
    "de": "Whirlpool",
    "en": "Hot tub",
    "category": "adult"
  },
  {
    "de": "Sauna",
    "en": "Sauna",
    "category": "adult"
  },
  {
    "de": "Hotelzimmer",
    "en": "Hotel room",
    "category": "adult"
  },
  {
    "de": "Doppelbett",
    "en": "Double bed",
    "category": "adult"
  },
  {
    "de": "Rosenblaetter",
    "en": "Rose petals",
    "category": "adult"
  },
  {
    "de": "Liebesbrief",
    "en": "Love letter",
    "category": "adult"
  },
  {
    "de": "Blind Date",
    "en": "Blind date",
    "category": "adult"
  },
  {
    "de": "Flirt",
    "en": "Flirting",
    "category": "adult"
  },
  {
    "de": "Verlobungsring",
    "en": "Engagement ring",
    "category": "adult"
  },
  {
    "de": "Hochzeitsnacht",
    "en": "Wedding night",
    "category": "adult"
  },
  {
    "de": "Schaumbad",
    "en": "Bubble bath",
    "category": "adult"
  },
  {
    "de": "Schlafmaske",
    "en": "Sleep mask",
    "category": "adult"
  },
  {
    "de": "Poledance",
    "en": "Pole dancing",
    "category": "adult"
  },
  {
    "de": "Striptease",
    "en": "Striptease",
    "category": "adult"
  },
  {
    "de": "Kamasutra",
    "en": "Kama Sutra",
    "category": "adult"
  },
  {
    "de": "Lederjacke",
    "en": "Leather jacket",
    "category": "adult"
  },
  {
    "de": "Lackschuh",
    "en": "Patent shoe",
    "category": "adult"
  },
  {
    "de": "Mitternachtskuss",
    "en": "Midnight kiss",
    "category": "adult"
  },
  {
    "de": "Sektglas",
    "en": "Champagne flute",
    "category": "adult"
  },
  {
    "de": "Tanzflaeche",
    "en": "Dance floor",
    "category": "adult"
  },
  {
    "de": "VIP-Band",
    "en": "VIP wristband",
    "category": "adult"
  },
  {
    "de": "Badehose",
    "en": "Swimming trunks",
    "category": "adult"
  },
  {
    "de": "Bikini",
    "en": "Bikini",
    "category": "adult"
  },
  {
    "de": "Liebesschloss",
    "en": "Love lock",
    "category": "adult"
  },
  {
    "de": "Candle-Light-Dinner",
    "en": "Candlelit dinner",
    "category": "adult"
  },
  {
    "de": "Herzchenboxer",
    "en": "Heart-print boxers",
    "category": "adult"
  },
  {
    "de": "Partybus",
    "en": "Party bus",
    "category": "adult"
  },
  {
    "de": "Liebesnest",
    "en": "Love nest",
    "category": "adult"
  },
  {
    "de": "Vorspiel",
    "en": "Foreplay",
    "category": "adult"
  },
  {
    "de": "Orgasmus",
    "en": "Orgasm",
    "category": "adult"
  },
  {
    "de": "Sexstellung",
    "en": "Sex position",
    "category": "adult"
  },
  {
    "de": "Missionarsstellung",
    "en": "Missionary position",
    "category": "adult"
  },
  {
    "de": "Reiterstellung",
    "en": "Cowgirl position",
    "category": "adult"
  },
  {
    "de": "Doggy Style",
    "en": "Doggy style",
    "category": "adult"
  },
  {
    "de": "Neunundsechzig",
    "en": "Sixty-nine",
    "category": "adult"
  },
  {
    "de": "Zungenkuss",
    "en": "French kiss",
    "category": "adult"
  },
  {
    "de": "Liebesbiss",
    "en": "Love bite",
    "category": "adult"
  },
  {
    "de": "Bettgefluester",
    "en": "Pillow talk",
    "category": "adult"
  },
  {
    "de": "Dirty Talk",
    "en": "Dirty talk",
    "category": "adult"
  },
  {
    "de": "Sexting",
    "en": "Sexting",
    "category": "adult"
  },
  {
    "de": "Gleitgel",
    "en": "Lubricant",
    "category": "adult"
  },
  {
    "de": "Dildo",
    "en": "Dildo",
    "category": "adult"
  },
  {
    "de": "Vibrator",
    "en": "Vibrator",
    "category": "adult"
  },
  {
    "de": "Sexspielzeug",
    "en": "Sex toy",
    "category": "adult"
  },
  {
    "de": "Lustkugel",
    "en": "Ben Wa ball",
    "category": "adult"
  },
  {
    "de": "Sexshop",
    "en": "Sex shop",
    "category": "adult"
  },
  {
    "de": "Swingerclub",
    "en": "Swingers club",
    "category": "adult"
  },
  {
    "de": "Safer Sex",
    "en": "Safer sex",
    "category": "adult"
  },
  {
    "de": "Kondompackung",
    "en": "Condom packet",
    "category": "adult"
  },
  {
    "de": "Reizwaesche",
    "en": "Erotic lingerie",
    "category": "adult"
  },
  {
    "de": "Strapse",
    "en": "Suspenders",
    "category": "adult"
  },
  {
    "de": "Latexoutfit",
    "en": "Latex outfit",
    "category": "adult"
  },
  {
    "de": "Augenbinde",
    "en": "Blindfold",
    "category": "adult"
  },
  {
    "de": "Liebesschaukel",
    "en": "Sex swing",
    "category": "adult"
  },
  {
    "de": "Lapdance",
    "en": "Lap dance",
    "category": "adult"
  },
  {
    "de": "Burlesque",
    "en": "Burlesque",
    "category": "adult"
  },
  {
    "de": "Fetisch",
    "en": "Fetish",
    "category": "adult"
  },
  {
    "de": "BDSM",
    "en": "BDSM",
    "category": "adult"
  },
  {
    "de": "Erotikroman",
    "en": "Erotic novel",
    "category": "adult"
  },
  {
    "de": "Nacktbaden",
    "en": "Skinny-dipping",
    "category": "adult"
  },
  {
    "de": "Oben Ohne",
    "en": "Topless",
    "category": "adult"
  },
  {
    "de": "Kussmund",
    "en": "Pouting lips",
    "category": "adult"
  },
  {
    "de": "Rollenspiel",
    "en": "Roleplay",
    "category": "adult"
  },
  {
    "de": "Liebeswuerfel",
    "en": "Love dice",
    "category": "adult"
  },
  {
    "de": "Lustschloss",
    "en": "Pleasure palace",
    "category": "adult"
  },
  {
    "de": "Stripclub",
    "en": "Strip club",
    "category": "adult"
  },
  {
    "de": "Private Dance",
    "en": "Private dance",
    "category": "adult"
  },
  {
    "de": "Bodypaint",
    "en": "Body paint",
    "category": "adult"
  },
  {
    "de": "Mojito",
    "en": "Mojito",
    "category": "adult"
  },
  {
    "de": "Tequila",
    "en": "Tequila",
    "category": "adult"
  },
  {
    "de": "Weinkorken",
    "en": "Wine cork",
    "category": "adult"
  },
  {
    "de": "Flaschenoeffner",
    "en": "Bottle opener",
    "category": "adult"
  },
  {
    "de": "Bierdeckel",
    "en": "Beer mat",
    "category": "adult"
  },
  {
    "de": "Pfandflasche",
    "en": "Returnable bottle",
    "category": "adult"
  },
  {
    "de": "Tuersteher",
    "en": "Bouncer",
    "category": "adult"
  },
  {
    "de": "DJ-Pult",
    "en": "DJ booth",
    "category": "adult"
  },
  {
    "de": "Festivalbaendchen",
    "en": "Festival wristband",
    "category": "adult"
  },
  {
    "de": "Hotelbar",
    "en": "Hotel bar",
    "category": "adult"
  },
  {
    "de": "Zimmerservice",
    "en": "Room service",
    "category": "adult"
  },
  {
    "de": "Hochzeitstorte",
    "en": "Wedding cake",
    "category": "adult"
  },
  {
    "de": "Hochzeitsstrauss",
    "en": "Wedding bouquet",
    "category": "adult"
  },
  {
    "de": "Ehering",
    "en": "Wedding ring",
    "category": "adult"
  },
  {
    "de": "Scheidungspapiere",
    "en": "Divorce papers",
    "category": "adult"
  },
  {
    "de": "Dating-App",
    "en": "Dating app",
    "category": "adult"
  },
  {
    "de": "Tinder-Profil",
    "en": "Tinder profile",
    "category": "adult"
  },
  {
    "de": "Liebesurlaub",
    "en": "Romantic getaway",
    "category": "adult"
  },
  {
    "de": "Paartherapie",
    "en": "Couples therapy",
    "category": "adult"
  },
  {
    "de": "Liebesroman",
    "en": "Romance novel",
    "category": "adult"
  },
  {
    "de": "Morgenmantel",
    "en": "Dressing gown",
    "category": "adult"
  },
  {
    "de": "Spitzenbody",
    "en": "Lace bodysuit",
    "category": "adult"
  },
  {
    "de": "Netzstrumpfhose",
    "en": "Fishnet tights",
    "category": "adult"
  },
  {
    "de": "Neckholder",
    "en": "Halter top",
    "category": "adult"
  },
  {
    "de": "Massagekerze",
    "en": "Massage candle",
    "category": "adult"
  },
  {
    "de": "Bettlaken",
    "en": "Bedsheet",
    "category": "adult"
  },
  {
    "de": "Federboa",
    "en": "Feather boa",
    "category": "adult"
  },
  {
    "de": "Liebesspiel",
    "en": "Lovemaking",
    "category": "adult"
  },
  {
    "de": "Bettakrobatik",
    "en": "Bedroom acrobatics",
    "category": "adult"
  },
  {
    "de": "Kondomautomat",
    "en": "Condom machine",
    "category": "adult"
  },
  {
    "de": "Verhuetung",
    "en": "Contraception",
    "category": "adult"
  },
  {
    "de": "Schwangerschaftstest",
    "en": "Pregnancy test",
    "category": "adult"
  },
  {
    "de": "Menstruationstasse",
    "en": "Menstrual cup",
    "category": "adult"
  },
  {
    "de": "Erotikmesse",
    "en": "Erotic trade fair",
    "category": "adult"
  },
  {
    "de": "Swingerparty",
    "en": "Swingers party",
    "category": "adult"
  },
  {
    "de": "Paartanzkurs",
    "en": "Couples dance class",
    "category": "adult"
  },
  {
    "de": "Verfuehrung",
    "en": "Seduction",
    "category": "adult"
  },
  {
    "de": "Kussabdruck",
    "en": "Lipstick mark",
    "category": "adult"
  },
  {
    "de": "Knutschfleck",
    "en": "Hickey",
    "category": "adult"
  },
  {
    "de": "Liebesgutschein",
    "en": "Love voucher",
    "category": "adult"
  },
  {
    "de": "Hotel-Minikuehlschrank",
    "en": "Hotel minibar",
    "category": "adult"
  },
  {
    "de": "Champagnerdusche",
    "en": "Champagne shower",
    "category": "adult"
  },
  {
    "de": "Burlesque-Tanz",
    "en": "Burlesque dance",
    "category": "adult"
  },
  {
    "de": "Bauchtaenzerin",
    "en": "Belly dancer",
    "category": "adult"
  },
  {
    "de": "Kneipentour",
    "en": "Pub crawl",
    "category": "adult"
  },
  {
    "de": "Happy Hour",
    "en": "Happy hour",
    "category": "adult"
  },
  {
    "de": "Karaoke-Mikrofon",
    "en": "Karaoke microphone",
    "category": "adult"
  },
  {
    "de": "Tanzschuhe",
    "en": "Dance shoes",
    "category": "adult"
  },
  {
    "de": "Hochzeitsreise",
    "en": "Honeymoon",
    "category": "adult"
  },
  {
    "de": "Eheberatung",
    "en": "Marriage counselling",
    "category": "adult"
  },
  {
    "de": "Liebesbotschaft",
    "en": "Love note",
    "category": "adult"
  },
  {
    "de": "Verlobungsfeier",
    "en": "Engagement party",
    "category": "adult"
  },
  {
    "de": "Erwachsenenhotel",
    "en": "Adults-only hotel",
    "category": "adult"
  },
  {
    "de": "Reizvolle Unterwaesche",
    "en": "Seductive underwear",
    "category": "adult"
  },
  {
    "de": "Lustperlen",
    "en": "Pleasure beads",
    "category": "adult"
  },
  {
    "de": "Erotikspielzeug",
    "en": "Erotic toy",
    "category": "adult"
  },
  {
    "de": "Kondompackung XXL",
    "en": "XXL condom packet",
    "category": "adult"
  },
  {
    "de": "Strip-Poker",
    "en": "Strip poker",
    "category": "adult"
  },
  {
    "de": "Sinnliche Massage",
    "en": "Sensual massage",
    "category": "adult"
  },
  {
    "de": "Samtfesseln",
    "en": "Velvet restraints",
    "category": "adult"
  },
  {
    "de": "Rollentausch",
    "en": "Role reversal",
    "category": "adult"
  },
  {
    "de": "Schaumbad zu zweit",
    "en": "Bubble bath for two",
    "category": "adult"
  },
  {
    "de": "Schluesselloch",
    "en": "Keyhole",
    "category": "adult"
  },
  {
    "de": "Liebesnestchen",
    "en": "Little love nest",
    "category": "adult"
  },
  {
    "de": "Penis",
    "en": "Penis",
    "category": "adult"
  },
  {
    "de": "Vagina",
    "en": "Vagina",
    "category": "adult"
  },
  {
    "de": "Vulva",
    "en": "Vulva",
    "category": "adult"
  },
  {
    "de": "Klitoris",
    "en": "Clitoris",
    "category": "adult"
  },
  {
    "de": "Hoden",
    "en": "Testicles",
    "category": "adult"
  },
  {
    "de": "Hodensack",
    "en": "Scrotum",
    "category": "adult"
  },
  {
    "de": "Eichel",
    "en": "Glans",
    "category": "adult"
  },
  {
    "de": "Vorhaut",
    "en": "Foreskin",
    "category": "adult"
  },
  {
    "de": "Schamhaar",
    "en": "Pubic hair",
    "category": "adult"
  },
  {
    "de": "Schwanz",
    "en": "Cock",
    "category": "adult"
  },
  {
    "de": "Moese",
    "en": "Pussy",
    "category": "adult"
  },
  {
    "de": "Titten",
    "en": "Tits",
    "category": "adult"
  },
  {
    "de": "Nippel",
    "en": "Nipple",
    "category": "adult"
  },
  {
    "de": "Arschloch",
    "en": "Asshole",
    "category": "adult"
  },
  {
    "de": "Erektion",
    "en": "Erection",
    "category": "adult"
  },
  {
    "de": "Sperma",
    "en": "Semen",
    "category": "adult"
  },
  {
    "de": "Samenerguss",
    "en": "Ejaculation",
    "category": "adult"
  },
  {
    "de": "Sex",
    "en": "Sex",
    "category": "adult"
  },
  {
    "de": "Ficken",
    "en": "Fucking",
    "category": "adult"
  },
  {
    "de": "Voegeln",
    "en": "Screwing",
    "category": "adult"
  },
  {
    "de": "Bumsen",
    "en": "Shagging",
    "category": "adult"
  },
  {
    "de": "Wichsen",
    "en": "Wanking",
    "category": "adult"
  },
  {
    "de": "Masturbation",
    "en": "Masturbation",
    "category": "adult"
  },
  {
    "de": "Blasen",
    "en": "Giving head",
    "category": "adult"
  },
  {
    "de": "Lecken",
    "en": "Licking",
    "category": "adult"
  },
  {
    "de": "Abspritzen",
    "en": "Cumming",
    "category": "adult"
  },
  {
    "de": "Oralsex",
    "en": "Oral sex",
    "category": "adult"
  },
  {
    "de": "Analsex",
    "en": "Anal sex",
    "category": "adult"
  },
  {
    "de": "Blowjob",
    "en": "Blowjob",
    "category": "adult"
  },
  {
    "de": "Handjob",
    "en": "Handjob",
    "category": "adult"
  },
  {
    "de": "Fingern",
    "en": "Fingering",
    "category": "adult"
  },
  {
    "de": "Quickie",
    "en": "Quickie",
    "category": "adult"
  },
  {
    "de": "Dreier",
    "en": "Threesome",
    "category": "adult"
  },
  {
    "de": "Gruppensex",
    "en": "Group sex",
    "category": "adult"
  },
  {
    "de": "Gangbang",
    "en": "Gangbang",
    "category": "adult"
  },
  {
    "de": "One-Night-Stand",
    "en": "One-night stand",
    "category": "adult"
  },
  {
    "de": "Sex im Auto",
    "en": "Sex in a car",
    "category": "adult"
  },
  {
    "de": "Sex unter der Dusche",
    "en": "Shower sex",
    "category": "adult"
  },
  {
    "de": "Pornofilm",
    "en": "Porn film",
    "category": "adult"
  },
  {
    "de": "Pornostar",
    "en": "Porn star",
    "category": "adult"
  },
  {
    "de": "OnlyFans",
    "en": "OnlyFans",
    "category": "adult"
  },
  {
    "de": "Bordell",
    "en": "Brothel",
    "category": "adult"
  },
  {
    "de": "Puff",
    "en": "Whorehouse",
    "category": "adult"
  },
  {
    "de": "Rotlichtviertel",
    "en": "Red-light district",
    "category": "adult"
  },
  {
    "de": "Freier",
    "en": "John",
    "category": "adult"
  },
  {
    "de": "Prostituierte",
    "en": "Sex worker",
    "category": "adult"
  },
  {
    "de": "Bondage",
    "en": "Bondage",
    "category": "adult"
  },
  {
    "de": "Fesselspiel",
    "en": "Restraint play",
    "category": "adult"
  },
  {
    "de": "Shibari",
    "en": "Shibari",
    "category": "adult"
  },
  {
    "de": "Dominatrix",
    "en": "Dominatrix",
    "category": "adult"
  },
  {
    "de": "Domina",
    "en": "Domme",
    "category": "adult"
  },
  {
    "de": "Spanking",
    "en": "Spanking",
    "category": "adult"
  },
  {
    "de": "Lederpeitsche",
    "en": "Leather whip",
    "category": "adult"
  },
  {
    "de": "Knebel",
    "en": "Gag",
    "category": "adult"
  },
  {
    "de": "Nippelklemme",
    "en": "Nipple clamp",
    "category": "adult"
  },
  {
    "de": "Buttplug",
    "en": "Butt plug",
    "category": "adult"
  },
  {
    "de": "Analperlen",
    "en": "Anal beads",
    "category": "adult"
  },
  {
    "de": "Penisring",
    "en": "Cock ring",
    "category": "adult"
  },
  {
    "de": "Strap-on",
    "en": "Strap-on",
    "category": "adult"
  },
  {
    "de": "Latexmaske",
    "en": "Latex mask",
    "category": "adult"
  },
  {
    "de": "Hure",
    "en": "Whore",
    "category": "adult"
  },
  {
    "de": "Hurensohn",
    "en": "Son of a bitch",
    "category": "adult"
  },
  {
    "de": "Wichser",
    "en": "Wanker",
    "category": "adult"
  },
  {
    "de": "Arschgeige",
    "en": "Asshat",
    "category": "adult"
  },
  {
    "de": "Arschkriecher",
    "en": "Ass-kisser",
    "category": "adult"
  },
  {
    "de": "Arschgesicht",
    "en": "Assface",
    "category": "adult"
  },
  {
    "de": "Scheisse",
    "en": "Shit",
    "category": "adult"
  },
  {
    "de": "Scheisskerl",
    "en": "Shithead",
    "category": "adult"
  },
  {
    "de": "Drecksack",
    "en": "Dirtbag",
    "category": "adult"
  },
  {
    "de": "Miststueck",
    "en": "Bitch",
    "category": "adult"
  },
  {
    "de": "Schlampe",
    "en": "Slut",
    "category": "adult"
  },
  {
    "de": "Bitch",
    "en": "Bitch",
    "category": "adult"
  },
  {
    "de": "Fuck",
    "en": "Fuck",
    "category": "adult"
  },
  {
    "de": "Fick dich",
    "en": "Fuck you",
    "category": "adult"
  },
  {
    "de": "Leck mich",
    "en": "Kiss my ass",
    "category": "adult"
  },
  {
    "de": "Verpiss dich",
    "en": "Piss off",
    "category": "adult"
  },
  {
    "de": "Bullshit",
    "en": "Bullshit",
    "category": "adult"
  },
  {
    "de": "Kotzbrocken",
    "en": "Jerk",
    "category": "adult"
  },
  {
    "de": "Dummficker",
    "en": "Dumb fuck",
    "category": "adult"
  },
  {
    "de": "Sackgesicht",
    "en": "Dickhead",
    "category": "adult"
  },
  {
    "de": "Alkohol",
    "en": "Alcohol",
    "category": "adult"
  },
  {
    "de": "Vodka",
    "en": "Vodka",
    "category": "adult"
  },
  {
    "de": "Schnaps",
    "en": "Schnapps",
    "category": "adult"
  },
  {
    "de": "Schnapsglas",
    "en": "Shot glass",
    "category": "adult"
  },
  {
    "de": "Rum",
    "en": "Rum",
    "category": "adult"
  },
  {
    "de": "Gin",
    "en": "Gin",
    "category": "adult"
  },
  {
    "de": "Whisky",
    "en": "Whisky",
    "category": "adult"
  },
  {
    "de": "Absinth",
    "en": "Absinthe",
    "category": "adult"
  },
  {
    "de": "Likör",
    "en": "Liqueur",
    "category": "adult"
  },
  {
    "de": "Korn",
    "en": "Grain spirit",
    "category": "adult"
  },
  {
    "de": "Jaegermeister",
    "en": "Jägermeister",
    "category": "adult"
  },
  {
    "de": "Bierbong",
    "en": "Beer bong",
    "category": "adult"
  },
  {
    "de": "Bierpong",
    "en": "Beer pong",
    "category": "adult"
  },
  {
    "de": "Flunkyball",
    "en": "Beer-ball game",
    "category": "adult"
  },
  {
    "de": "Trinkspiel",
    "en": "Drinking game",
    "category": "adult"
  },
  {
    "de": "Saufgelage",
    "en": "Drinking binge",
    "category": "adult"
  },
  {
    "de": "Vollrausch",
    "en": "Blind drunk",
    "category": "adult"
  },
  {
    "de": "Filmriss",
    "en": "Blackout",
    "category": "adult"
  },
  {
    "de": "Promille",
    "en": "Blood alcohol level",
    "category": "adult"
  },
  {
    "de": "Alkoholtest",
    "en": "Breathalyser",
    "category": "adult"
  },
  {
    "de": "Kiffen",
    "en": "Smoking weed",
    "category": "adult"
  },
  {
    "de": "Cannabis",
    "en": "Cannabis",
    "category": "adult"
  },
  {
    "de": "Marihuana",
    "en": "Marijuana",
    "category": "adult"
  },
  {
    "de": "Gras",
    "en": "Weed",
    "category": "adult"
  },
  {
    "de": "Haschisch",
    "en": "Hashish",
    "category": "adult"
  },
  {
    "de": "Joint",
    "en": "Joint",
    "category": "adult"
  },
  {
    "de": "Bong",
    "en": "Bong",
    "category": "adult"
  },
  {
    "de": "Tuete rauchen",
    "en": "Smoking a joint",
    "category": "adult"
  },
  {
    "de": "Grinder",
    "en": "Grinder",
    "category": "adult"
  },
  {
    "de": "Drehpapier",
    "en": "Rolling paper",
    "category": "adult"
  },
  {
    "de": "Spacecake",
    "en": "Space cake",
    "category": "adult"
  },
  {
    "de": "Haschkeks",
    "en": "Hash cookie",
    "category": "adult"
  },
  {
    "de": "Fressflash",
    "en": "The munchies",
    "category": "adult"
  },
  {
    "de": "Coffeeshop",
    "en": "Cannabis cafe",
    "category": "adult"
  },
  {
    "de": "Kiffer",
    "en": "Stoner",
    "category": "adult"
  }
] as const;

export function drawingWordPool(language: SupportedLanguage, category: ZeichnenUndErratenWordCategory): string[] {
  return drawingWords.filter((entry) => (category === "all" || entry.category === category) &&
    (language === "de" || language === "en" || translatedDrawingWord(entry.en, language) !== undefined))
    .map((entry) => translatedDrawingWord(entry.en, language) ?? (language === "de" || language === "en" ? entry[language] : entry.en));
}
