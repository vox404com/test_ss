(function(){
'use strict';

function resolveWikiKey(raw){
    const q = String(raw || '').trim().toLowerCase().replace(/\s+/g, '');
    if (!q) return '';
    if (WIKI_DATA[q]) return q;
    if (WIKI_ALIASES[q]) return WIKI_ALIASES[q];
    if (q.includes('err0r') || q.includes('error') || q.includes('오류')) return 'errors';
    if (q.includes('브이즈') || q.includes('vees')) return 'vees';
    if (q.includes('복스') || q.includes('vox') || q.includes('v■x') || q.includes('빈센트')) return 'vox';
    if (q.includes('발렌티노') || q.includes('valentino')) return 'valentino';
    if (q.includes('벨벳') || q.includes('velvette')) return 'velvette';
    if (q.includes('보지테크') || q.includes('vogitek')) return 'vogitek';
    if (q.includes('바크') || q.includes('vark')) return 'vark';
    if (q.includes('공허') || q.includes('void')) return 'void';
    if (q.includes('펜타그램') || q.includes('pentagram')) return 'pentagram';
    return '';
  }

  function renderWikiWaiting(){
    if (!wikiResult) return;
    wikiResult.innerHTML = `
      <div class="wiki-waiting error-waiting">
        <strong>Voxpedia 검색 대기 중.</strong>
        <p>좌측 검색창에 이름을 입력하면 관련 정보가 표시됩니다.</p>
        <p>검색 가능 항목: <span class="mono">????</span></p>
        <p class="wiki-wait-note">※ □부 결■■ R□□ R■□T■ 오염 ■■를 □쳐 출□■니다.</p>
      </div>`;
  }

  function renderWiki(key=''){
    if (!wikiResult) return;
    const resolved = resolveWikiKey(key);
    if (!resolved){
      renderWikiWaiting();
      return;
    }
    const item = WIKI_DATA[resolved];
    if (!item){
      const registered = Object.keys(WIKI_DATA).join(' / ');
      wikiResult.innerHTML = `<div class="search-empty"><strong>검색 결과 없음.</strong><br>등록된 항목은 <span class="mono">${escapeHtml(registered)}</span> 입니다.</div>`;
      return;
    }

    if (wikiSearchInput) wikiSearchInput.value = resolved;

    const rows = item.rows.map(([k, v]) => `<dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd>`).join('');
    const paragraphs = item.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('') + (item.emphasis ? `<p><strong><em>${escapeHtml(item.emphasis)}</em></strong></p>` : '');
    const members = Array.isArray(item.members) && item.members.length ? item.members.map(line => `<div>${escapeHtml(line)}</div>`).join('') : '';

    wikiResult.innerHTML = `
      <div class="wiki">
        <aside class="wiki-left">
          <div class="wiki-image">
            <img src="${item.img}" alt="${escapeHtml(item.nameKo)}" onerror="assetFail(this)" loading="lazy" decoding="async">
            <div class="fallback">${resolved === 'void' ? '' : escapeHtml(item.nameKo)}</div>
          </div>
          <div>
            <div class="name-ko">${escapeHtml(item.nameKo)}</div>
            <div class="name-en">${escapeHtml(item.nameEn)}</div>
          </div>
        </aside>
        <section class="wiki-right">
          <div class="wiki-right-top">
            <dl class="profile-grid">${rows}</dl>
          </div>
          <div class="wiki-right-bottom wiki-entry-copy">
            ${paragraphs}
            ${members ? `<div class="wiki-member-box">${members}</div>` : ''}
          </div>
        </section>
      </div>`;
  }

  function searchWiki(){
    const key = resolveWikiKey(wikiSearchInput ? wikiSearchInput.value : '');
    if (!key){
      renderWikiWaiting();
      return;
    }
    renderWiki(key);
  }

  window.renderWikiWaiting = renderWikiWaiting;
  window.renderWiki = renderWiki;
  window.searchWiki = searchWiki;
  Object.assign(window.VoxtekError || (window.VoxtekError = {}), {
    wiki: { renderWikiWaiting, renderWiki, searchWiki }
  });
})();
