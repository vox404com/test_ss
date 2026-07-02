(function(){
'use strict';

function renderErrorsText(text){
    const safe = escapeHtml(text || '').replace(/&#39;/g, "'");
    return safe
      .replace(/(@[A-Za-z0-9_]+)/g, '<span class="errors-mention">$1</span>')
      .replace(/(^|\s)(#[A-Za-z0-9가-힣_]+)/g, '$1<span class="errors-hashtag">$2</span>')
      .replace(/\n/g, '<br>');
  }

  function renderErrorsComments(item){
    if (!errorsCommentsPanel) return;
    const list = (item.comments && item.comments[currentErrorsLang]) || [];
    errorsCommentsPanel.classList.toggle('hidden', !errorsCommentsOpen);
    if (!errorsCommentsOpen) {
      errorsCommentsPanel.innerHTML = '';
      return;
    }
    if (!list.length){
      errorsCommentsPanel.innerHTML = '<div class="errors-comment-empty">표시할 댓글 데이터가 없습니다.</div>';
      return;
    }
    errorsCommentsPanel.innerHTML = list.map(comment => {
      const cls = comment.type === 'reply' ? 'errors-comment is-reply' : 'errors-comment';
      return `<div class="${cls}"><strong>${escapeHtml(comment.user || '')}</strong> <span>${renderErrorsText(comment.text || '')}</span></div>`;
    }).join('');
  }

  function renderErrorsAlbum(){
    if (!errorsImage || !errorsIndexLabel || !ERROR_ALBUM.length) return;
    const item = ERROR_ALBUM[currentErrorAlbumIndex];
    errorsImage.src = item.src;
    errorsImage.alt = item.label;
    if (errorsFallback) {
      errorsFallback.textContent = item.label;
      errorsFallback.style.display = 'none';
    }
    errorsImage.style.display = 'block';
    errorsIndexLabel.textContent = `${item.label} / ${ERROR_ALBUM.length}`;
    if (errorsCaption) {
      errorsCaption.innerHTML = currentErrorsLang === 'en'
        ? renderErrorsText(item.en || 'This is English text.')
        : renderErrorsText(item.ko || '이것은 한국어로 쓴 텍스트입니다.');
    }
    if (errorsLangToggle) {
      errorsLangToggle.textContent = currentErrorsLang === 'en' ? 'KR' : 'EN';
      errorsLangToggle.setAttribute('aria-label', currentErrorsLang === 'en' ? '한국어로 보기' : '영어 원문 보기');
    }
    if (errorsAvatar) {
      errorsAvatar.src = item.avatar || 'vel_in.png';
      errorsAvatar.style.display = 'block';
    }
    if (errorsAvatarFallback) {
      window.__errorsAvatarFallback = errorsAvatarFallback;
      errorsAvatarFallback.textContent = item.avatarFallback || '?';
      errorsAvatarFallback.style.display = 'none';
    }
    if (errorsAccountId) errorsAccountId.textContent = item.account || 'radvelvetcakes';
    if (errorsCaptionUser) errorsCaptionUser.textContent = item.account || 'radvelvetcakes';
    if (errorsLikeCount) errorsLikeCount.textContent = Number(item.likes || 25241).toLocaleString('en-US');
    if (errorsCommentButton) {
      const count = Number(item.commentsCount || 304).toLocaleString('en-US');
      errorsCommentButton.textContent = currentErrorsLang === 'en'
        ? (errorsCommentsOpen ? 'Hide comments' : `View all ${count} comments`)
        : (errorsCommentsOpen ? '댓글 접기' : `댓글 ${count}개 모두 보기`);
    }
    renderErrorsComments(item);
  }

  function toggleErrorsComments(){
    errorsCommentsOpen = !errorsCommentsOpen;
    renderErrorsAlbum();
  }

  function toggleErrorsLanguage(){
    currentErrorsLang = currentErrorsLang === 'ko' ? 'en' : 'ko';
    renderErrorsAlbum();
  }

  function stepErrorsAlbum(direction){
    if (!ERROR_ALBUM.length) return;
    currentErrorAlbumIndex = (currentErrorAlbumIndex + direction + ERROR_ALBUM.length) % ERROR_ALBUM.length;
    errorsCommentsOpen = false;
    renderErrorsAlbum();
    renderDespairBlank();
    renderWikiWaiting();
  }

  function handleErrorsAlbumKey(event){
    const errorsWin = document.getElementById('window-errors');
    if (!errorsWin || errorsWin.classList.contains('hidden')) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepErrorsAlbum(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepErrorsAlbum(1);
    }
  }

  window.renderErrorsAlbum = renderErrorsAlbum;
  window.toggleErrorsComments = toggleErrorsComments;
  window.toggleErrorsLanguage = toggleErrorsLanguage;
  window.stepErrorsAlbum = stepErrorsAlbum;
  window.handleErrorsAlbumKey = handleErrorsAlbumKey;
  Object.assign(window.VoxtekError || (window.VoxtekError = {}), {
    errors: { renderErrorsAlbum, toggleErrorsComments, toggleErrorsLanguage, stepErrorsAlbum, handleErrorsAlbumKey }
  });
})();
