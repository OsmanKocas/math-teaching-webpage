import { fill } from "../core/i18n.js";

/* A bar cut into d parts with n shaded. */
export function bar(n, d, cls){
  var segs = "";
  for (var i=0;i<d;i++){
    segs += '<div class="seg'+(i<n?" on":"")+'" style="animation-delay:'+(i*0.04)+'s"></div>';
  }
  return '<div class="bar '+(cls||"")+'">'+segs+'</div>';
}

/* ---------------- The pictures ----------------
   Each operation gets the visual model that actually
   makes it click:
     +  two groups pushed together
     −  a group with some crossed out
     ×  a rectangular array (rows of columns)
     ÷  a total shared onto equal plates
   Big numbers fall back to a compact summary so we
   never try to draw 96 dots on a phone.               */

function dots(n, cls){
  var s = "";
  for (var i=0;i<n;i++){
    s += '<i class="dot '+(cls||"")+'" style="animation-delay:'+(i*0.022)+'s"></i>';
  }
  return s;
}

function tooMany(n){ return n > 40; }

export function drawModel(inner, q, T){

  if (q.op === "+"){
    if (tooMany(q.a + q.b)){
      inner.innerHTML = summary(fill(T.mAdd, { a:q.a, b:q.b }));
      return;
    }
    inner.innerHTML =
      '<div class="group">'+dots(q.a)+'</div>' +
      '<div class="joiner">+</div>' +
      '<div class="group">'+dots(q.b)+'</div>';
  }

  else if (q.op === "−"){
    if (tooMany(q.a)){
      inner.innerHTML = summary(fill(T.mSub, { a:q.a, b:q.b }));
      return;
    }
    inner.innerHTML =
      '<div class="group">' + dots(q.a - q.b) + dots(q.b, "gone") + '</div>';
  }

  else if (q.op === "×"){
    if (tooMany(q.a * q.b)){
      inner.innerHTML = summary(fill(T.mMul, { a:q.a, b:q.b }));
      return;
    }
    var rows = "";
    for (var r=0;r<q.a;r++) rows += '<div class="arow">'+dots(q.b)+'</div>';
    inner.innerHTML = '<div class="array">'+rows+'</div>';
  }

  else {
    if (tooMany(q.a) || q.b > 8){
      inner.innerHTML = summary(fill(T.mDiv, { a:q.a, b:q.b }));
      return;
    }
    var plates = "";
    for (var p=0;p<q.b;p++) plates += '<div class="plate">'+dots(q.ans)+'</div>';
    inner.innerHTML = '<div class="plates">'+plates+'</div>';
  }
}

function summary(text){
  return '<div style="font-size:19px;font-weight:600;color:rgba(255,244,224,.6);'
       + 'text-align:center;padding:0 14px;line-height:1.4">' + text + '</div>';
}
