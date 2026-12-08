(() => {
  const KEY = 'frank-bgm', VOL = 0.22;
  let audio = null, hush = false, on = localStorage.getItem(KEY) !== 'off';
  const css = document.createElement('style');
  css.textContent = '#bgm{position:fixed;z-index:50;top:12px;right:12px;width:36px;height:36px;padding:0;border:2px solid #ece6d6;background:#0b0a0dcc;color:#6d6f78;font:18px Galmuri,monospace;cursor:pointer}#bgm.on{color:#f1d54a;border-color:#f1d54a}';
  document.head.appendChild(css);
  const btn = document.createElement('button');
  btn.id = 'bgm'; btn.type = 'button'; btn.textContent = '♪';
  const paint = () => { btn.classList.toggle('on', on); btn.setAttribute('aria-label', on ? '음악 끄기' : '음악 켜기'); btn.title = btn.getAttribute('aria-label'); };
  const play = () => {
    if (!audio) { audio = new Audio('bgm.m4a'); audio.loop = true; audio.volume = VOL; }
    audio.play().catch(() => {});
  };
  const start = () => { if (on && !hush && (!audio || audio.paused)) play(); };
  window.bgmHush = h => { hush = h; if (!audio) return; h ? audio.pause() : start(); };
  btn.addEventListener('pointerdown', e => e.stopPropagation());
  btn.addEventListener('click', e => {
    e.stopPropagation(); e.preventDefault();
    on = !on; localStorage.setItem(KEY, on ? 'on' : 'off'); paint();
    on && !hush ? play() : audio && audio.pause();
    btn.blur();
  });
  addEventListener('pointerdown', start);
  addEventListener('keydown', start);
  document.addEventListener('visibilitychange', () => { if (!audio) return; document.hidden ? audio.pause() : start(); });
  paint();
  document.body.appendChild(btn);
})();
