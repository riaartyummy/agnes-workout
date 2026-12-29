(function initStickerFloat() {
  function mount() {
    if (document.getElementById('kenSticker') || !document.body) return;

    var style = document.createElement('style');
    style.textContent =
      '#kenSticker{position:fixed;bottom:16px;right:16px;width:190px;z-index:99999;cursor:grab;touch-action:none;user-select:none;filter:drop-shadow(0 5px 10px rgba(0,0,0,0.25));animation:stickerBounce 1.8s ease-in-out infinite}' +
      '@keyframes stickerBounce{0%,100%{transform:translateY(0) rotate(-1.5deg)}50%{transform:translateY(-8px) rotate(1.5deg)}}';
    document.head.appendChild(style);

    var img = document.createElement('img');
    img.id = 'kenSticker';
    img.src = 'ken-bear.png?v=1';
    document.body.appendChild(img);

    var isDrag = false, sx, sy, il, it;
    function start(e) {
      isDrag = true;
      var p = e.touches ? e.touches[0] : e;
      var r = img.getBoundingClientRect();
      sx = p.clientX; sy = p.clientY; il = r.left; it = r.top;
      img.style.right = 'auto'; img.style.bottom = 'auto';
      img.style.left = il + 'px'; img.style.top = it + 'px';
    }
    function move(e) {
      if (!isDrag) return;
      if (e.cancelable) e.preventDefault();
      var p = e.touches ? e.touches[0] : e;
      img.style.left = Math.max(0, Math.min(il + p.clientX - sx, window.innerWidth - img.offsetWidth)) + 'px';
      img.style.top = Math.max(0, Math.min(it + p.clientY - sy, window.innerHeight - img.offsetHeight)) + 'px';
    }
    function end() { isDrag = false; }

    img.addEventListener('touchstart', start, { passive: false });
    window.addEventListener('touchmove', move, { passive: false });
    window.addEventListener('touchend', end);
    img.addEventListener('mousedown', start);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', end);
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', mount) : mount();
})();
