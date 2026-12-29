(function initCatCollectionSticker() {
  // ★ 在這裡填入你上傳的貓咪檔名（有幾隻就寫幾個，可隨時增減）
  var CAT_IMAGES = [
    'cat1.png',
    'cat2.png',
    'cat3.png',
    'cat4.png',
    'cat5.png'
  ];

  function mountCat() {
    if (document.getElementById('catSticker') || !document.body) return;

    var style = document.createElement('style');
    style.textContent =
      '#catSticker{position:fixed;bottom:16px;right:16px;width:165px;z-index:99999;cursor:grab;touch-action:none;user-select:none;mix-blend-mode:multiply;animation:catBreath 2.4s ease-in-out infinite;transition:transform 0.15s}' +
      '#catSticker:active{cursor:grabbing;transform:scale(1.06)}' +
      '@keyframes catBreath{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-6px) scale(1.03)}}';
    document.head.appendChild(style);

    // 隨機挑一隻貓咪出場
    var currentIdx = Math.floor(Math.random() * CAT_IMAGES.length);
    var img = document.createElement('img');
    img.id = 'catSticker';
    img.src = CAT_IMAGES[currentIdx] + '?v=1';
    img.title = '點一下換一隻貓咪！';
    document.body.appendChild(img);

    // 支援手指拖曳 ＋ 輕點切換下一隻貓咪
    var isDrag = false, moved = false, sx, sy, il, it;
    function start(e) {
      isDrag = true; moved = false;
      var p = e.touches ? e.touches[0] : e;
      var r = img.getBoundingClientRect();
      sx = p.clientX; sy = p.clientY; il = r.left; it = r.top;
      img.style.right = 'auto'; img.style.bottom = 'auto';
      img.style.left = il + 'px'; img.style.top = it + 'px';
    }
    function move(e) {
      if (!isDrag) return;
      var p = e.touches ? e.touches[0] : e;
      if (Math.abs(p.clientX - sx) > 5 || Math.abs(p.clientY - sy) > 5) moved = true;
      if (e.cancelable) e.preventDefault();
      img.style.left = Math.max(0, Math.min(il + p.clientX - sx, window.innerWidth - img.offsetWidth)) + 'px';
      img.style.top = Math.max(0, Math.min(it + p.clientY - sy, window.innerHeight - img.offsetHeight)) + 'px';
    }
    function end() {
      // 如果是輕點（沒有拖曳），就切換成下一隻貓咪！
      if (isDrag && !moved) {
        currentIdx = (currentIdx + 1) % CAT_IMAGES.length;
        img.src = CAT_IMAGES[currentIdx] + '?v=1';
      }
      isDrag = false;
    }

    img.addEventListener('touchstart', start, { passive: false });
    window.addEventListener('touchmove', move, { passive: false });
    window.addEventListener('touchend', end);
    img.addEventListener('mousedown', start);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', end);
  }

  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', mountCat) : mountCat();
})();

