var TARGET_EMAIL = 'riaart.yummy@gmail.com';
var rowsData = new Array();
var histData = new Array();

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
}

function getPillText(groupId) {
  var onBtn = document.getElementById(groupId).querySelector('.pill.on');
  return onBtn ? onBtn.innerText : '';
}

function restorePill(groupId, text) {
  if (!text) return;
  var list = document.getElementById(groupId).querySelectorAll('.pill');
  for (var i = 0; i < list.length; i++) {
    list.item(i).classList.toggle('on', list.item(i).innerText === text);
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

function sendToEmail() {
  var uName = document.getElementById('uName').value || 'Agnes';
  var cName = document.getElementById('cName').value || '未填寫';
  var tDate = document.getElementById('tDate').value;
  var tTime = document.getElementById('tTime').value;
  var focus = getPillText('gFocus');
  var energy = getPillText('gEnergy');

  var subject = '【重訓課表紀錄】' + uName + ' - ' + tDate + '（教練：' + cName + '）';
  var body = '學員：' + uName + '\n' +
             '指導教練：' + cName + '\n' +
             '訓練日期時間：' + tDate + ' ' + tTime + '\n' +
             '主攻項目：' + focus + '\n' +
             '課前體力：' + energy + '\n\n' +
             '【教練訓練課表明細】\n';

  if (rowsData.length === 0) {
    body += '（本次未填寫細項動作）\n';
  } else {
    for (var i = 0; i < rowsData.length; i++) {
      var r = rowsData.at(i);
      body += (i + 1) + '. [' + r.d + ' ' + r.p + '] ' + r.n + '｜' + r.r + '｜' + r.w + '\n';
    }
  }

  var mailtoUrl = 'mailto:' + encodeURIComponent(TARGET_EMAIL) +
                  '?subject=' + encodeURIComponent(subject) +
                  '&body=' + encodeURIComponent(body);
  window.location.href = mailtoUrl;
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
