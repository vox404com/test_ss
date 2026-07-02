(function(){
'use strict';

function isMobileView(){
    return window.matchMedia('(max-width:720px)').matches;
  }

  function resetDespairMobileView(){
    if (despairWindow) despairWindow.classList.remove('despair-mobile-reading');
  }

  function showDespairReaderOnMobile(){
    if (despairWindow && isMobileView()) despairWindow.classList.add('despair-mobile-reading');
  }

  function renderDespairBlank(){
    currentDespairIndex = -1;
    if (despairPageLabel) despairPageLabel.textContent = 'PAGE SELECT';
    if (despairTitle) despairTitle.textContent = '목록에서 페이지를 선택하세요.';
    if (despairText) despairText.innerHTML = '<p>좌측 목록에서 기록을 선택하시면 서사가 출력됩니다.</p>';
    $$('.despair-chapter').forEach(btn => btn.classList.remove('active'));
  }

  function renderDespairStory(index){
    const item = DESPAIR_STORIES[index];
    if (!item) return;
    currentDespairIndex = index;
    showDespairReaderOnMobile();

    $$('.despair-chapter').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.despairIndex) === index);
    });

    if (despairPageLabel) despairPageLabel.textContent = item.label;
    if (despairTitle) despairTitle.textContent = `${item.label} : ${item.title}`;

    if (!despairText) return;

    if (!item.body){
      despairText.innerHTML = '<div class="despair-unwritten">아직 작성되지 않은 페이지입니다.</div>';
      return;
    }

    const blocks = String(item.body)
      .split(/\n\s*\n/g)
      .map(part => part.trim())
      .filter(Boolean);

    despairText.innerHTML = blocks.map(part => {
      const safe = escapeHtml(part).replace(/\n/g, '<br>');
      return `<p>${safe}</p>`;
    }).join('');
    despairText.scrollTop = 0;
  }

  function stepDespairStory(direction){
    let next = currentDespairIndex;
    if (next < 0) next = direction > 0 ? 0 : DESPAIR_STORIES.length - 1;
    else next = (next + direction + DESPAIR_STORIES.length) % DESPAIR_STORIES.length;
    renderDespairStory(next);
  }

  window.isMobileView = isMobileView;
  window.resetDespairMobileView = resetDespairMobileView;
  window.renderDespairBlank = renderDespairBlank;
  window.renderDespairStory = renderDespairStory;
  window.stepDespairStory = stepDespairStory;
  Object.assign(window.VoxtekError || (window.VoxtekError = {}), {
    despair: { isMobileView, resetDespairMobileView, renderDespairBlank, renderDespairStory, stepDespairStory }
  });
})();
