(function initFiveCatsAtOnce() {
  // ★ 只放 cat1.png 到 cat5.png 五隻貓咪，並分散在畫面四周
  var CAT_LIST = [
    { src: 'cat1.png', top: '6%',    left: '4%'  }, // 左上角
    { src: 'cat2.png', top: '6%',    right: '4%' }, // 右上角
    { src: 'cat3.png', bottom: '16px', left: '4%'  }, // 左下角
    { src: 'cat4.png', bottom: '16px', right: '4%' }, // 右下角
    { src: 'cat5.png', bottom: '16px', left: '38%' }  // 正下方
  ];

  function mountFiveCats() {
    if (document.getElementById('allPetsLayer') || !document.body) return;

    var style = document.createElement('style');
    style.textContent =
      '.all-pets-layer{position:fixed;inset:0;pointer-events:none;z-index:99999;overflow:hidden}' +
      '.pet-sticker-item{position:absolute;width:125px;pointer-events:auto;cursor:grab;touch-action:none;user-select:none;mix-blend-mode:multiply;animation:petAllBreath 2.6s ease-in-out infinite;transition:transform 0.15s}' +
      '.pet-sticker-item:active{cursor:grabbing;transform:scale(1.12);z-index:100000}' +
      '@keyframes petAllBreath{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-6px) scale(1.03)}}';
    document.head.appendChild(style);

    var layer = document.createElement('div');
    layer.id = 'allPetsLayer';
    layer.className = 'all-pets-layer';
    document.body.appendChild(layer);

    CAT_LIST.forEach(function(item, index) {
      var img = document.createElement('img');
      img.className = 'pet-sticker-item';
      img.src = item.src + '?v=1';
      img.style.animationDelay = (index * 0.4) + 's';

      if (item.top) img.style.top = item.top;
      if (item.bottom) img.style.bottom = item.bottom;
      if (item.left) img.style.left = item.left;
      if (item.right) img.style.right = item.right;

      makeDraggable(img);
      layer.appendChild(img);
    });
  }

  function makeDraggable(el) {
    var isDrag = false, sx, sy, il, it;
    function start(e) {
      isDrag = true;
      var p = e.touches ? e.touches[0] : e;
      var r = el.getBoundingClientRect();
      sx = p.clientX; sy = p.clientY; il = r.left; it = r.top;
      el.style.right = 'auto'; el.style.bottom = 'auto';
      el.style.left = il + 'px'; el.style.top = it + 'px';
    }
    function move(e) {
      if (!isDrag) return;
      if (e.cancelable) e.preventDefault();
      var p = e.touches ? e.touches[0] : e;
      el.style.left = Math.max(0, Math.min(il + p.clientX - sx, window.innerWidth - el.offsetWidth)) + 'px';
      el.style.top = Math.max(0, Math.min(it + p.clientY - sy, window.innerHeight - el.offsetHeight)) + 'px';
    }
    function end() { isDrag = false; }

    el.addEventListener('touchstart', start, { passive: false });
    window.addEventListener('touchmove', move, { passive: false });
    window.addEventListener('touchend', end);
    el.addEventListener('mousedown', start);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', end);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountFiveCats);
  } else {
    mountFiveCats();
  }
})();
