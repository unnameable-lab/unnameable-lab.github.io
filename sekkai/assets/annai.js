// 案内役（真帆）。「次へ」でせりふと表情が変わり、go があれば地図も動く。
window.ANNAI = function (el, steps, next) {
  const BASE = el.dataset.kao, NAME = '石灰の水先案内人・真帆';
  for (const k of new Set(steps.map(s => s.f))) { const i = new Image(); i.src = BASE + 'maho-' + k + '.webp'; }
  el.className = 'annai';
  el.innerHTML = '<img width="482" height="723" alt=""><div class="b"><b>石灰の水先案内人・<ruby>真帆<rt>まほ</rt></ruby></b><p aria-live="polite"></p><div class="n"><button type="button" data-d="-1">← 前へ</button><span></span><button type="button" data-d="1">次へ →</button></div></div>';
  const im = el.querySelector('img'), p = el.querySelector('p'), c = el.querySelector('.n span'), [b0, b1] = el.querySelectorAll('button');
  let i = 0;
  function show(move) {
    const s = steps[i]; im.src = BASE + 'maho-' + s.f + '.webp'; im.alt = NAME; p.textContent = s.t;
    c.textContent = (i + 1) + ' / ' + steps.length; b0.disabled = i === 0;
    const end = i === steps.length - 1; b1.textContent = end ? (next ? next[0] + ' →' : 'はじめから') : '次へ →';
    if (move && s.go) s.go();
  }
  b0.onclick = () => { if (i) { i--; show(true); } };
  b1.onclick = () => { if (i < steps.length - 1) { i++; show(true); } else if (next) location.href = next[1]; else { i = 0; show(true); } };
  show(false);
};
