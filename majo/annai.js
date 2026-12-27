// 案内役（薬棚の番・匙）。steps は [{t:せりふ, h:読む節のid, l:節へのリンクの文字, f:表情}]。表情の組が届いたら f に do・ai・raku・haji を書く（なければ ki）。
window.ANNAI = function (el, steps, next) {
  const B = el.dataset.kao;
  el.className = 'annai';
  el.innerHTML = '<img width="482" height="723" alt="薬棚の番・匙。大きな黒い帽子をかぶった、銀色の髪の魔女"><div><b>薬棚の番・<ruby>匙<rt>さじ</rt></ruby></b><div aria-live="polite"><p></p><a class="go"></a></div><div class="n"><button type="button">← 前へ</button><span></span><button type="button" class="nx"></button></div></div>';
  const im = el.querySelector('img'), p = el.querySelector('p'), a = el.querySelector('.go'), c = el.querySelector('.n span'), [b0, b1] = el.querySelectorAll('button');
  let i = 0;
  const show = () => {
    const s = steps[i], end = i === steps.length - 1;
    im.src = B + 'saji-' + (s.f || 'ki') + '.webp'; p.textContent = s.t;
    a.hidden = !s.h; if (s.h) { a.href = '#' + s.h; a.textContent = '↓ ' + s.l; }
    c.textContent = (i + 1) + ' / ' + steps.length; b0.disabled = !i;
    b1.textContent = end ? (next ? next[0] + ' →' : 'はじめから') : '次へ →';
  };
  b0.onclick = () => { if (i) { i--; show(); } };
  b1.onclick = () => { if (i < steps.length - 1) { i++; show(); } else if (next) location.href = next[1]; else { i = 0; show(); } };
  show();
};
