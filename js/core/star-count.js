/* The star total shown at the top of a page. */
import { stars } from "./progress.js";

const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z"/></svg>';

export function paintStarCount(){
  document.querySelectorAll(".starcount").forEach(n => {
    n.innerHTML = STAR + "<span>" + stars() + "</span>";
  });
}
