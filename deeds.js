// ★ 1. 跑馬燈輪播文字（放大字體從右至左滑出，所有教練打開都看得到）
var MARQUEE_NEWS = '✨ 12/24 高位下拉：發現上斜方肌容易聳肩緊繃，經教練引導肩胛下壓與啟動節奏，已大幅改善背部發力感！';

// ★ 2. 教練表現事蹟條文清單（未來只要照格式往下新增一行即可）
var COACH_DEEDS = new Array(
  '1. 12/20 槓鈴臀推：發現下背容易代償，調整骨盆後傾與視線角度後，已成功改善並精準啟動臀部。',
  '2. 12/24 高位下拉：發現上斜方肌容易聳肩緊繃，經教練引導肩胛下壓與啟動節奏，已大幅改善背部發力感。'
);

(function renderCoachDeeds() {
  var cover = document.getElementById('coverScreen');
  if (!cover) return;

  var style = document.createElement('style');
  style.textContent =
    '@keyframes scrollDeeds { 0% { transform: translateX(0%); } 100% { transform: translateX(-100%); } }' +
    '.deed-mq-box { background:#1E2421; border:2.5px solid #D93829; border-radius:10px; padding:10px 0; margin-bottom:12px; overflow:hidden; box-shadow:3px 3px 0 #184E3B; }' +
    '.deed-mq-hd { padding:0 12px 6px; font-size:0.82rem; font-weight:bold; color:#F4A900; border-bottom:1px dashed rgba(244,169,0,0.4); margin-bottom:8px; }' +
    '.deed-mq-view { overflow:hidden; white-space:nowrap; }' +
    '.deed-mq-track { display:inline-block; padding-left:100%; animation:scrollDeeds 20s linear infinite; }' +
    '.deed-mq-track:hover, .deed-mq-track:active { animation-play-state:paused; }' +
    '.deed-mq-txt { font-size:1.15rem; font-weight:900; color:#FFF8E7; }' +
    '.deed-list-sec { background:#FFF8E7; border:2px solid #D93829; border-radius:10px; padding:11px 12px; margin-bottom:11px; }' +
    '.deed-list-hd { font-weight:bold; font-size:0.94rem; color:#D93829; margin-bottom:7px; }' +
    '.deed-item { background:#FFF; border-left:4px solid #D93829; padding:6px 8px; margin-bottom:6px; border-radius:4px; font-size:0.84rem; font-weight:bold; line-height:1.55; color:#1E2421; }';
  document.head.appendChild(style);

  // 建立跑馬燈區塊並插入封面最上方
  var mqBox = document.createElement('div');
  mqBox.className = 'deed-mq-box';
  mqBox.innerHTML =
    '<div class="deed-mq-hd">📢 最新教練協助改善跑馬燈（按住可暫停）</div>' +
    '<div class="deed-mq-view"><div class="deed-mq-track"><span class="deed-mq-txt">' + MARQUEE_NEWS + '</span></div></div>';
  cover.insertBefore(mqBox, cover.firstChild);

  // 建立條文式事蹟區塊並插入進入按鈕上方
  var sec = document.createElement('div');
  sec.className = 'deed-list-sec s3';
  var html = '<div class="deed-list-hd">🏆 四、教練協助改善事蹟紀錄</div>';
  for (var i = 0; i < COACH_DEEDS.length; i++) {
    html += '<div class="deed-item">' + COACH_DEEDS.at(i) + '</div>';
  }
  sec.innerHTML = html;

  var enterBtn = cover.querySelector('.enter-btn');
  if (enterBtn) {
    cover.insertBefore(sec, enterBtn);
  } else {
    cover.appendChild(sec);
  }
})();

