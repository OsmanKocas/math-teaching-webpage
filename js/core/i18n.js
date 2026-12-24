/* Language comes from ?lang= in the URL, otherwise from the device. */
export const LANGS = ["en", "tr"];

export function detectLang(){
  const q = new URLSearchParams(location.search).get("lang");
  if (LANGS.includes(q)) return q;
  return /^tr/i.test(navigator.language || "") ? "tr" : "en";
}

/* Link to a page, keeping the language. */
export function withLang(page, lang){ return page + "?lang=" + lang; }

/* fill("Give me {n}!", { n:"two" }) */
export function fill(tpl, vals){
  return tpl.replace(/\{(\w+)\}/g, (_, k) => vals[k]);
}

/* The small EN/TR button on each game screen. */
export function wireLangButton(button, tag, page, lang){
  const other = lang === "tr" ? "en" : "tr";
  tag.textContent = other.toUpperCase();
  button.addEventListener("click", () => { location.href = withLang(page, other); });
}
