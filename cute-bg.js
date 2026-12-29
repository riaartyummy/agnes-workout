(function initBouncyBalloonCats() {
  var CAT_SOURCES = ['cat1.png', 'cat2.png', 'cat3.png', 'cat4.png', 'cat5.png','cat6.png'];
  var CAT_SIZE = 120; // 每隻胖貓的寬度（像素）

  function mountBouncyCats() {
    if (document.getElementById('allPetsLayer') || !document.body) return;

    var style = document.createElement('style');
    style.textContent =
      '.all-pets-layer{position:fixed;inset:0;pointer-events:none;z-index:99999;overflow:hidden}' +
      '.balloon-cat{position:absolute;width:' + CAT_SIZE + 'px;height:' + CAT_SIZE + 'px;object-fit:contain;pointer-events:auto;cursor:grab;touch-action:none;user-select:none;mix-blend-mode:multiply;will-change:transform}' +
      '.balloon-cat:active{cursor:grabbing}';
    document.head.appendChild(style);

    var layer = document.createElement('div');
    layer.id = 'allPetsLayer';
    layer.className = 'all-pets-layer';
    document.body.appendChild(layer);

    var cats = [];
    var winW = window.innerWidth;
    var winH = window.innerHeight;

    // 初始分散位置（避免一開場就重疊卡住）
    var startPositions = [
      { x: 20, y: 30 },
      { x: Math.max(20, winW - CAT_SIZE - 20), y: 30 },
      { x: 20, y: Math.max(20, winH - CAT_SIZE - 30) },
      { x: Math.max(20, winW - CAT_SIZE - 20), y: Math.max(20, winH - CAT_SIZE - 30) },
      { x: Math.max(20, (winW - CAT_SIZE) / 2), y: Math.max(20, winH - CAT_SIZE - 30) }
    ];

    CAT_SOURCES.forEach(function(src, i) {
      var img = document.createElement('img');
      img.className = 'balloon-cat';
      img.src = src + '?v=1';
      layer.appendChild(img);

      var pos = startPositions[i] || { x: 50 + i * 30, y: 50 };
      // 給予輕柔的漂浮初速度（像氣球慢慢飄）
      var speed = 0.7 + Math.random() * 0.5;
      var angle = Math.random() * Math.PI * 2;

      var catObj = {
        el: img,
        x: pos.x,
        y: pos.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: CAT_SIZE * 0.44, // 氣球圓形碰撞半徑
        squish: 0,               // 撞擊時的 Q 彈壓扁變形量
        isDragging: false,
        lastDragX: 0,
        lastDragY: 0
      };

      bindDrag(catObj);
      cats.push(catObj);
    });

    // 綁定手指拖曳（拖曳甩開時還會帶著慣性飛出去！）
    function bindDrag(cat) {
      var offsetX = 0, offsetY = 0;

      function onStart(e) {
        cat.isDragging = true;
        cat.squish = 0.15;
        var p = e.touches ? e.touches[0] : e;
        offsetX = p.clientX - cat.x;
        offsetY = p.clientY - cat.y;
        cat.lastDragX = p.clientX;
        cat.lastDragY = p.clientY;
        cat.vx = 0;
        cat.vy = 0;
      }

      function onMove(e) {
        if (!cat.isDragging) return;
        if (e.cancelable) e.preventDefault();
        var p = e.touches ? e.touches[0] : e;
        var nextX = p.clientX - offsetX;
        var nextY = p.clientY - offsetY;

        // 計算手指滑動速度，放開時像推氣球一樣彈飛
        cat.vx = (p.clientX - cat.lastDragX) * 0.25;
        cat.vy = (p.clientY - cat.lastDragY) * 0.25;
        cat.lastDragX = p.clientX;
        cat.lastDragY = p.clientY;

        cat.x = Math.max(0, Math.min(nextX, window.innerWidth - CAT_SIZE));
        cat.y = Math.max(0, Math.min(nextY, window.innerHeight - CAT_SIZE));
      }

      function onEnd() {
        if (!cat.isDragging) return;
        cat.isDragging = false;
        // 限制最大飛行速度，避免飛太快
        var maxV = 4.5;
        var curV = Math.hypot(cat.vx, cat.vy);
        if (curV > maxV) {
          cat.vx = (cat.vx / curV) * maxV;
          cat.vy = (cat.vy / curV) * maxV;
        } else if (curV < 0.4) {
          var a = Math.random() * Math.PI * 2;
          cat.vx = Math.cos(a) * 0.8;
          cat.vy = Math.sin(a) * 0.8;
        }
      }

      cat.el.addEventListener('touchstart', onStart, { passive: false });
      window.addEventListener('touchmove', onMove, { passive: false });
      window.addEventListener('touchend', onEnd);
      cat.el.addEventListener('mousedown', onStart);
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onEnd);
    }

    // 物理動畫主迴圈（每秒 60 幀流暢運算）
    function updatePhysics() {
      var w = window.innerWidth;
      var h = window.innerHeight;

      // 1. 更新每隻貓的位置與牆壁反彈
      for (var i = 0; i < cats.length; i++) {
        var c = cats[i];
        if (!c.isDragging) {
          c.x += c.vx;
          c.y += c.vy;

          // 慢慢阻尼減速回溫柔的氣球漂浮速度
          var speed = Math.hypot(c.vx, c.vy);
          if (speed > 1.1) {
            c.vx *= 0.985;
            c.vy *= 0.985;
          }

          // 撞到左右螢幕邊界反彈
          if (c.x <= 0) {
            c.x = 0;
            c.vx = Math.abs(c.vx);
            c.squish = 0.18;
          } else if (c.x + CAT_SIZE >= w) {
            c.x = w - CAT_SIZE;
            c.vx = -Math.abs(c.vx);
            c.squish = 0.18;
          }

          // 撞到上下螢幕邊界反彈
          if (c.y <= 0) {
            c.y = 0;
            c.vy = Math.abs(c.vy);
            c.squish = 0.18;
          } else if (c.y + CAT_SIZE >= h) {
            c.y = h - CAT_SIZE;
            c.vy = -Math.abs(c.vy);
            c.squish = 0.18;
          }
        }

        // Q彈變形慢慢恢復原狀
        if (c.squish > 0.001) {
          c.squish *= 0.88;
        } else {
          c.squish = 0;
        }
      }

      // 2. 偵測兩隻貓咪互相碰撞並像氣球一樣彈開
      for (var i = 0; i < cats.length; i++) {
        for (var j = i + 1; j < cats.length; j++) {
          var a = cats[i];
          var b = cats[j];

          var dx = (b.x + CAT_SIZE / 2) - (a.x + CAT_SIZE / 2);
          var dy = (b.y + CAT_SIZE / 2) - (a.y + CAT_SIZE / 2);
          var dist = Math.hypot(dx, dy);
          var minDist = a.radius + b.radius;

          if (dist > 0 && dist < minDist) {
            // 計算碰撞法線方向
            var nx = dx / dist;
            var ny = dy / dist;

            // 先把重疊的兩隻氣球輕輕推開，避免黏在一起
            var overlap = (minDist - dist) * 0.5;
            if (!a.isDragging) { a.x -= nx * overlap; a.y -= ny * overlap; }
            if (!b.isDragging) { b.x += nx * overlap; b.y += ny * overlap; }

            // 計算相對速度並產生彈性反彈
            var rvx = b.vx - a.vx;
            var rvy = b.vy - a.vy;
            var velAlongNormal = rvx * nx + rvy * ny;

            if (velAlongNormal < 0) {
              var restitution = 1.05; // 氣球高彈性係數（撞到會 Q 彈加速一點點）
              var impulse = -(1 + restitution) * velAlongNormal / 2;

              if (!a.isDragging) {
                a.vx -= impulse * nx;
                a.vy -= impulse * ny;
              }
              if (!b.isDragging) {
                b.vx += impulse * nx;
                b.vy += impulse * ny;
              }

              // 兩隻同時觸發「Duang～」氣球壓扁回彈特效
              a.squish = 0.22;
              b.squish = 0.22;
            }
          }
        }
      }

      // 3. 套用最新座標與 Q 彈壓扁變形到畫面上
      for (var k = 0; k < cats.length; k++) {
        var cat = cats[k];
        var scaleX = 1 + cat.squish;
        var scaleY = 1 - cat.squish * 0.8;
        cat.el.style.transform =
          'translate3d(' + cat.x.toFixed(1) + 'px,' + cat.y.toFixed(1) + 'px,0) ' +
          'scale(' + scaleX.toFixed(3) + ',' + scaleY.toFixed(3) + ')';
      }

      requestAnimationFrame(updatePhysics);
    }

    requestAnimationFrame(updatePhysics);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountBouncyCats);
  } else {
    mountBouncyCats();
  }
})();
