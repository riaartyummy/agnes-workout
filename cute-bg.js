(function initThumbSizedRoamCats() {
  // ★ 自由散步的貓咪清單（預設放出 cat1 ~ cat5，可隨時增減）
  var CAT_SOURCES = ['cat1.png', 'cat2.png', 'cat3.png', 'cat4.png', 'cat5.png'];
  var THUMB_SIZE = 46; // 手指頭指節大小（46px）

  function mountRoamCats() {
    if (document.getElementById('thumbCatsLayer') || !document.body) return;

    var style = document.createElement('style');
    style.textContent =
      '.thumb-cats-layer{position:fixed;inset:0;pointer-events:none;z-index:99999;overflow:hidden}' +
      '.thumb-cat-wrap{position:absolute;width:' + THUMB_SIZE + 'px;height:' + THUMB_SIZE + 'px;pointer-events:auto;cursor:pointer;user-select:none;will-change:transform}' +
      '.thumb-cat-img{width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply;transform-origin:bottom center}' +

      /* 狀態 1：小跑步（左右搖擺＋碎步上下彈跳） */
      '.state-walk .thumb-cat-img{animation:catWalkStep 0.36s ease-in-out infinite alternate}' +
      '@keyframes catWalkStep{0%{transform:translateY(0) rotate(-6deg) scaleY(1)}100%{transform:translateY(-4px) rotate(6deg) scaleY(0.94)}}' +

      /* 狀態 2：原地抓癢（快速抖動＋歪頭抓抓） */
      '.state-scratch .thumb-cat-img{animation:catScratchItch 0.16s ease-in-out infinite alternate}' +
      '@keyframes catScratchItch{0%{transform:rotate(-11deg) scaleX(1.06) scaleY(0.94)}100%{transform:rotate(8deg) scaleX(0.95) scaleY(1.05)}}' +

      /* 狀態 3：趴下睡覺（超慢速軟綿綿呼吸起伏） */
      '.state-sleep .thumb-cat-img{animation:catSleepBreath 2.6s ease-in-out infinite}' +
      '@keyframes catSleepBreath{0%,100%{transform:scaleX(1.05) scaleY(0.92)}50%{transform:scaleX(0.98) scaleY(1.02)}}' +

      /* 睡覺或抓癢時頭頂冒出的小氣泡（Zzz / 抓抓符號） */
      '.cat-mood-tag{position:absolute;top:-14px;right:-6px;font-size:11px;font-weight:900;color:#FF4081;text-shadow:0 1px 0 #FFF;pointer-events:none;opacity:0;transition:opacity 0.2s}' +
      '.state-sleep .cat-mood-tag{opacity:1;color:#5C6BC0;animation:zzzFloat 2s ease-in-out infinite}' +
      '.state-scratch .cat-mood-tag{opacity:1;color:#FF6D00;animation:scratchPop 0.3s ease-in-out infinite alternate}' +
      '@keyframes zzzFloat{0%,100%{transform:translateY(0) scale(0.9)}50%{transform:translateY(-5px) scale(1.1)}}' +
      '@keyframes scratchPop{0%{transform:scale(0.9)}100%{transform:scale(1.2)}}';
    document.head.appendChild(style);

    var layer = document.createElement('div');
    layer.id = 'thumbCatsLayer';
    layer.className = 'thumb-cats-layer';
    document.body.appendChild(layer);

    var cats = [];

    CAT_SOURCES.forEach(function(src, index) {
      var wrap = document.createElement('div');
      wrap.className = 'thumb-cat-wrap state-walk';

      var img = document.createElement('img');
      img.className = 'thumb-cat-img';
      img.src = src + '?v=1';

      var mood = document.createElement('span');
      mood.className = 'cat-mood-tag';

      wrap.appendChild(img);
      wrap.appendChild(mood);
      layer.appendChild(wrap);

      img.onerror = function() {
        wrap.style.display = 'none';
      };

      var cat = {
        wrap: wrap,
        img: img,
        mood: mood,
        x: 30 + index * 55,
        y: 60 + index * 70,
        vx: 0,
        vy: 0,
        facing: 1,       // 1 朝右，-1 朝左（圖片會自動左右翻轉面向前進方向！）
        state: 'walk',   // 'walk' | 'scratch' | 'sleep'
        timer: 60 + index * 40
      };

      // 輕點任何一隻小貓，牠會立刻切換下一個動作（例如吵醒牠開始跑、或讓牠抓癢）
      wrap.addEventListener('click', function() {
        if (cat.state === 'sleep') {
          setCatState(cat, 'walk');
        } else if (cat.state === 'walk') {
          setCatState(cat, 'scratch');
        } else {
          setCatState(cat, 'sleep');
        }
      });

      setCatState(cat, index === 0 ? 'sleep' : 'walk');
      cats.push(cat);
    });

    // 切換貓咪行為狀態（跑步 / 抓癢 / 睡覺）
    function setCatState(cat, newState) {
      cat.state = newState;
      cat.wrap.classList.remove('state-walk', 'state-scratch', 'state-sleep');
      cat.wrap.classList.add('state-' + newState);

      if (newState === 'walk') {
        var speed = 0.8 + Math.random() * 0.9; // 輕快小跑步速度
        var angle = Math.random() * Math.PI * 2;
        cat.vx = Math.cos(angle) * speed;
        cat.vy = Math.sin(angle) * speed;
        cat.facing = cat.vx >= 0 ? 1 : -1;
        cat.mood.textContent = '';
        cat.timer = 180 + Math.floor(Math.random() * 240); // 跑約 3~7 秒
      } else if (newState === 'scratch') {
        cat.vx = 0;
        cat.vy = 0;
        cat.mood.textContent = '🐾';
        cat.timer = 90 + Math.floor(Math.random() * 90);   // 原地抓癢約 1.5~3 秒
      } else if (newState === 'sleep') {
        cat.vx = 0;
        cat.vy = 0;
        cat.mood.textContent = 'Zzz';
        cat.timer = 240 + Math.floor(Math.random() * 300); // 打盹睡覺約 4~9 秒
      }
    }

    // 動畫主迴圈
    function loop() {
      var w = window.innerWidth;
      var h = window.innerHeight;

      for (var i = 0; i < cats.length; i++) {
        var c = cats[i];
        c.timer--;

        // 時間到就隨機決定下一個行為（跑一跑 -> 停下來抓癢 -> 累了睡覺）
        if (c.timer <= 0) {
          var r = Math.random();
          if (c.state === 'walk') {
            setCatState(c, r < 0.55 ? 'scratch' : 'sleep');
          } else if (c.state === 'scratch') {
            setCatState(c, r < 0.7 ? 'walk' : 'sleep');
          } else {
            setCatState(c, 'walk');
          }
        }

        if (c.state === 'walk') {
          c.x += c.vx;
          c.y += c.vy;

          // 撞到螢幕邊緣自動轉頭往反方向跑
          if (c.x <= 4) {
            c.x = 4;
            c.vx = Math.abs(c.vx);
            c.facing = 1;
          } else if (c.x + THUMB_SIZE >= w - 4) {
            c.x = w - THUMB_SIZE - 4;
            c.vx = -Math.abs(c.vx);
            c.facing = -1;
          }

          if (c.y <= 4) {
            c.y = 4;
            c.vy = Math.abs(c.vy);
          } else if (c.y + THUMB_SIZE >= h - 4) {
            c.y = h - THUMB_SIZE - 4;
            c.vy = -Math.abs(c.vy);
          }
        }

        // 更新位置與左右朝向翻轉
        c.wrap.style.transform =
          'translate3d(' + c.x.toFixed(1) + 'px,' + c.y.toFixed(1) + 'px,0) scaleX(' + c.facing + ')';
        // 保持頭頂 Zzz 文字不跟著左右鏡像反轉
        c.mood.style.transform = 'scaleX(' + c.facing + ')';
      }

      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountRoamCats);
  } else {
    mountRoamCats();
  }
})();
