(function initKawaiiCoachAnimation() {
  function mountKawaiiScene() {
    if (document.getElementById('coachSceneLayer') || !document.body) return;

    var style = document.createElement('style');
    style.textContent =
      '.coach-scene-layer{position:fixed;inset:0;pointer-events:none;z-index:99999;overflow:hidden;opacity:1}' +
      '.coach-stage{position:absolute;bottom:16px;right:16px;width:245px;height:170px;pointer-events:auto;touch-action:none;cursor:grab;filter:drop-shadow(0 5px 8px rgba(74,44,18,0.28));user-select:none}' +
      '.coach-stage:active{cursor:grabbing;transform:scale(1.04)}' +

      /* Q版彈性律動：Ken教練開心跳跳、舉旗喊加油 */
      '.kawaii-coach{transform-origin:55px 140px;animation:chibiJump 1.1s ease-in-out infinite}' +
      '.kawaii-flag{transform-origin:74px 96px;animation:flagWave 0.55s ease-in-out infinite alternate}' +
      '.kawaii-bubble{animation:bubbleFloat 2.2s ease-in-out infinite}' +

      /* 麻糬小熊舉重：槓鈴高高推起、身體Q彈律動 */
      '.kawaii-bear{transform-origin:162px 140px;animation:bearSquish 2.2s ease-in-out infinite}' +
      '.kawaii-barbell{animation:kawaiiPress 2.2s ease-in-out infinite}' +
      '.kawaii-arm-l{animation:kawaiiArmL 2.2s ease-in-out infinite}' +
      '.kawaii-arm-r{animation:kawaiiArmR 2.2s ease-in-out infinite}' +
      '.kawaii-sparkle{animation:sparkleTwinkle 2.2s ease-in-out infinite}' +

      '@keyframes chibiJump{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(-5px) scaleY(1.03)}}' +
      '@keyframes flagWave{0%{transform:rotate(-18deg)}100%{transform:rotate(22deg)}}' +
      '@keyframes bubbleFloat{0%,100%{transform:translateY(0) scale(0.96)}50%{transform:translateY(-3px) scale(1.05)}}' +

      '@keyframes bearSquish{0%,100%{transform:scaleX(1.04) scaleY(0.96)}45%,55%{transform:scaleX(0.97) scaleY(1.04)}}' +
      '@keyframes kawaiiPress{0%,100%{transform:translateY(20px)}45%,55%{transform:translateY(-7px)}}' +
      '@keyframes kawaiiArmL{0%,100%{d:path("M142 104 Q124 98 132 76")}45%,55%{d:path("M142 104 Q128 72 132 49")}}' +
      '@keyframes kawaiiArmR{0%,100%{d:path("M182 104 Q200 98 192 76")}45%,55%{d:path("M182 104 Q196 72 192 49")}}' +
      '@keyframes sparkleTwinkle{0%,35%{opacity:0;transform:scale(0.4)}50%{opacity:1;transform:scale(1.15)}80%,100%{opacity:0;transform:scale(0.5)}}';
    document.head.appendChild(style);

    var layer = document.createElement('div');
    layer.id = 'coachSceneLayer';
    layer.className = 'coach-scene-layer';
    layer.innerHTML =
      '<svg id="coachDraggableStage" class="coach-stage" viewBox="0 0 240 165">' +
        /* 暖色可愛地板陰影 */
        '<ellipse cx="56" cy="150" rx="30" ry="6" fill="#FF8A65" opacity="0.35"/>' +
        '<ellipse cx="162" cy="150" rx="40" ry="6" fill="#FF8A65" opacity="0.35"/>' +

        /* ===== 左側：二頭身 Q 版 Ken 教練 ===== */
        '<g class="kawaii-coach">' +
          /* Ken 專屬加油氣泡 */
          '<g class="kawaii-bubble">' +
            '<rect x="6" y="8" width="102" height="28" rx="14" fill="#FF4081" stroke="#FFFFFF" stroke-width="2.5"/>' +
            '<polygon points="48,36 55,44 62,36" fill="#FF4081"/>' +
            '<text x="57" y="26" text-anchor="middle" font-size="11.5" font-weight="900" fill="#FFFFFF">加油，再一下！</text>' +
          '</g>' +

          /* 教練短短小腳丫 */
          '<rect x="44" y="128" width="10" height="18" rx="5" fill="#FF7043" stroke="#5D4037" stroke-width="2"/>' +
          '<rect x="58" y="128" width="10" height="18" rx="5" fill="#FF7043" stroke="#5D4037" stroke-width="2"/>' +

          /* 教練 Q 版小身體（印有 KEN 字樣） */
          '<rect x="38" y="94" width="36" height="38" rx="16" fill="#00BFA5" stroke="#004D40" stroke-width="2.2"/>' +
          '<text x="56" y="117" text-anchor="middle" font-size="10.5" font-weight="900" fill="#FFF176">KEN</text>' +

          /* 教練超大圓臉（二頭身萌比例） */
          '<circle cx="56" cy="72" r="24" fill="#FFE0B2" stroke="#5D4037" stroke-width="2.2"/>' +
          /* 俏皮棕色瀏海與小呆毛 */
          '<path d="M32 70 C32 45, 80 45, 80 70 C74 58, 64 58, 56 64 C48 58, 38 58, 32 70 Z" fill="#6D4C41" stroke="#4E342E" stroke-width="1.8"/>' +
          '<path d="M54 48 Q58 38 65 43" stroke="#6D4C41" stroke-width="3" stroke-linecap="round" fill="none"/>' +
          /* 亮黃色運動頭帶 */
          '<rect x="33" y="57" width="46" height="7" rx="3.5" fill="#FFD600" stroke="#5D4037" stroke-width="1.8"/>' +

          /* 水汪汪星星大眼＋粉紅腮紅＋微笑嘴 */
          '<circle cx="48" cy="74" r="3.5" fill="#3E2723"/>' +
          '<circle cx="49" cy="72.8" r="1.3" fill="#FFFFFF"/>' +
          '<circle cx="66" cy="74" r="3.5" fill="#3E2723"/>' +
          '<circle cx="67" cy="72.8" r="1.3" fill="#FFFFFF"/>' +
          '<ellipse cx="41" cy="79" rx="4.2" ry="2.5" fill="#FF80AB" opacity="0.85"/>' +
          '<ellipse cx="72" cy="79" rx="4.2" ry="2.5" fill="#FF80AB" opacity="0.85"/>' +
          '<path d="M52 80 Q54.5 83 57 80 Q59.5 83 62 80" stroke="#3E2723" stroke-width="2" fill="none" stroke-linecap="round"/>' +

          /* 教練揮舞小加油旗 */
          '<g class="kawaii-flag">' +
            '<path d="M74 102 Q88 94 94 82" stroke="#FFE0B2" stroke-width="7.5" stroke-linecap="round" fill="none"/>' +
            '<line x1="94" y1="84" x2="94" y2="54" stroke="#5D4037" stroke-width="2.5" stroke-linecap="round"/>' +
            '<polygon points="94,55 116,62 94,70" fill="#FF5252" stroke="#5D4037" stroke-width="1.5"/>' +
          '</g>' +
        '</g>' +

        /* ===== 右側：圓滾滾麻糬小熊學員 ===== */
        '<g class="kawaii-bear">' +
          /* 麻糬小熊短短圓腿 */
          '<rect x="144" y="130" width="13" height="17" rx="6.5" fill="#A16236" stroke="#4E342E" stroke-width="2.2"/>' +
          '<rect x="167" y="130" width="13" height="17" rx="6.5" fill="#A16236" stroke="#4E342E" stroke-width="2.2"/>' +

          /* 麻糬小熊胖嘟嘟身體 */
          '<ellipse cx="162" cy="115" rx="26" ry="22" fill="#C67D46" stroke="#4E342E" stroke-width="2.2"/>' +
          '<ellipse cx="162" cy="117" rx="15" ry="13" fill="#FFF8E1"/>' +

          /* 小熊圓耳朵（內耳粉紅色） */
          '<circle cx="141" cy="63" r="10" fill="#C67D46" stroke="#4E342E" stroke-width="2.2"/>' +
          '<circle cx="141" cy="63" r="5" fill="#FFAB91"/>' +
          '<circle cx="183" cy="63" r="10" fill="#C67D46" stroke="#4E342E" stroke-width="2.2"/>' +
          '<circle cx="183" cy="63" r="5" fill="#FFAB91"/>' +

          /* 麻糬小熊超大麻糬臉 */
          '<ellipse cx="162" cy="82" rx="25" ry="21" fill="#C67D46" stroke="#4E342E" stroke-width="2.2"/>' +
          '<ellipse cx="162" cy="87" rx="10" ry="7.5" fill="#FFF8E1"/>' +

          /* 亮晶晶大眼睛＋高光白點＋超濃粉腮紅 */
          '<circle cx="152" cy="79" r="3.6" fill="#212121"/>' +
          '<circle cx="153.2" cy="77.8" r="1.4" fill="#FFFFFF"/>' +
          '<circle cx="172" cy="79" r="3.6" fill="#212121"/>' +
          '<circle cx="173.2" cy="77.8" r="1.4" fill="#FFFFFF"/>' +
          '<ellipse cx="144" cy="85" rx="4.8" ry="2.8" fill="#FF5252" opacity="0.85"/>' +
          '<ellipse cx="180" cy="85" rx="4.8" ry="2.8" fill="#FF5252" opacity="0.85"/>' +
          '<ellipse cx="162" cy="84.5" rx="3.5" ry="2.4" fill="#4E342E"/>' +
          '<path d="M158 88 Q162 91 166 88" stroke="#4E342E" stroke-width="2" fill="none" stroke-linecap="round"/>' +

          /* 舉起時的閃亮星星特效 */
          '<text class="kawaii-sparkle" x="193" y="64" font-size="15" fill="#FFD600">✨</text>' +
          '<text class="kawaii-sparkle" x="122" y="64" font-size="13" fill="#FF4081">♥</text>' +

          /* 小熊肉球手臂 */
          '<path class="kawaii-arm-l" d="M142 104 Q124 98 132 76" stroke="#C67D46" stroke-width="8.5" stroke-linecap="round" fill="none"/>' +
          '<path class="kawaii-arm-r" d="M182 104 Q200 98 192 76" stroke="#C67D46" stroke-width="8.5" stroke-linecap="round" fill="none"/>' +

          /* 馬卡龍粉金大槓鈴 */
          '<g class="kawaii-barbell">' +
            '<rect x="108" y="47" width="108" height="5.5" rx="2.7" fill="#4E342E"/>' +
            '<rect x="114" y="35" width="9" height="29" rx="4.5" fill="#FF4081" stroke="#4E342E" stroke-width="2"/>' +
            '<rect x="105" y="39" width="8" height="21" rx="4" fill="#FFD600" stroke="#4E342E" stroke-width="2"/>' +
            '<rect x="201" y="35" width="9" height="29" rx="4.5" fill="#FF4081" stroke="#4E342E" stroke-width="2"/>' +
            '<rect x="209" y="39" width="8" height="21" rx="4" fill="#FFD600" stroke="#4E342E" stroke-width="2"/>' +
          '</g>' +
        '</g>' +
      '</svg>';

    document.body.appendChild(layer);

    /* ===== 平板/手機手指滑動拖曳 ===== */
    var stage = document.getElementById('coachDraggableStage');
    var isDragging = false;
    var startX, startY, initialLeft, initialTop;

    function onStart(e) {
      isDragging = true;
      var point = e.touches ? e.touches[0] : e;
      var rect = stage.getBoundingClientRect();
      startX = point.clientX;
      startY = point.clientY;
      initialLeft = rect.left;
      initialTop = rect.top;
      stage.style.right = 'auto';
      stage.style.bottom = 'auto';
      stage.style.left = initialLeft + 'px';
      stage.style.top = initialTop + 'px';
    }

    function onMove(e) {
      if (!isDragging) return;
      if (e.cancelable) e.preventDefault();
      var point = e.touches ? e.touches[0] : e;
      var nextLeft = initialLeft + (point.clientX - startX);
      var nextTop = initialTop + (point.clientY - startY);
      var maxLeft = window.innerWidth - stage.offsetWidth;
      var maxTop = window.innerHeight - stage.offsetHeight;
      stage.style.left = Math.max(0, Math.min(nextLeft, maxLeft)) + 'px';
      stage.style.top = Math.max(0, Math.min(nextTop, maxTop)) + 'px';
    }

    function onEnd() { isDragging = false; }

    stage.addEventListener('touchstart', onStart, { passive: false });
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onEnd);
    stage.addEventListener('mousedown', onStart);
    window.addEventListener('mousemove', onMove);

  window.addEventListener('mouseup', onEnd);
}

if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', mountKawaiiScene);
} else {
mountKawaiiScene();
}
})();

  
