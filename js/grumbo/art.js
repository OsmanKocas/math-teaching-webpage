/* Grumbo, his snacks and the stars, all as inline SVG. */

/* ---------------- Monster ---------------- */
export function monsterSVG(mood){
  var mouth = mood === "yay" ? "M40 78q20 22 40 0"
            : mood === "hmm" ? "M46 88q14 -11 28 0"
            : "M46 82q14 12 28 0";
  var r = mood === "yay" ? 6.5 : mood === "hmm" ? 4 : 5.5;
  return ''
   + '<ellipse cx="60" cy="113" rx="33" ry="5.5" fill="rgba(0,0,0,.28)"/>'
   + '<path d="M24 62c0-22 16-38 36-38s36 16 36 38v18c0 12-16 20-36 20s-36-8-36-20z" '
   +   'fill="#FF5CA8" stroke="#160C24" stroke-width="5" stroke-linejoin="round"/>'
   + '<path d="M34 28l6 16M86 28l-6 16" stroke="#160C24" stroke-width="5" stroke-linecap="round"/>'
   + '<circle cx="34" cy="25" r="6.5" fill="#C6F135" stroke="#160C24" stroke-width="4"/>'
   + '<circle cx="86" cy="25" r="6.5" fill="#C6F135" stroke="#160C24" stroke-width="4"/>'
   + '<circle cx="47" cy="58" r="12.5" fill="#FFF4E0" stroke="#160C24" stroke-width="4"/>'
   + '<circle cx="75" cy="58" r="12.5" fill="#FFF4E0" stroke="#160C24" stroke-width="4"/>'
   + '<circle cx="47" cy="60" r="'+r+'" fill="#160C24"/>'
   + '<circle cx="75" cy="60" r="'+r+'" fill="#160C24"/>'
   + '<path d="'+mouth+'" fill="none" stroke="#160C24" stroke-width="5" stroke-linecap="round"/>';
}

/* ---------------- Snacks ---------------- */
export const SNACKS = [
  '<path d="M28 22c0-5 4-9 9-9 3 0 5 1.6 6 3.4 1-1.8 3-3.4 6-3.4 5 0 9 4 9 9 0 12-8 26-15 26S28 34 28 22z" fill="#FF5CA8" stroke="#160C24" stroke-width="4"/><path d="M43 15V7" stroke="#160C24" stroke-width="4" stroke-linecap="round"/>',
  '<path d="M32 6l7 17 18 1-14 12 5 18-16-10-16 10 5-18L7 24l18-1z" fill="#FFD84D" stroke="#160C24" stroke-width="4" stroke-linejoin="round"/>',
  '<circle cx="32" cy="38" r="19" fill="#4CC9F0" stroke="#160C24" stroke-width="4"/><path d="M32 19c0-6 5-10 10-11-1 6-4 10-10 11z" fill="#C6F135" stroke="#160C24" stroke-width="3.5"/>',
  '<circle cx="32" cy="34" r="20" fill="#FF9F1C" stroke="#160C24" stroke-width="4"/><circle cx="26" cy="28" r="3.4" fill="#160C24"/><circle cx="38" cy="32" r="3.4" fill="#160C24"/><circle cx="29" cy="42" r="3.4" fill="#160C24"/>'
];

export const STAR_PATH = 'M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z';
