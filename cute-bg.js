(function initCuteWeightliftingBg() {
  function mountBg() {
    if (document.getElementById('cuteBgLayer') || !document.body) return;

    var style = document.createElement('style');
    style.textContent =
      '.cute-bg-layer{position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden;opacity:0.45}' +
      '.cute-pet{position:absolute;animation:liftBounce 2.2s ease-in-out infinite}' +
      '.cute-pet.p1{top:5%;left:3%;width:90px;animation-delay:0s}' +
      '.cute-pet.p2{bottom:6%;right:3%;width:100px;animation-delay:0.8s}' +
      '.cute-pet.p3{top:45%;right:2%;width:55px;animation-delay:1.4s}' +
      '@keyframes liftBounce{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-10px) rotate(2deg)}}';
    document.head.appendChild(style);

    var bgLayer = document.createElement('div');
    bgLayer.id = 'cuteBgLayer';
    bgLayer.className = 'cute-bg-layer';
    bgLayer.innerHTML =
      /* 小熊舉大啞鈴 */
      '<svg class="cute-pet p1" viewBox="0 0 120 120">' +
        '<rect x="15" y="18" width="90" height="6" rx="3" fill="#555"/>' +
        '<rect x="10" y="10" width="10" height="22" rx="4" fill="#FF6B6B"/>' +
        '<rect x="100" y="10" width="10" height="22" rx="4" fill="#FF6B6B"/>' +
        '<circle cx="42" cy="48" r="10" fill="#C68B59"/><circle cx="78" cy="48" r="10" fill="#C68B59"/>' +
        '<circle cx="60" cy="68" r="24" fill="#D99B66"/>' +
        '<ellipse cx="60" cy="74" rx="10" ry="7" fill="#FFF3E0"/>' +
        '<circle cx="52" cy="64" r="2.8" fill="#222"/><circle cx="68" cy="64" r="2.8" fill="#222"/>' +
        '<circle cx="46" cy="71" r="4" fill="#FF8A80" opacity="0.7"/><circle cx="74" cy="71" r="4" fill="#FF8A80" opacity="0.7"/>' +
        '<path d="M36 56 Q28 35 30 22" stroke="#D99B66" stroke-width="8" stroke-linecap="round" fill="none"/>' +
        '<path d="M84 56 Q92 35 90 22" stroke="#D99B66" stroke-width="8" stroke-linecap="round" fill="none"/>' +
      '</svg>' +
      /* 兔兔舉紅蘿蔔槓鈴 */
      '<svg class="cute-pet p2" viewBox="0 0 120 120">' +
        '<rect x="12" y="24" width="96" height="5" rx="2.5" fill="#555"/>' +
        '<circle cx="16" cy="26.5" r="11" fill="#FFA726"/><circle cx="104" cy="26.5" r="11" fill="#FFA726"/>' +
        '<ellipse cx="48" cy="42" rx="6" ry="18" fill="#F8BBD0"/><ellipse cx="72" cy="42" rx="6" ry="18" fill="#F8BBD0"/>' +
        '<circle cx="60" cy="72" r="22" fill="#FFF" stroke="#E0E0E0" stroke-width="2"/>' +
        '<circle cx="52" cy="68" r="2.8" fill="#222"/><circle cx="68" cy="68" r="2.8" fill="#222"/>' +
        '<circle cx="45" cy="74" r="3.5" fill="#F48FB1"/><circle cx="75" cy="74" r="3.5" fill="#F48FB1"/>' +
        '<path d="M38 62 Q26 42 28 27" stroke="#FFF" stroke-width="7" stroke-linecap="round" fill="none"/>' +
        '<path d="M82 62 Q94 42 92 27" stroke="#FFF" stroke-width="7" stroke-linecap="round" fill="none"/>' +
      '</svg>' +
      /* 漂浮迷你壺鈴 */
      '<svg class="cute-pet p3" viewBox="0 0 80 80">' +
        '<path d="M26 30 C26 14, 54 14, 54 30" stroke="#184E3B" stroke-width="6" fill="none"/>' +
        '<circle cx="40" cy="48" r="20" fill="#F4A900"/>' +
        '<text x="40" y="53" text-anchor="middle" font-size="13" font-weight="bold" fill="#1E2421">16KG</text>' +
      '</svg>';

    document.body.appendChild(bgLayer);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountBg);
  } else {
    mountBg();
  }
})();
