(function initCoachTeachingAnimation() {
  function mountCoachScene() {
    if (document.getElementById('coachSceneLayer') || !document.body) return;

    var style = document.createElement('style');
    style.textContent =
      '.coach-scene-layer{position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden;opacity:1}' +
      '.coach-stage{position:absolute;bottom:16px;right:16px;width:235px;height:160px;pointer-events:auto;touch-action:none;cursor:grab;filter:drop-shadow(0 4px 6px rgba(0,0,0,0.22));user-select:none}' +
      '.coach-stage:active{cursor:grabbing;transform:scale(1.03)}' +

      /* 教練指揮動作 */
      '.coach-body{transform-origin:55px 115px;animation:coachBounce 1.2s ease-in-out infinite}' +
      '.coach-arm{transform-origin:68px 82px;animation:coachWave 0.6s ease-in-out infinite alternate}' +
      '.coach-bubble{animation:bubblePop 2.4s ease-in-out infinite}' +

      /* 小熊學員舉重動作 */
      '.bear-barbell{animation:barbellPress 2.4s ease-in-out infinite}' +
      '.bear-arm-left{animation:armLeftPress 2.4s ease-in-out infinite}' +
      '.bear-arm-right{animation:armRightPress 2.4s ease-in-out infinite}' +
      '.bear-sweat{animation:sweatDrop 2.4s ease-in-out infinite}' +

      '@keyframes coachBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}' +
      '@keyframes coachWave{0%{transform:rotate(-15deg)}100%{transform:rotate(25deg)}}' +
      '@keyframes bubblePop{0%,100%{transform:scale(0.96)}50%{transform:scale(1.06)}}' +

      '@keyframes barbellPress{0%,100%{transform:translateY(18px)}45%,55%{transform:translateY(-6px)}}' +
      '@keyframes armLeftPress{0%,100%{d:path("M135 88 Q120 82 128 60")}45%,55%{d:path("M135 88 Q124 58 128 36")}}' +
      '@keyframes armRightPress{0%,100%{d:path("M175 88 Q190 82 182 60")}45%,55%{d:path("M175 88 Q186 58 182 36")}}' +
      '@keyframes sweatDrop{0%,35%{opacity:0;transform:translateY(0)}50%{opacity:1;transform:translateY(4px)}80%,100%{opacity:0;transform:translateY(10px)}}';
    document.head.appendChild(style);

    var layer = document.createElement('div');
    layer.id = 'coachSceneLayer';
    layer.className = 'coach-scene-layer';
    layer.innerHTML =
      '<svg id="coachDraggableStage" class="coach-stage" viewBox="0 0 230 155">' +
        /* 地板陰影 */
        '<ellipse cx="55" cy="142" rx="28" ry="5" fill="#0D3326" opacity="0.35"/>' +
        '<ellipse cx="155" cy="142" rx="36" ry="5" fill="#0D3326" opacity="0.35"/>' +

        /* ===== 左側：高飽和度指導教練 ===== */
        '<g class="coach-body">' +
          /* 教練對話氣泡 */
          '<g class="coach-bubble">' +
            '<rect x="10" y="10" width="80" height="26" rx="13" fill="#0D3B2E" stroke="#FFB300" stroke-width="2"/>' +
            '<polygon points="48,36 55,44 60,36" fill="#0D3B2E"/>' +
            '<text x="50" y="27" text-anchor="middle" font-size="11.5" font-weight="900" fill="#FFD54F">1、2、推！💪</text>' +
          '</g>' +
          /* 教練身體與深森林綠運動服 */
          '<rect x="40" y="75" width="30" height="42" rx="12" fill="#0D3B2E" stroke="#08241C" stroke-width="1.5"/>' +
          '<text x="55" y="98" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">COACH</text>' +
          /* 雙腳 */
          '<line x1="48" y1="115" x2="46" y2="138" stroke="#111614" stroke-width="6.5" stroke-linecap="round"/>' +
          '<line x1="62" y1="115" x2="64" y2="138" stroke="#111614" stroke-width="6.5" stroke-linecap="round"/>' +
          /* 教練頭部與濃金黃鴨舌帽 */
          '<circle cx="55" cy="60" r="14" fill="#F5B886" stroke="#8D5524" stroke-width="1.2"/>' +
          '<path d="M41 56 C41 43, 69 43, 69 56 Z" fill="#FF8F00"/>' +
          '<rect x="55" y="52.5" width="21" height="4.5" rx="2" fill="#E65100"/>' +
          /* 教練五官 */
          '<circle cx="61" cy="59" r="2.2" fill="#111"/>' +
          '<path d="M59 65 Q63 68.5 66 64" stroke="#111" stroke-width="2" fill="none" stroke-linecap="round"/>' +
          /* 胸前亮銀哨子 */
          '<line x1="52" y1="75" x2="58" y2="85" stroke="#FFD54F" stroke-width="2"/>' +
          '<circle cx="59" cy="86" r="3.5" fill="#ECEFF1" stroke="#455A64" stroke-width="1"/>' +
          /* 教練揮舞手臂 */
          '<path class="coach-arm" d="M68 82 Q82 72 86 58" stroke="#F5B886" stroke-width="6.5" stroke-linecap="round" fill="none"/>' +
        '</g>' +

        /* ===== 右側：深焦糖色舉重小熊學員 ===== */
        '<g>' +
          /* 小熊雙腳 */
          '<line x1="145" y1="118" x2="142" y2="138" stroke="#8D5524" stroke-width="8.5" stroke-linecap="round"/>' +
          '<line x1="165" y1="118" x2="168" y2="138" stroke="#8D5524" stroke-width="8.5" stroke-linecap="round"/>' +
          /* 小熊身體 */
          '<ellipse cx="155" cy="102" rx="22" ry="20" fill="#B56E38" stroke="#6D3B16" stroke-width="1.5"/>' +
          '<ellipse cx="155" cy="104" rx="12" ry="11" fill="#FFE0B2"/>' +
          /* 小熊耳朵與頭 */
          '<circle cx="139" cy="54" r="8" fill="#8D5524"/>' +
          '<circle cx="171" cy="54" r="8" fill="#8D5524"/>' +
          '<circle cx="155" cy="70" r="19" fill="#B56E38" stroke="#6D3B16" stroke-width="1.5"/>' +
          '<ellipse cx="155" cy="75" rx="8.5" ry="6.5" fill="#FFE0B2"/>' +
          /* 小熊表情與紅潤臉頰 */
          '<circle cx="148" cy="67" r="2.5" fill="#111"/>' +
          '<circle cx="162" cy="67" r="2.5" fill="#111"/>' +
          '<circle cx="143" cy="73" r="3.8" fill="#FF5252" opacity="0.9"/>' +
          '<circle cx="167" cy="73" r="3.8" fill="#FF5252" opacity="0.9"/>' +
          '<ellipse cx="155" cy="73" rx="3.2" ry="2.2" fill="#3E2723"/>' +
          /* 努力亮藍汗滴 */
          '<path class="bear-sweat" d="M178 58 Q182 63 178 67 Q174 63 178 58 Z" fill="#0288D1"/>' +

          /* 小熊左右手臂 */
          '<path class="bear-arm-left" d="M135 88 Q120 82 128 60" stroke="#B56E38" stroke-width="7.5" stroke-linecap="round" fill="none"/>' +
          '<path class="bear-arm-right" d="M175 88 Q190 82 182 60" stroke="#B56E38" stroke-width="7.5" stroke-linecap="round" fill="none"/>' +

          /* 高飽和度紅金大槓鈴 */
          '<g class="bear-barbell">' +
            '<rect x="102" y="39" width="106" height="5" rx="2.5" fill="#212121"/>' +
            '<rect x="108" y="28" width="7.5" height="26" rx="3" fill="#D50000"/>' +
            '<rect x="100" y="31" width="6.5" height="20" rx="2.5" fill="#FF8F00"/>' +
            '<rect x="195" y="28" width="7.5" height="26" rx="3" fill="#D50000"/>' +
            '<rect x="203" y="31" width="6.5" height="20" rx="2.5" fill="#FF8F00"/>' +
          '</g>' +
        '</g>' +
      '</svg>';

    document.body.appendChild(layer);

    /* ===== 支援平板/手機手指滑動與滑鼠拖曳 ===== */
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

      /* 限制不超出螢幕邊界 */
      var maxLeft = window.innerWidth - stage.offsetWidth;
      var maxTop = window.innerHeight - stage.offsetHeight;
      nextLeft = Math.max(0, Math.min(nextLeft, maxLeft));
      nextTop = Math.max(0, Math.min(nextTop, maxTop));

      stage.style.left = nextLeft + 'px';
      stage.style.top = nextTop + 'px';
    }

    function onEnd() {
      isDragging = false;
    }

    stage.addEventListener('touchstart', onStart, { passive: false });
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onEnd);

    stage.addEventListener('mousedown', onStart);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountCoachScene);
  } else {
    mountCoachScene();
  }
})();

