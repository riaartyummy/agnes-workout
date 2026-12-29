// ★ 1. 開放約課的日期與時段（純時間格式，顯示紅框黃底）
var AVAILABLE_SLOTS = {

};



// ★ 2. 已預約教練或休假紀錄（有教練名字顯示「綠底綠框」；寫「休假」顯示灰底無刪除線）
var BOOKED_SLOTS = {
  "2027-01-01": "休假",
  "2027-01-02": "休假",
  "2027-01-03": "休假",
  "2027-01-09": "Jim  19:00",
  "2027-01-16": "Jim  19:00",
  "2027-01-23": "Jim  19:00",
  "2027-01-30": "Jim  18:30",
  "2027-01-24": "Ken  11:00",
  "2027-01-17": "Ken  11:00"
};


(function initScheduleCalendar() {
  var cover = document.getElementById('coverScreen');
  if (!cover) return;

  var style = document.createElement('style');
  style.textContent =
    '.cal-sec{background:#FFF8E7;border:2px solid #184E3B;border-radius:10px;padding:11px 10px;margin-bottom:11px}' +
    '.cal-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:4px}' +
    '.cal-title{font-weight:bold;font-size:0.95rem;color:#184E3B}' +
    '.cal-nav{display:flex;align-items:center;gap:5px}' +
    '.cal-btn{background:#184E3B;color:#FFF;border:1.5px solid #1E2421;border-radius:6px;padding:3px 8px;font-weight:bold;cursor:pointer;font-size:0.8rem}' +
    '.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}' +
    '.cal-wk{font-size:0.75rem;font-weight:bold;color:#FFF;background:#184E3B;padding:4px 0;border-radius:4px}' +
    '.cal-day{background:#FFF;border:1.5px solid #CCC;border-radius:6px;min-height:58px;padding:3px 2px;font-size:0.78rem;font-weight:bold;color:#888;display:flex;flex-direction:column;justify-content:flex-start}' +
    '.cal-day.empty{background:transparent;border:none}' +
    '.cal-day.ok{background:#FFFDF0;border:2px solid #D93829;color:#1E2421;cursor:pointer;box-shadow:1px 1px 0 #1E2421}' +
    '.cal-day.ok.picked{background:#F4A900;border-color:#1E2421}' +
    '.cal-day.booked{background:#E5E5E5;border:1.5px solid #999;color:#777;cursor:not-allowed}' +
    '.cal-day.coach-ok{background:#E6F5EC;border:2px solid #184E3B;color:#184E3B;cursor:default;box-shadow:1px 1px 0 #184E3B}' +
    '.cal-num{font-size:0.82rem;margin-bottom:2px}' +
    '.cal-day.ok .cal-num{color:#D93829;font-weight:900}' +
    '.cal-day.coach-ok .cal-num{color:#184E3B;font-weight:900}' +
    '.cal-tag{background:#F4A900;color:#1E2421;font-size:0.65rem;line-height:1.2;padding:2px;border-radius:4px;word-break:break-all}' +
    '.cal-tag.bk{background:#888;color:#FFF}' +
    '.cal-tag.ck{background:#184E3B;color:#FFF;white-space:pre-line}' +
    '.cal-detail{margin-top:8px;background:#1E2421;color:#F4A900;padding:7px 10px;border-radius:6px;font-size:0.82rem;font-weight:bold;text-align:center}' +
    '.book-box{display:none;margin-top:10px;background:#FFF;border:2px solid #D93829;border-radius:10px;padding:10px}' +
    '.book-hd{font-weight:bold;font-size:0.88rem;color:#D93829;margin-bottom:8px}' +
    '.book-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}' +
    '.book-btn{width:100%;padding:10px;background:#1D5B8C;color:#FFF;border:2px solid #1E2421;border-radius:8px;font-weight:bold;font-size:0.9rem;cursor:pointer}' +
    '.mgr-box{display:none;margin-top:10px;background:#FFF;border:2px dashed #184E3B;border-radius:10px;padding:10px;font-size:0.82rem}';
  document.head.appendChild(style);

  var sec = document.createElement('div');
  sec.className = 'cal-sec s3';
  var enterBtn = cover.querySelector('.enter-btn');
  if (enterBtn) { cover.insertBefore(sec, enterBtn); } else { cover.appendChild(sec); }

  var localBooked = {};
  try { localBooked = JSON.parse(localStorage.getItem('agnes_local_booked')) || {}; } catch (e) {}

  var now = new Date();
  var curY = now.getFullYear();
  var curM = now.getMonth();

  var allDates = Object.keys(AVAILABLE_SLOTS).concat(Object.keys(BOOKED_SLOTS), Object.keys(localBooked));
  if (allDates.length > 0) {
    allDates.sort();
    var latestParts = allDates.at(-1).split('-');
    if (latestParts.length >= 2) {
      curY = parseInt(latestParts.at(0), 10);
      curM = parseInt(latestParts.at(1), 10) - 1;
    }
  }

  var selectedDate = '';
  var selectedSlot = '';

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function isPureTime(str) {
    return /^[0-9\s:：\-~～\/、,.]+$/.test(str);
  }

  // 將名字與時間之間的空格轉為換行 
  function formatTagText(str) 
  { return str.replace(/\s+/, '\n'); 
  } 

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
          '<button type="button" class="cal-btn" style="background:#F4A900;color:#1E2421;" id="calMgrBtn">⚙️ 更新</button>' +
        '</div>' +
      '</div>' +
      '<div class="cal-grid">' +
        '<div class="cal-wk">日</div><div class="cal-wk">一</div><div class="cal-wk">二</div>' +
        '<div class="cal-wk">三</div><div class="cal-wk">四</div><div class="cal-wk">五</div><div class="cal-wk">六</div>';

    for (var e = 0; e < firstDay; e++) { html += '<div class="cal-day empty"></div>'; }

    for (var d = 1; d <= daysInMonth; d++) {
      var dateStr = curY + '-' + pad(curM + 1) + '-' + pad(d);
      var bookedInfo = BOOKED_SLOTS[dateStr] || localBooked[dateStr];
      var slot = AVAILABLE_SLOTS[dateStr];

      if (bookedInfo) {
        var isRestOnly = (bookedInfo === '休假');
        var boxCls = isRestOnly ? 'cal-day booked' : 'cal-day coach-ok';
        var tagCls = isRestOnly ? 'cal-tag bk' : 'cal-tag ck';
        var dispTxt = isRestOnly ? bookedInfo : formatTagText(bookedInfo);
        html += '<div class="' + boxCls + '"><div class="cal-num">' + d + '</div><div class="' + tagCls + '">' + dispTxt + '</div></div>';

      } else if (slot) {
        if (!isPureTime(slot)) {
          html += '<div class="cal-day coach-ok"><div class="cal-num">' + d + '</div><div class="cal-tag ck">' + slot + '</div></div>';
        } else {
          html += '<div class="cal-day ok" data-date="' + dateStr + '" data-slot="' + slot + '"><div class="cal-num">' + d + '</div><div class="cal-tag">' + slot + '</div></div>';
        }
      } else {
        html += '<div class="cal-day"><div class="cal-num">' + d + '</div></div>';
      }
    }

    html += '</div>' +
      '<div class="cal-detail" id="calDetail">👆 點選紅框日期約課（綠框代表已排定教練，灰底代表休假）</div>' +
      '<div class="book-box" id="bookBox">' +
        '<div class="book-hd" id="bookTitle">📌 預約日期</div>' +
        '<div class="book-grid">' +
          '<div><label>指導教練名字</label><input id="bkCoach" placeholder="請輸入教練名字"></div>' +
          '<div><label>確認上課時間</label><input id="bkTime" placeholder="如：19:00-20:00"></div>' +
        '</div>' +
        '<button type="button" class="book-btn" id="bkSendBtn">✉️ 確認約課並直接通知 Agnes</button>' +
      '</div>' +
      '<div class="mgr-box" id="mgrBox">' +
        '<div style="font-weight:bold;color:#184E3B;margin-bottom:6px;">⚙️ Agnes後台使用</div>' +
        '<div class="book-grid">' +
          '<div><label>選擇日期</label><input type="date" id="mgDate"></div>' +
          '<div><label>時段 / 教練 / 休假</label><input id="mgVal" placeholder="如：Jim 19:00 或 休假"></div>' +
        '</div>' +
        '<button type="button" class="btn-sm" style="background:#184E3B;color:#FFF;" id="mgAddBtn">➕ 加入清單並產生設定碼</button>' +
        '<textarea id="mgOut" style="width:100%;height:95px;margin-top:6px;font-size:0.75rem;border-radius:6px;padding:6px;" readonly></textarea>' +
      '</div>';
    sec.innerHTML = html;

    document.getElementById('calPrev').onclick = function() { curM--; if (curM < 0) { curM = 11; curY--; } renderCal(); };
    document.getElementById('calNext').onclick = function() { curM++; if (curM > 11) { curM = 0; curY++; } renderCal(); };
    document.getElementById('calMgrBtn').onclick = function() {
      var mb = document.getElementById('mgrBox');
      mb.style.display = mb.style.display === 'block' ? 'none' : 'block';
      genCode();
    };

    function genCode() {
      document.getElementById('mgOut').value =
        'var AVAILABLE_SLOTS = ' + JSON.stringify(AVAILABLE_SLOTS, null, 2) + ';\n\n' +
        'var BOOKED_SLOTS = ' + JSON.stringify(BOOKED_SLOTS, null, 2) + ';';
    }

    document.getElementById('mgAddBtn').onclick = function() {
      var dt = document.getElementById('mgDate').value;
      var val = document.getElementById('mgVal').value.trim();
      if (!dt || !val) return alert('請選擇日期並輸入時段、教練名字或「休假」');
      if (isPureTime(val)) {
        delete BOOKED_SLOTS[dt];
        AVAILABLE_SLOTS[dt] = val;
      } else {
        delete AVAILABLE_SLOTS[dt];
        BOOKED_SLOTS[dt] = val;
      }
      renderCal();
      document.getElementById('mgrBox').style.display = 'block';
      genCode();
      alert('✅ Agnes後台使用');
    };

    var okCells = sec.querySelectorAll('.cal-day.ok');
    for (var i = 0; i < okCells.length; i++) {
      okCells.item(i).onclick = function() {
        for (var j = 0; j < okCells.length; j++) { okCells.item(j).classList.remove('picked'); }
        this.classList.add('picked');
        selectedDate = this.getAttribute('data-date');
        selectedSlot = this.getAttribute('data-slot');
        document.getElementById('calDetail').innerText = '✅ 已選擇 ' + selectedDate + '（開放時段：' + selectedSlot + '）';
        document.getElementById('bookTitle').innerText = '📌 預約上課：' + selectedDate + '（開放：' + selectedSlot + '）';
        document.getElementById('bkTime').value = selectedSlot;
        document.getElementById('bookBox').style.display = 'block';
      };
    }

    document.getElementById('bkSendBtn').onclick = function() {
      var coach = document.getElementById('bkCoach').value.trim();
      var timeVal = document.getElementById('bkTime').value.trim();
      if (!selectedDate) return alert('請先在上方月曆點選一個可上課日期喔！');
      if (!coach) return alert('請輸入教練名字！');
      if (!timeVal) return alert('請輸入確認上課時間！');

      var subject = '【課程預約通知】' + selectedDate + ' ' + timeVal + '（教練：' + coach + '）';
      var msgBody = '學員：Agnes\n指導教練：' + coach + '\n預約日期：' + selectedDate + '\n確認上課時間：' + timeVal + '\n（原開放時段：' + selectedSlot + '）';

      if (typeof sendViaWeb3 === 'function') {
        sendViaWeb3(subject, msgBody, this);
        localBooked[selectedDate] = coach + ' ' + timeVal;
        localStorage.setItem('agnes_local_booked', JSON.stringify(localBooked));
setTimeout(function() { renderCal(); }, 600);
} else {
alert('⚠️ 系統尚未載入完成，請重新整理網頁後再試！');
}
};
}

renderCal();
})();

