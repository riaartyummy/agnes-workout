(function initCozyFixedPetsDock() {
  var CAT_SOURCES = ['cat1.png', 'cat2.png', 'cat3.png', 'cat4.png', 'cat5.png', 'cat6.png'];

  function mountCozyDock() {
    if (document.getElementById('cozyPetsDock') || !document.body) return;

    var style = document.createElement('style');
    style.textContent =
      /* 預留網頁最下方空間，確保最後一行文字也能完全滑上來不被遮住 */
      'body{padding-bottom:92px !important}' +

      /* 底部固定療癒小舞台列（整齊排成一排，不亂飛、不擋字） */
      '.cozy-pets-dock{position:fixed;bottom:6px;left:50%;transform:translateX(-50%);display:flex;align-items:flex-end;justify-content:center;gap:6px;z-index:99999;pointer-events:none;max-width:96vw}' +
      '.cozy-pet-unit{width:68px;height:68px;object-fit:contain;pointer-events:auto;cursor:pointer;user-select:none;mix-blend-mode:multiply;transform-origin:bottom center;transition:transform 0.2s}' +

      /* 兩種溫柔療癒的定點小動作：呼吸起伏 ＋ 輕柔左右搖擺 */
      '.cozy-anim-breath{animation:cozyBreath 2.8s ease-in-out infinite}' +
      '.cozy-anim-sway{animation:cozySway 3.2s ease-in-out infinite}' +

      /* 輕點其中一隻時，會開心地 Q 彈跳一下 */
      '.cozy-pet-unit.happy-hop{animation:cozyHop 0.55s cubic-bezier(.34,1.56,.64,1) !important}' +

      '@keyframes cozyBreath{0%,100%{transform:scaleX(1) scaleY(1)}50%{transform:scaleX(1.04) scaleY(0.95)}}' +
      '@keyframes cozySway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}' +
      '@keyframes cozyHop{0%{transform:translateY(0) scale(1)}40%{transform:translateY(-14px) scaleX(0.94) scaleY(1.08)}75%{transform:translateY(0) scaleX(1.06) scaleY(0.94)}100%{transform:translateY(0) scale(1)}}';
    document.head.appendChild(style);

    var dock = document.createElement('div');
    dock.id = 'cozyPetsDock';
    dock.className = 'cozy-pets-dock';
    document.body.appendChild(dock);

    CAT_SOURCES.forEach(function(src, index) {
      var img = document.createElement('img');
      img.className = 'cozy-pet-unit ' + (index % 2 === 0 ? 'cozy-anim-breath' : 'cozy-anim-sway');
      img.src = src + '?v=1';
      // 錯開每隻的律動節奏，看起來像各自在打盹或伸懶腰
      img.style.animationDelay = (index * 0.45) + 's';

      img.onerror = function() {
        img.style.display = 'none';
      };

      // 輕點任何一隻，牠會原地開心地 Q 彈跳一下
      img.addEventListener('click', function() {
        img.classList.remove('happy-hop');
        void img.offsetWidth; // 觸發重播動畫
        img.classList.add('happy-hop');
      });

      dock.appendChild(img);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountCozyDock);
  } else {
    mountCozyDock();
  }
})();

