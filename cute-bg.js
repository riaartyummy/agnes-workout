(function initSubtleCalendarBg() {
  // ★ 在這裡設定你要放在背景的「兩張圖片」檔名
  var BG_IMG_1 = 'cat1.png'; // 左上背景圖
  var BG_IMG_2 = 'cat2.png'; // 右下背景圖

  function mountSubtleBg() {
    if (document.getElementById('subtleCalBgLayer') || !document.body) return;

    var style = document.createElement('style');
    style.textContent =
      /* 固定在底層、完全不攔截手指點擊（pointer-events: none） */
      '.subtle-cal-bg{position:fixed;inset:0;pointer-events:none;z-index:1;overflow:hidden}' +
      '.subtle-bg-pet{position:absolute;width:190px;height:190px;object-fit:contain;opacity:0.22;mix-blend-mode:multiply;user-select:none}' +
      '.subtle-bg-pet.pos-1{top:6%;left:4%;animation:subtleFloat1 4.5s ease-in-out infinite}' +
      '.subtle-bg-pet.pos-2{bottom:6%;right:4%;animation:subtleFloat2 5.2s ease-in-out infinite}' +

      '@keyframes subtleFloat1{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-8px) rotate(1deg)}}' +
      '@keyframes subtleFloat2{0%,100%{transform:translateY(0) rotate(2deg)}50%{transform:translateY(-8px) rotate(-1deg)}}';
    document.head.appendChild(style);

    var layer = document.createElement('div');
    layer.id = 'subtleCalBgLayer';
    layer.className = 'subtle-cal-bg';

    var img1 = document.createElement('img');
    img1.className = 'subtle-bg-pet pos-1';
    img1.src = BG_IMG_1 + '?v=1';

    var img2 = document.createElement('img');
    img2.className = 'subtle-bg-pet pos-2';
    img2.src = BG_IMG_2 + '?v=1';

    layer.appendChild(img1);
    layer.appendChild(img2);
    document.body.appendChild(layer);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountSubtleBg);
  } else {
    mountSubtleBg();
  }
})();
