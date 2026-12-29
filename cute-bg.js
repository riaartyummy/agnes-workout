(function initEdgePatrolCatsWithNest() {
  var CAT_SOURCES = ['cat1.png', 'cat2.png', 'cat3.png', 'cat4.png', 'cat5.png', 'cat6.png'];
  var CAT_SIZE = 82; // 縮小尺寸，沿著螢幕四周邊緣遊走不擋字

  function mountBouncyCats() {
    if (document.getElementById('allPetsLayer') || !document.body) return;

    var style = document.createElement('style');
    style.textContent =
      '.all-pets-layer{position:fixed;inset:0;pointer-events:none;z-index:99999;overflow:hidden}' +
      '.balloon-cat{position:absolute;width:' + CAT_SIZE + 'px;height:' + CAT_SIZE + 'px;object-fit:contain;pointer-events:auto;cursor:grab;touch-action:none;user-select:none;mix-blend-mode:multiply;will-change:transform;transition:opacity 0.25s}' +
      '.balloon-cat:active{cursor:grabbing}' +
      '.balloon-cat.in-nest{opacity:0;pointer-events:none}' +

      /* 左下角輕巧版專屬貓窩 */
      '.pet-nest-box{position:fixed;bottom:10px;left:10px;width:72px;height:62px;pointer-events:auto;cursor:pointer;z-index:99998;user-select:none;transition:transform 0.2s cubic-bezier(.34,1.56,.64,1);filter:drop-shadow(0 3px 6px rgba(78,52,46,0.25))}' +
      '.pet-nest-box:active{transform:scale(0.92)}' +
      '.pet-nest-box.nest-ready{transform:scale(1.22) rotate(-4deg)}' +
      '.nest-badge{position:absolute;top:-4px;right:-4px;background:#FF4081;color:#FFF;font-size:11px;font-weight:900;min-width:20px;height:20px;padding:0 4px;border-radius:10px;border:2px solid #FFF;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 4px rgba(0,0,0,0.2)}' +
      '.nest-badge.empty{display:none}';
    document.head.appendChild(style);

    var layer = document.createElement('div');
    layer.id = 'allPetsLayer';
    layer.className = 'all-pets-layer';
    document.body.appendChild(layer);

    /* ===== 左下角軟綿綿貓窩 ===== */
    var nestEl = document.createElement('div');
    nestEl.id = 'petNestBox';
    nestEl.className = 'pet-nest-box';
    nestEl.title = '把動物丟進來睡覺，點一下放牠們出來！';
    nestEl.innerHTML =
      '<svg viewBox="0 0 100 85" width="100%" height="100%">' +
        '<polygon points="18,34 26,10 42,26" fill="#D99B66" stroke="#4E342E" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<polygon points="82,34 74,10 58,26" fill="#D99B66" stroke="#4E342E" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<ellipse cx="50" cy="52" rx="44" ry="26" fill="#E6A972" stroke="#4E342E" stroke-width="3.5"/>' +
        '<ellipse cx="50" cy="49" rx="34" ry="17" fill="#FFCDD2" stroke="#4E342E" stroke-width="2.5"/>' +
        '<text x="50" y="54" text-anchor="middle" font-size="11" font-weight="900" fill="#880E4F">Zzz 窩</text>' +
      '</svg>' +
      '<div id="nestCountBadge" class="nest-badge empty">0</div>';
    layer.appendChild(nestEl);

    var badgeEl = document.getElementById('nestCountBadge');
    var cats = [];
    var nestedQueue = [];
    var winW = window.innerWidth;
    var winH = window.innerHeight;

    function updateNestBadge() {
      var count = nestedQueue.length;
      badgeEl.textContent = count;
      if (count > 0) {
        badgeEl.classList.remove('empty');
      } else {
        badgeEl.classList.add('empty');
      }
    }

    // 計算「中央文字禁區」範圍（避開畫面正中央的日曆與文字）
    function getSafeZoneRect() {
      var w = window.innerWidth;
      var h = window.innerHeight;
      var padX = Math.max(CAT_SIZE + 8, w * 0.14);
      var padY = Math.max(CAT_SIZE + 8, h * 0.14);
      return {
        left: padX,
        right: w - padX,
        top: padY,
        bottom: h - padY
      };
    }

    // 全部出生在螢幕最外圈的四個角落與上下邊緣（絕不蓋住中間）
    var startPositions = [
      { x: 12, y: 12 },
      { x: Math.max(12, winW - CAT_SIZE - 12), y: 12 },
      { x: Math.max(12, (winW - CAT_SIZE) / 2), y: 8 },
      { x: Math.max(12, winW - CAT_SIZE - 12), y: Math.max(12, winH - CAT_SIZE - 12) },
      { x: Math.max(12, (winW - CAT_SIZE) / 2), y: Math.max(12, winH - CAT_SIZE - 12) },
      { x: 95, y: Math.max(12, winH - CAT_SIZE - 12) }
    ];

    CAT_SOURCES.forEach(function(src, i) {
      var img = document.createElement('img');
      img.className = 'balloon-cat';
      img.src = src + '?v=1';
      layer.appendChild(img);

      var pos = startPositions[i] || { x: 16, y: 16 + (i * 55) % Math.max(80, winH - CAT_SIZE) };
      var speed = 0.65 + Math.random() * 0.4;
      var angle = Math.random() * Math.PI * 2;

      var catObj = {
        el: img,
        x: pos.x,
        y: pos.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: CAT_SIZE * 0.44,
        squish: 0,
        isDragging: false,
        inNest: false,
        lastDragX: 0,
        lastDragY: 0
      };

      img.onerror = function() {
        catObj.inNest = true;
        img.style.display = 'none';
      };

      bindDrag(catObj);
      cats.push(catObj);
    });

    function isOverNest(cat) {
      var nestRect = nestEl.getBoundingClientRect();
      var cx = cat.x + CAT_SIZE / 2;
      var cy = cat.y + CAT_SIZE / 2;
      return (
        cx >= nestRect.left - 15 &&
        cx <= nestRect.right + 15 &&
        cy >= nestRect.top - 15 &&
        cy <= nestRect.bottom + 15
      );
    }

    nestEl.addEventListener('click', function() {
      if (nestedQueue.length === 0) return;
      var wokeCat = nestedQueue.shift();
      var nestRect = nestEl.getBoundingClientRect();

      wokeCat.inNest = false;
      wokeCat.el.classList.remove('in-nest');
      wokeCat.x = nestRect.right + 8;
      wokeCat.y = nestRect.top;
      wokeCat.vx = 2.0 + Math.random();
      wokeCat.vy = 0.2;
      wokeCat.squish = 0.22;

      updateNestBadge();
    });

    function bindDrag(cat) {
      var offsetX = 0, offsetY = 0;

      function onStart(e) {
        if (cat.inNest) return;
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

        cat.vx = (p.clientX - cat.lastDragX) * 0.22;
        cat.vy = (p.clientY - cat.lastDragY) * 0.22;
        cat.lastDragX = p.clientX;
        cat.lastDragY = p.clientY;

        cat.x = Math.max(0, Math.min(nextX, window.innerWidth - CAT_SIZE));
        cat.y = Math.max(0, Math.min(nextY, window.innerHeight - CAT_SIZE));

        if (isOverNest(cat)) {
          nestEl.classList.add('nest-ready');
        } else {
          nestEl.classList.remove('nest-ready');
        }
      }

      function onEnd() {
        if (!cat.isDragging) return;
        cat.isDragging = false;
        nestEl.classList.remove('nest-ready');

        if (isOverNest(cat)) {
          cat.inNest = true;
          cat.vx = 0;
          cat.vy = 0;
          cat.el.classList.add('in-nest');
          nestedQueue.push(cat);
          updateNestBadge();
          return;
        }

        var maxV = 4.0;
        var curV = Math.hypot(cat.vx, cat.vy);
        if (curV > maxV) {
          cat.vx = (cat.vx / curV) * maxV;
          cat.vy = (cat.vy / curV) * maxV;
        } else if (curV < 0.4) {
          var a = Math.random() * Math.PI * 2;
          cat.vx = Math.cos(a) * 0.75;
          cat.vy = Math.sin(a) * 0.75;
        }
      }

      cat.el.addEventListener('touchstart', onStart, { passive: false });
      window.addEventListener('touchmove', onMove, { passive: false });
      window.addEventListener('touchend', onEnd);
      cat.el.addEventListener('mousedown', onStart);
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onEnd);
    }

    function updatePhysics() {
      var w = window.innerWidth;
      var h = window.innerHeight;
      var safe = getSafeZoneRect();

      for (var i = 0; i < cats.length; i++) {
        var c = cats[i];
        if (c.inNest) continue;

        if (!c.isDragging) {
          c.x += c.vx;
          c.y += c.vy;

          var speed = Math.hypot(c.vx, c.vy);
          if (speed > 1.0) {
            c.vx *= 0.985;
            c.vy *= 0.985;
          }

          // 1. 螢幕外框牆壁反彈
          if (c.x <= 0) {
            c.x = 0; c.vx = Math.abs(c.vx); c.squish = 0.16;
          } else if (c.x + CAT_SIZE >= w) {
            c.x = w - CAT_SIZE; c.vx = -Math.abs(c.vx); c.squish = 0.16;
          }

          if (c.y <= 0) {
            c.y = 0; c.vy = Math.abs(c.vy); c.squish = 0.16;
          } else if (c.y + CAT_SIZE >= h) {
            c.y = h - CAT_SIZE; c.vy = -Math.abs(c.vy); c.squish = 0.16;
          }

          // 2. 中央文字禁區反彈（碰到文字區邊界自動彈開，絕不擋字！）
          var overlapL = (c.x + CAT_SIZE) - safe.left;
          var overlapR = safe.right - c.x;
          var overlapT = (c.y + CAT_SIZE) - safe.top;
          var overlapB = safe.bottom - c.y;

          if (overlapL > 0 && overlapR > 0 && overlapT > 0 && overlapB > 0) {
            var minOverlap = Math.min(overlapL, overlapR, overlapT, overlapB);
            if (minOverlap === overlapL) {
              c.x = safe.left - CAT_SIZE;
              c.vx = -Math.abs(c.vx);
            } else if (minOverlap === overlapR) {
              c.x = safe.right;
              c.vx = Math.abs(c.vx);
            } else if (minOverlap === overlapT) {
              c.y = safe.top - CAT_SIZE;
              c.vy = -Math.abs(c.vy);
            } else {
              c.y = safe.bottom;
              c.vy = Math.abs(c.vy);
            }
            c.squish = 0.18;
          }
        }

        if (c.squish > 0.001) {
          c.squish *= 0.88;
        } else {
          c.squish = 0;
        }
      }

      // 3. 兩兩氣球碰撞反彈
      for (var i = 0; i < cats.length; i++) {
        if (cats[i].inNest) continue;
for (var j = i + 1; j < cats.length; j++) {
if (cats[j].inNest) continue;

var a = cats[i];
var b = cats[j];
var dx = (b.x + CAT_SIZE / 2) - (a.x + CAT_SIZE / 2);
var dy = (b.y + CAT_SIZE / 2) - (a.y + CAT_SIZE / 2);
var dist = Math.hypot(dx, dy);
var minDist = a.radius + b.radius;

if (dist > 0 && dist < minDist) {
var nx = dx / dist;
var ny = dy / dist;
var overlap = (minDist - dist) * 0.5;
if (!a.isDragging) { a.x -= nx * overlap; a.y -= ny * overlap; }
if (!b.isDragging) { b.x += nx * overlap; b.y += ny * overlap; }

var rvx = b.vx - a.vx;
var rvy = b.vy - a.vy;
var velAlongNormal = rvx * nx + rvy * ny;

if (velAlongNormal < 0) {
var impulse = -(1 + 1.05) * velAlongNormal / 2;
if (!a.isDragging) { a.vx -= impulse * nx; a.vy -= impulse * ny; }
if (!b.isDragging) { b.vx += impulse * nx; b.vy += impulse * ny; }
a.squish = 0.2;
b.squish = 0.2;
}
}
}
}

for (var k = 0; k < cats.length; k++) {
var cat = cats[k];
if (cat.inNest) continue;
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

