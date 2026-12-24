export function $(id){ return document.getElementById(id); }

/* Show one .screen and hide the rest. */
export function show(id){
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("on", s.id === id));
}

/* Mark one button in a group as the chosen one. */
export function press(group, chosen){
  Array.from(group.children).forEach(x => x.setAttribute("aria-pressed", x === chosen));
}

/* Call once the labels are painted. */
export function reveal(){ document.documentElement.classList.remove("loading"); }
