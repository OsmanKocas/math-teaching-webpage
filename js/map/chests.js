/* Treasure chests: one after every third island. Each holds something to wear
   or eat that the shop doesn't sell, a joke and a fun fact. */
export const EVERY = 3;
export const PRIZES = ["pirate", "hearts", "icecream", "headphones", "starry", "propeller"];

export const chestAfter = n => n % EVERY === 0 ? n / EVERY : 0;      // 0 means no chest

/* One per chest, in order: [joke, answer, fact]. Jokes don't translate, so
   each language has its own. */
export const SURPRISES = {
  en: [
    ["Why was 6 afraid of 7?", "Because 7, 8, 9!", "An octopus has three hearts."],
    ["What has hands but can't clap?", "A clock!", "Butterflies taste with their feet."],
    ["What do you call a sleeping dinosaur?", "A dino-snore!", "Some dinosaurs were smaller than a chicken."],
    ["What gets wetter the more it dries?", "A towel!", "On Venus, a day is longer than a year."],
    ["What has lots of keys but can't open a door?", "A piano!", "A giraffe has seven neck bones, the same as you."],
    ["Why did the maths book look sad?", "It had too many problems!", "Bees build their honeycomb out of six-sided shapes."]
  ],
  tr: [
    ["6 neden 7'den korkarmış?", "Çünkü 7, 8'i yedi!", "Ahtapotun üç kalbi vardır."],
    ["Akrebi var ama sokmaz. Nedir?", "Saat!", "Kelebekler tadı ayaklarıyla alır."],
    ["Horlayan dinozora ne denir?", "Horlozor!", "Bazı dinozorlar tavuktan bile küçüktü."],
    ["Kuruttukça ıslanan şey nedir?", "Havlu!", "Venüs'te bir gün, bir yıldan uzundur."],
    ["Dişleri var ama ısıramaz. Nedir?", "Tarak!", "Zürafanın boynunda yedi kemik vardır, tıpkı seninki gibi."],
    ["Matematik kitabı neden üzgünmüş?", "Çünkü çok problemi varmış!", "Arılar peteklerini altı kenarlı şekillerden yapar."]
  ]
};
