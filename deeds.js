// ★ 在這裡設定你可以上課的日期與時段（所有教練打開都會同步看到）
var AVAILABLE_SLOTS = {
  '2026-12-28': '19:00-21:00',
  '2026-12-30': '10:00-12:00 / 19:30-21:00',
  '2027-01-02': '14:00-17:00',
  '2027-01-05': '19:00-21:00'
};

(function initScheduleCalendar() {
  var cover = document.getElementById('coverScreen');
  if (!cover) return;

  var style = document.createElement('style');
  style.textContent =
    '.cal-sec { background:#FFF8E7; border:2px solid #184E3B; border-radius:10px; padding:11px 10px; margin-bottom:11px; }' +
    '.cal-top { display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; }' +
    '.cal-title { font-weight:bold; font-size:0.95rem; color:#184E3B; }' +
    '.cal-nav { display:flex; align-items:center; gap:6px; }' +
    '.cal-btn { background:#184E3B; color:#FFF; border:1.5px solid #1E2421; border-radius:6px; padding:3px 8px; font-weight:bold; cursor:pointer; font-size:0.8rem; }' +
    '.cal-grid { display:grid; grid-template-columns:repeat(7, 1fr); gap:4px; text-align:center; }' +
    '.cal-wk { font-size:0.75rem; font-weight:bold; color:#FFF; background:#184E3B; padding:4px 0; border-radius:4px; }' +
    '.cal-day { background:#FFF; border:1.5px solid #CCC; border-radius:6px; min-height:52px; padding:3px 2px; font-size:0.78rem; font-weight:bold; color:#888; display:flex; flex-direction:column; justify-content:flex-start; }' +
    '.cal-day.empty { background:transparent; border:none; }' +
    '.cal-day.ok { background:#FFFDF0; border:2px solid #D93829; color:#1E2421; cursor:pointer; box-shadow:1px 1px 0 #1E2421; }' +
    '.cal-num { font-size:0.82rem; margin-bottom:2px; }' +
    '.cal-day.ok .cal-num { color:#D93829; font-weight:900; }' +
    '.cal-tag { background:#F4A900; color:#1E2421; font-size:0.65rem; line-height:1.2; padding:2px 2px; border-radius:4px; word-break:break-all; }' +
    '.cal-detail { margin-top:8px; background:#1E2421; color:#F4A900; padding:7px 10px; border-radius:6px; font-size:0.82rem; font-weight:bold; text-align:center; }';
  document.head.appendChild(style);

  var sec = document.createElement('div');
  sec.className = 'cal-sec s3';
  var enterBtn = cover.querySelector('.enter-btn');
  if (enterBtn) { cover.insertBefore(sec, enterBtn); } else { cover.appendChild(sec); }

  var now = new Date();
  var curY = now.getFullYear();
  var curM = now.getMonth();

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function renderCal() {
    var firstDay = new Date(curY, curM, 1).getDay();
    var daysInMonth = new Date(curY, curM + 1, 0).getDate();
    var ymLabel = curY + ' 年 ' + (curM + 1) + ' 月';

    var html =
      '<div class="cal-top">' +
        '<div class="cal-title">📅 四、Agnes 可上課日期與時段</div>' +
        '<div class="cal-nav">' +
          '<button type="button" class="cal-btn" id="calPrev">◀</button>' +
          '<span style="font-weight:bold;font-size:0.85rem;">' + ymLabel + '</span>' +
          '<button type="button" class="cal-btn" id="calNext">▶</button>' +
        '</div>' +
      '</div>' +
      '<div class="cal-grid">' +
        '<div class="cal-wk">日</div><div class="cal-wk">一</div><div class="cal-wk">二</div>' +
        '<div class="cal-wk">三</div><div class="cal-wk">四</div><div class="cal-wk">五</div><div class="cal-wk">六</div>';

    for (var e = 0; e < firstDay; e++) {
      html += '<div class="cal-day empty"></div>';
    }

    for (var d = 1; d <= daysInMonth; d++) {
      var dateStr = curY + '-' + pad(curM + 1) + '-' + pad(d);
      var slot = AVAILABLE_SLOTS[dateStr];
      if (slot) {
        html += '<div class="cal-day ok" data-date="' + dateStr + '" data-slot="' + slot + '">' +
                  '<div class="cal-num">' + d + '</div>' +
                  '<div class="cal-tag">' + slot + '</div>' +
                '</div>';
      } else {
        html += '<div class="cal-day"><div class="cal-num">' + d + '</div></div>';
      }
    }

    html += '</div><div class="cal-detail" id="calDetail">💡 紅框黃底為可約課日期（點擊日期可放大查看時段）</div>';
    sec.innerHTML = html;

    document.getElementById('calPrev').onclick = function() {
      curM--; if (curM < 0) { curM = 11; curY--; } renderCal();
    };
    document.getElementById('calNext').onclick = function() {
      curM++; if (curM > 11) { curM = 0; curY++; } renderCal();
    };

    var okCells = sec.querySelectorAll('.cal-day.ok');
    for (var i = 0; i < okCells.length; i++) {
      okCells.item(i).onclick = function() {
        var dt = this.getAttribute('data-date');
        var sl = this.getAttribute('data-slot');
        document.getElementById('calDetail').innerText = '✅ ' + dt + ' 可上課時段：' + sl;
      };
    }
  }

  renderCal();
})();
