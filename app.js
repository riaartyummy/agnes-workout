var rowsData = new Array();
var histData = new Array();

function loadAll() {
  var today = new Date().toISOString().split('T').at(0);
  var draft = null;
  try { draft = JSON.parse(localStorage.getItem('agnes_draft_v1')); } catch (e) {}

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

  try { histData = JSON.parse(localStorage.getItem('agnes_hist_v1')) || new Array(); } catch (e) { histData = new Array(); }
  renderRows();
  renderHist();
}

function getActivePillText(groupId) {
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
    focus: getActivePillText('gFocus'),
    energy: getActivePillText('gEnergy'),
    rows: rowsData
  };
  localStorage.setItem('agnes_draft_v1', JSON.stringify(draft));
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

function archiveRecord() {
  if (rowsData.length === 0 && !document.getElementById('cName').value.trim()) {
    return alert('請先填寫教練名稱或新增至少一筆動作再儲存喔！');
  }
  histData.unshift({
    uName: document.getElementById('uName').value || 'Agnes',
    cName: document.getElementById('cName').value || '教練',
    tDate: document.getElementById('tDate').value,
    tTime: document.getElementById('tTime').value,
    focus: getActivePillText('gFocus'),
    energy: getActivePillText('gEnergy'),
    rows: JSON.parse(JSON.stringify(rowsData))
  });
  localStorage.setItem('agnes_hist_v1', JSON.stringify(histData));
  rowsData = new Array();
  renderRows();
  autoSave();
  renderHist();
  alert('✅ 已儲存至下方歷史紀錄（不會覆蓋舊紀錄）！');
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
  localStorage.setItem('agnes_hist_v1', JSON.stringify(histData));
  renderHist();
}

loadAll();
if (mArr.length > 0) {
var mLine = document.createElement('div');
mLine.style.color = '#D93829';
var mNames = new Array();
for (var k = 0; k < mArr.length; k++) { mNames.push(mArr.at(k).name + mArr.at(k).score + '分'); }
mLine.innerText = '📌 痠痛：' + mNames.join('、');
card.appendChild(mLine);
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
localStorage.setItem('agnes_hist_v4', JSON.stringify(histData));
renderHist();
}
loadAll();
