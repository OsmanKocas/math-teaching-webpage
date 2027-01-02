/* Everything in the shop. To add something, add a row here and its name to
   js/shop/strings.js.

   slot   hat, face or color are worn; snack joins the food Grumbo's games use.
   art    hats sit on the head at 60,28 on the monsters' 120x120 grid. Faces
          have one drawing per monster. Snacks are drawn on a 64x64 grid.
   chest  true means it is found on the island map (js/map/chests.js), not sold.
   box    the part of the drawing the shop shows, when the usual one cuts it. */
const S = 'stroke="#160C24" stroke-linejoin="round" stroke-linecap="round" stroke-width=';

export const ITEMS = {
  party:  { slot:"hat", price:10, art:'<path d="M60 3L43 30q17 6 34 0z" fill="#4CC9F0" ' + S + '"4.5"/><circle cx="56" cy="20" r="2.8" fill="#FFF4E0"/><circle cx="65" cy="24" r="2.8" fill="#FFF4E0"/><circle cx="60" cy="5" r="4.5" fill="#FFD84D" ' + S + '"3.5"/>' },
  bow:    { slot:"hat", price:15, art:'<path d="M60 22L42 12v20zM60 22l18-10v20z" fill="#FFD84D" ' + S + '"4.5"/><circle cx="60" cy="22" r="5.5" fill="#FF9F1C" ' + S + '"4"/>' },
  flower: { slot:"hat", price:15, art:'<g fill="#FFF4E0" ' + S + '"3.5"><circle cx="60" cy="11" r="6"/><circle cx="69" cy="18" r="6"/><circle cx="66" cy="28" r="6"/><circle cx="54" cy="28" r="6"/><circle cx="51" cy="18" r="6"/></g><circle cx="60" cy="20" r="6" fill="#FF9F1C" ' + S + '"3.5"/>' },
  cap:    { slot:"hat", price:25, art:'<path d="M40 30c0-15 9-22 20-22s20 7 20 22z" fill="#FF7A6B" ' + S + '"4.5"/><path d="M74 25h20q6 0 5 6H40" fill="#FF9F1C" ' + S + '"4.5"/><circle cx="60" cy="8" r="3" fill="#160C24"/>' },
  wizard: { slot:"hat", price:40, art:'<path d="M64 2L46 27h30z" fill="#7B5CFF" ' + S + '"4.5"/><path d="M34 30q26-9 52 0-26 8-52 0z" fill="#7B5CFF" ' + S + '"4.5"/><path d="M61 13l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z" fill="#FFD84D"/>' },
  crown:  { slot:"hat", price:60, art:'<path d="M41 31L38 9l12 10L60 5l10 14L82 9l-3 22q-19 5-38 0z" fill="#FFD84D" ' + S + '"4.5"/><circle cx="60" cy="24" r="3.5" fill="#FF5CA8"/><circle cx="48" cy="25" r="2.6" fill="#4CC9F0"/><circle cx="72" cy="25" r="2.6" fill="#4CC9F0"/>' },

  glasses: { slot:"face", price:15, art:{
    grumbo:'<g fill="none" stroke="#FFD84D" stroke-width="4"><circle cx="47" cy="58" r="15"/><circle cx="75" cy="58" r="15"/><path d="M26 54l6 2M90 56l6-2"/></g>',
    zizzo:'<g fill="none" stroke="#FFD84D" stroke-width="4"><circle cx="60" cy="54" r="22"/><path d="M82 58q8 14 4 30"/></g>' } },
  shades: { slot:"face", price:30, art:{
    grumbo:'<path d="M30 48h62v8q0 14-14 14-12 0-15-12h-4q-3 12-15 12-14 0-14-14z" fill="#160C24"/><path d="M37 54l8 9M69 54l8 9" stroke="#FFF4E0" stroke-width="3" stroke-linecap="round"/>',
    zizzo:'<path d="M34 42h52v10q0 20-26 20T34 52z" fill="#160C24"/><path d="M43 49l10 13" stroke="#FFF4E0" stroke-width="3" stroke-linecap="round"/>' } },

  lime:   { slot:"color", price:20, fill:"#A8E04A" },
  orange: { slot:"color", price:20, fill:"#FFA94D" },
  purple: { slot:"color", price:20, fill:"#B892FF" },
  gold:   { slot:"color", price:50, fill:"#FFD84D" },

  banana: { slot:"snack", price:15, art:'<path d="M14 18c2 22 16 34 36 32 4 0 5-5 1-7C38 40 28 32 24 16c-1-5-10-4-10 2z" fill="#FFD84D" ' + S + '"4"/>' },
  donut:  { slot:"snack", price:20, art:'<circle cx="32" cy="32" r="22" fill="#FF5CA8" ' + S + '"4"/><circle cx="32" cy="32" r="7" fill="#2E1A47" ' + S + '"4"/><path d="M20 22l4 3M42 19l-2 5M47 36l-5-1M22 44l4-4M38 47l-1-5" stroke="#FFF4E0" stroke-width="3.5" stroke-linecap="round"/>' },
  melon:  { slot:"snack", price:20, art:'<path d="M8 24h48c0 16-10 28-24 28S8 40 8 24z" fill="#FF7A6B" ' + S + '"4"/><path d="M8 24h48" stroke="#7BE0AD" stroke-width="5" stroke-linecap="round"/><path d="M22 33v4M32 36v5M42 33v4" ' + S + '"3.5"/>' },

  pirate: { slot:"hat", chest:true, art:'<path d="M28 31Q36 2 60 3t32 28Q60 17 28 31z" fill="#4A3A6B" ' + S + '"4.5"/><path d="M33 26Q60 13 87 26" fill="none" stroke="#FFF4E0" stroke-width="2.5"/><circle cx="60" cy="11" r="4.6" fill="#FFF4E0"/><path d="M57.5 15h5v2.6h-5z" fill="#FFF4E0"/><circle cx="58.2" cy="11" r="1.2" fill="#160C24"/><circle cx="61.8" cy="11" r="1.2" fill="#160C24"/>' },
  headphones: { slot:"hat", chest:true, box:"8 2 104 72", art:'<path d="M22 50C20 6 100 6 98 50" fill="none" stroke="#160C24" stroke-width="12" stroke-linecap="round"/><path d="M22 50C20 6 100 6 98 50" fill="none" stroke="#FF7A6B" stroke-width="5" stroke-linecap="round"/><rect x="13" y="44" width="16" height="26" rx="8" fill="#FFD84D" ' + S + '"4"/><rect x="91" y="44" width="16" height="26" rx="8" fill="#FFD84D" ' + S + '"4"/>' },
  propeller: { slot:"hat", chest:true, art:'<path d="M39 30c0-13 9-19 21-19s21 6 21 19q-21 6-42 0z" fill="#4CC9F0" ' + S + '"4.5"/><path d="M51 32q-1-15 9-21 10 6 9 21z" fill="#FFD84D" ' + S + '"3"/><path d="M60 11V4" ' + S + '"4"/><path d="M60 4Q48-4 40 3q9 6 20 1 11 5 20-1-8-7-20 1z" fill="#FF5CA8" ' + S + '"3.5"/>' },
  hearts: { slot:"face", chest:true, art:{
    grumbo:'<g fill="#FF3D6E" fill-opacity=".72" ' + S + '"4"><path d="M47 74C31 63 30 56 32 51q5-9 15-1 10-8 15 1 2 5-15 23z"/><path d="M75 74C59 63 58 56 60 51q5-9 15-1 10-8 15 1 2 5-15 23z"/></g>',
    zizzo:'<path d="M60 80C36 64 33 54 36 45q8-14 24-2 16-12 24 2 3 9-24 35z" fill="#FF3D6E" fill-opacity=".6" ' + S + '"4.5"/>' } },
  starry: { slot:"face", chest:true, box:"22 32 78 52", art:{
    grumbo:'<g fill="none" stroke="#FFD84D" stroke-width="4.5" stroke-linejoin="round"><path d="M47 39l5.6 11.6 12.6 1.8-9.1 9 2.1 12.6L47 68l-11.2 6 2.1-12.6-9.1-9 12.6-1.8z"/><path d="M75 39l5.6 11.6 12.6 1.8-9.1 9 2.1 12.6L75 68l-11.2 6 2.1-12.6-9.1-9 12.6-1.8z"/></g>',
    zizzo:'<path d="M60 24l9 18.5 20 3-14.500 14.300 3.400 20.200L60 70.500 42.100 80l3.400-20.200L31 45.500l20-3z" fill="none" stroke="#FFD84D" stroke-width="5" stroke-linejoin="round"/>' } },
  icecream: { slot:"snack", chest:true, art:'<path d="M20 32l12 27 12-27z" fill="#FFB65C" ' + S + '"4"/><path d="M25 42l12-9M29 51l12-13" stroke="#160C24" stroke-width="2"/><path d="M14 32c-3-16 8-26 18-26s21 10 18 26q-6 5-9 0-5 5-9 0-5 5-9 0-4 5-9 0z" fill="#FFF4E0" ' + S + '"4"/><circle cx="32" cy="8" r="5" fill="#FF3D6E" ' + S + '"3.5"/>' }
};
