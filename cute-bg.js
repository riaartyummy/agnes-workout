(function initSandwichedCalendarBg() {
  // ★ 在這裡設定你要放在夾層的「兩張圖片」檔名
  var BG_IMG_1 = 'cat1.png'; // 左上大型背景圖
  var BG_IMG_2 = 'cat2.png'; // 右下大型背景圖

  function mountSandwichedBg() {
    if (document.getElementById('subtleCalBgLayer') || !document.body) return;

    var style = document.createElement('style');
    style.textContent =
      /* 1. 確保 body 作為基準層，讓 z-index: 0 的夾層能浮在 body 背景色之上 */
      'body{position:relative;z-index:0}' +

      /* 2. 把網頁裡的所有文字與月曆容器抬高到 z-index: 2，壓在貓咪圖案上方 */
      'body > *:not(#subtleCalBgLayer){position:relative;z-index:2}' +

      /* 3. 微透貓咪夾層設為 z-index: 1（放大至 300px，透明度調深至 0.35） */
      '.subtle-cal-bg{position:fixed;inset:0;pointer-events:none;z-index:1;overflow:hidden}' +
      '.subtle-bg-pet{position:absolute;width:300px;height:300px;max-width:58vw;max-height:58vw;object-fit:contain;opacity:0.35;mix-blend-mode:multiply;user-select:none}' +
      '.subtle-bg-pet.pos-1{top:3%;left:2%;animation:subtleFloat1 4.8s ease-in-out infinite}' +
      '.subtle-bg-pet.pos-2{bottom:3%;right:2%;animation:subtleFloat2 5.4s ease-in-out infinite}' +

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
    document.body.insertBefore(layer, document.body.firstChild);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountSandwichedBg);
  } else {
    mountSandwichedBg();
  }
})();

