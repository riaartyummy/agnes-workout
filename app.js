var WEB3_KEY = 'de12375a-179e-4e63-880d-281cbcecb452';
var rowsData = new Array();
var histData = new Array();

function runCoverAnim() {
  var msg = '📋 歡迎來到 Agnes 訓練檔案，請教練先閱讀以下目標與需求...';
  var box = document.getElementById('typeText');
  if (!box) return;
  box.innerText = '';
  var idx = 0;
  var timer = setInterval(function() {
    box.innerText += msg.charAt(idx);
    idx++;
    if (idx >= msg.length) clearInterval(timer);
  }, 35);

  setTimeout(function() { document.getElementById('cStep1').classList.add('show'); }, 250);
  setTimeout(function() { document.getElementById('cStep2').classList.add('show'); }, 750);
  setTimeout(function() { document.getElementById('cStep3').classList.add('show'); }, 1250);
  setTimeout(function() { document.getElementById('cStep4').classList.add('show'); }, 1750);
}

function openWorkoutForm() {
  document.getElementById('coverScreen').style.display = 'none';
  var app = document.getElementById('mainApp');
  app.style.display = 'block';
  app.style.animation = 'popIn 0.5s ease forwards';
  window.scrollTo(0, 0);
}

function showCoverAgain() {
  document.getElementById('mainApp').style.display = 'none';
  document.getElementById('coverScreen').style.display = 'block';
  document.getElementById('cStep1').classList.remove('show');
  document.getElementById('cStep2').classList.remove('show');
  document.getElementById('cStep3').classList.remove('show');
  document.getElementById('cStep4').classList.remove('show');
  runCoverAnim();
}

function loadAll() {
  var today = new Date().toISOString().split('T').at(0);
  var draft = null;
  try { draft = JSON.parse(localStorage.getItem('agnes_draft_clean')); } catch (e) {}

  if (draft) {
    document.getElementById('uName').value = draft.uName || 'Agnes';
    document.getElementById('cName').value = draft.cName || '';
    document.getElementById('tDate').value = draft.tDate || today;
    document.getElementById('exD').value = draft.tDate || today;
    document.getElementById('tTime').value = draft.tTime || '';
    restorePill('gFocus', draft.focus);
    restorePill('gEnergy', draft.energy);
    rowsData = draft.rows || new Array();
  } else {
    document.getElementById('tDate').value = today;
    document.getElementById('exD').value = today;
    document.getElementById('tTime').value = new Date().toTimeString().slice(0, 5);
  }

  try { histData = JSON.parse(localStorage.getItem('agnes_hist_clean')) || new Array(); } catch (e) { histData = new Array(); }
  renderRows();
  renderHist();
  runCoverAnim();
}

function getPillText(groupId) {
  var onBtns = document.getElementById(groupId).querySelectorAll('.pill.on');
  if (onBtns.length === 0) return '未選擇';
  var arr = new Array();
  for (var i = 0; i < onBtns.length; i++) {
    arr.push(onBtns.item(i).innerText);
  }
  return arr.join('、');
}

function restorePill(groupId, text) {
  if (!text) return;
  var list = document.getElementById(groupId).querySelectorAll('.pill');
  if (groupId === 'gFocus') {
    var parts = text.split('、');
    for (var i = 0; i < list.length; i++) {
      var btnText = list.item(i).innerText;
      list.item(i).classList.toggle('on', parts.indexOf(btnText) !== -1);
    }
  } else {
    for (var j = 0; j < list.length; j++) {
      list.item(j).classList.toggle('on', list.item(j).innerText === text);
    }
  }
}

function autoSave() {
  var draft = {
    uName: document.getElementById('uName').value,
    cName: document.getElementById('cName').value,
    tDate: document.getElementById('tDate').value,
    tTime: document.getElementById('tTime').value,
    focus: getPillText('gFocus'),
    energy: getPillText('gEnergy'),
    rows: rowsData
  };
  localStorage.setItem('agnes_draft_clean', JSON.stringify(draft));
}

function toggleFocus(btn) {
  btn.classList.toggle('on');
  autoSave();
}

function setPill(btn, groupId) {
  var list = document.getElementById(groupId).querySelectorAll('.pill');
  for (var i = 0; i < list.length; i++) { list.item(i).classList.remove('on'); }
  btn.classList.add('on');
  autoSave();
}

function addRow() {
  var n = document.getElementById('exN').value.trim();
  if (!n) return alert('請輸入動作名稱');
  rowsData.push({
    d: document.getElementById('exD').value,
    p: document.getElementById('exP').value,
    n: n,
    r: document.getElementById('exR').value || '-',
    w: document.getElementById('exW').value || '-'
  });
  document.getElementById('exN').value = '';
  document.getElementById('exR').value = '';
  document.getElementById('exW').value = '';
  renderRows();
  autoSave();
}

function delRow(idx) {
  rowsData.splice(idx, 1);
  renderRows();
  autoSave();
}

function renderRows() {
  var tb = document.getElementById('tb');
  tb.innerHTML = '';
  for (var i = 0; i < rowsData.length; i++) {
    var item = rowsData.at(i);
    var tr = document.createElement('tr');
    var cells = new Array(item.d, item.p, item.n, item.r, item.w);
    for (var c = 0; c < cells.length; c++) {
      var td = document.createElement('td');
      td.innerText = cells.at(c);
      tr.appendChild(td);
    }
    var tdDel = document.createElement('td');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.innerText = '✕';
    btn.setAttribute('onclick', 'delRow(' + i + ')');
    tdDel.appendChild(btn);
    tr.appendChild(tdDel);
    tb.appendChild(tr);
  }
}

function formatRecordText(rec) {
  var txt = '學員：' + (rec.uName || 'Agnes') + '\n' +
            '指導教練：' + (rec.cName || '未填寫') + '\n' +
            '訓練日期時間：' + rec.tDate + ' ' + rec.tTime + '\n' +
            '主攻項目：' + rec.focus + '\n' +
            '課前體力：' + (rec.energy || '未填寫') + '\n' +
            '【訓練課表明細】\n';
  if (!rec.rows || rec.rows.length === 0) {
    txt += '（無細項動作）\n';
  } else {
    for (var i = 0; i < rec.rows.length; i++) {
      var r = rec.rows.at(i);
      txt += (i + 1) + '. [' + r.d + ' ' + r.p + '] ' + r.n + '｜' + r.r + '｜' + r.w + '\n';
    }
  }
  return txt;
}

function sendViaWeb3(subject, bodyText, btnEl) {
  var oldLabel = btnEl ? btnEl.innerText : '';
  if (btnEl) {
    btnEl.innerText = '⏳ 正在直接送出至 Agnes 信箱...';
    btnEl.disabled = true;
  }

  var s = String.fromCharCode(47);
  var d = String.fromCharCode(46);
  var endpoint = 'https:' + s + s + 'api' + d + 'web3forms' + d + 'com' + s + 'submit';

  fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify({
      access_key: WEB3_KEY,
      subject: subject,
      from_name: 'Agnes 舉鐵遊樂園',
      message: bodyText
    })
  })
  .then(function(res) { return res.json(); })
  .then(function(data) {
    if (btnEl) {
      btnEl.innerText = oldLabel;
      btnEl.disabled = false;
    }
    if (data.success) {
      alert('✅ 已成功寄出到 Agnes 的信箱（riaart.yummy@gmail.com）！');
    } else {
      alert('⚠️ 傳送失敗：' + (data.message || '請稍後再試'));
    }
  })
  .catch(function() {
    if (btnEl) {
      btnEl.innerText = oldLabel;
      btnEl.disabled = false;
    }
    alert('❌ 網路連線異常，請確認網路暢通後重試。');
  });
}

function sendCurrentToEmail() {
  var rec = {
    uName: document.getElementById('uName').value || 'Agnes',
    cName: document.getElementById('cName').value || '未填寫',
    tDate: document.getElementById('tDate').value,
    tTime: document.getElementById('tTime').value,
    focus: getPillText('gFocus'),
    energy: getPillText('gEnergy'),
    rows: rowsData
  };
  var subject = '【重訓課表紀錄】' + rec.uName + ' - ' + rec.tDate + '（教練：' + rec.cName + '）';
  var btn = document.querySelector('.btn-blue');
  sendViaWeb3(subject, formatRecordText(rec), btn);
}

function sendHistItemToEmail(i) {
  var rec = histData.at(i);
  if (!rec) return;
  var subject = '【重訓歷史紀錄】' + rec.uName + ' - ' + rec.tDate + '（教練：' + rec.cName + '）';
  sendViaWeb3(subject, formatRecordText(rec), null);
}

function sendAllHistToEmail() {
  if (histData.length === 0) return alert('目前沒有已儲存的歷史紀錄可以寄出喔！');
  var subject = '【重訓全部歷史紀錄彙整】Agnes（共 ' + histData.length + ' 筆）';
  var allBody = '以下為本機儲存的全部重訓紀錄彙整（共 ' + histData.length + ' 筆）：\n\n';
  for (var i = 0; i < histData.length; i++) {
    allBody += '==============================\n';
    allBody += '第 ' + (i + 1) + ' 筆紀錄\n';
    allBody += formatRecordText(histData.at(i)) + '\n';
  }
  sendViaWeb3(subject, allBody, null);
}

function archiveRecord() {
  if (rowsData.length === 0 && !document.getElementById('cName').value.trim()) {
    return alert('請先填寫教練名稱或新增至少一筆動作再儲存喔！');
  }
  histData.unshift({
    uName: document.getElementById('uName').value || 'Agnes',
    cName: document.getElementById('cName').value || '教練',
    tDate: document.getElementById('tDate').value,
    tTime: document.getElementById('tTime').value,
    focus: getPillText('gFocus'),
    energy: getPillText('gEnergy'),
    rows: JSON.parse(JSON.stringify(rowsData))
  });
  localStorage.setItem('agnes_hist_clean', JSON.stringify(histData));
  rowsData = new Array();
  renderRows();
  autoSave();
  renderHist();
  alert('✅ 已安全儲存至下方歷史紀錄，並為你準備好新表單！');
}

function renderHist() {
  document.getElementById('hCount').innerText = histData.length + ' 筆';
  var box = document.getElementById('hList');
  box.innerHTML = '';
  if (histData.length === 0) {
    box.innerText = '目前尚無已儲存的歷史紀錄';
    return;
  }
  for (var i = 0; i < histData.length; i++) {
    var h = histData.at(i);
    var card = document.createElement('div');
    card.className = 'hist-box';
    var title = document.createElement('div');
    title.style.fontWeight = 'bold';
    title.innerText = '📅 ' + h.tDate + ' ' + h.tTime + '｜' + h.focus + '（教練：' + h.cName + '）';
    card.appendChild(title);

    for (var j = 0; j < h.rows.length; j++) {
      var r = h.rows.at(j);
      var line = document.createElement('div');
      line.innerText = '• [' + r.p + '] ' + r.n + '：' + r.r + ' / ' + r.w;
      card.appendChild(line);
    }

    var sendBtn = document.createElement('button');
    sendBtn.type = 'button';
    sendBtn.className = 'btn-sm btn-sm-blue';
sendBtn.innerText = '🚀 直接送出此筆給 Agnes';
sendBtn.setAttribute('onclick', 'sendHistItemToEmail(' + i + ')');
card.appendChild(sendBtn);

var delBtn = document.createElement('button');
delBtn.type = 'button';
delBtn.className = 'btn-sm';
delBtn.innerText = '🗑️ 刪除';
delBtn.setAttribute('onclick', 'delHist(' + i + ')');
card.appendChild(delBtn);

box.appendChild(card);
}
}

function delHist(i) {
if (!confirm('確定要刪除這筆紀錄嗎？')) return;
histData.splice(i, 1);
localStorage.setItem('agnes_hist_clean', JSON.stringify(histData));
renderHist();
}

loadAll();

