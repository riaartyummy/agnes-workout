(function initBottomTextBg() {
  // ★ 在這裡設定你要放在文字下方的「兩張圖片」檔名
  var BG_IMG_1 = 'cat1.png'; // 左側圖案
  var BG_IMG_2 = 'cat2.png'; // 右側圖案

  function mountBottomBg() {
    if (document.getElementById('bottomTextBgBox') || !document.body) return;

    var style = document.createElement('style');
    style.textContent =
      /* 放在文字區塊的最下方，隨頁面自然捲動、不遮擋上方任何文字 */
      '.bottom-text-bg{position:relative;width:100%;max-width:680px;margin:-40px auto 12px auto;padding:0 12px;display:flex;justify-content:space-between;align-items:flex-end;pointer-events:none;z-index:0;box-sizing:border-box}' +
      '.bottom-bg-pet{width:240px;height:240px;max-width:46vw;max-height:46vw;object-fit:contain;opacity:0.38;mix-blend-mode:multiply;user-select:none}' +
      '.bottom-bg-pet.left-pet{animation:gentleFloatL 4.8s ease-in-out infinite}' +
      '.bottom-bg-pet.right-pet{animation:gentleFloatR 5.4s ease-in-out infinite}' +

      '@keyframes gentleFloatL{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-6px) rotate(1deg)}}' +
      '@keyframes gentleFloatR{0%,100%{transform:translateY(0) rotate(2deg)}50%{transform:translateY(-6px) rotate(-1deg)}}';
    document.head.appendChild(style);

    var box = document.createElement('div');
    box.id = 'bottomTextBgBox';
    box.className = 'bottom-text-bg';

    var img1 = document.createElement('img');
    img1.className = 'bottom-bg-pet left-pet';
    img1.src = BG_IMG_1 + '?v=1';

    var img2 = document.createElement('img');
    img2.className = 'bottom-bg-pet right-pet';
    img2.src = BG_IMG_2 + '?v=1';

    box.appendChild(img1);
    box.appendChild(img2);

    // 優先插在主要內容容器（如 coverScreen）的最下方；若無則放在 body 最底端
    var container = document.getElementById('coverScreen') || document.body;
    container.appendChild(box);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountBottomBg);
  } else {
    mountBottomBg();
  }
})();

