(function(){
'use strict';

function syncWindowLayerState(){
    const hasWindow = windows.some(win => !win.classList.contains('hidden'));
    windowLayer.classList.toggle('has-window', hasWindow);
  }
  function bringFront(win){
    zCounter += 1;
    win.style.zIndex = zCounter;
  }
  function closeWindow(id){
    const win = document.getElementById(id);
    if (!win) return;
    win.classList.add('hidden');
    syncWindowLayerState();
  }
  function closeAllWindows(exceptId=''){
    windows.forEach(win => { if (win.id !== exceptId) win.classList.add('hidden'); });
    syncWindowLayerState();
  }
  function centerWindow(win){
    if (!win) return;
    const body = win.querySelector('.window-body');
    if (body) body.scrollTop = 0;
    if (window.matchMedia('(max-width:720px)').matches){
      win.style.left = '';
      win.style.top = '';
      return;
    }
    const layerRect = windowLayer.getBoundingClientRect();
    const rect = win.getBoundingClientRect();
    win.style.left = `${Math.max(12, Math.round((layerRect.width - rect.width)/2))}px`;
    win.style.top = `${Math.max(22, Math.round((layerRect.height - rect.height)/2) - 10)}px`;
  }


  function ensureBlackboxFrame(){
    if (!blackboxFrame) return;
    const target = blackboxFrame.dataset.src || 'https://vox403.github.io/blackbox/';
    const current = blackboxFrame.getAttribute('src') || '';
    if (!current || current === 'about:blank') blackboxFrame.setAttribute('src', target);
    blackboxFrame.style.display = 'block';
    blackboxFrame.style.visibility = 'visible';
    blackboxFrame.style.opacity = '1';
    requestAnimationFrame(() => {
      blackboxFrame.style.width = '100%';
      blackboxFrame.style.height = '100%';
      setTimeout(applyBlackboxMobileCompact, 80);
      setTimeout(applyBlackboxMobileCompact, 420);
    });
  }

  function applyBlackboxMobileCompact(){
    if (!blackboxFrame) return;
    let doc = null;
    try {
      doc = blackboxFrame.contentDocument || (blackboxFrame.contentWindow && blackboxFrame.contentWindow.document);
    } catch (err) {
      return;
    }
    if (!doc || !doc.head || !doc.body) return;

    if (!doc.getElementById('portalBlackboxMobileCompactStyle')){
      const style = doc.createElement('style');
      style.id = 'portalBlackboxMobileCompactStyle';
      style.textContent = `
.mobile-log-toggle{
  display:none !important;
}

@media (max-width:720px){
  html,
  body{
    height:auto !important;
    min-height:100dvh !important;
    overflow:auto !important;
  }

  .app{
    height:auto !important;
    min-height:100dvh !important;
    display:block !important;
  }

  .topbar{
    display:none !important;
  }

  .main{
    display:flex !important;
    flex-direction:column !important;
    gap:10px !important;
    padding:8px !important;
  }

  .right{
    order:1 !important;
    display:flex !important;
    flex-direction:column !important;
    min-height:0 !important;
  }

  .status-row{
    order:1 !important;
    grid-template-columns:repeat(4, minmax(0, 1fr)) !important;
    gap:6px !important;
    padding:7px !important;
  }

  .stat{
    padding:7px 6px !important;
    border-radius:12px !important;
  }

  .stat span{
    font-size:8px !important;
    letter-spacing:.07em !important;
  }

  .stat b{
    margin-top:5px !important;
    font-size:18px !important;
  }

  .game-wrap{
    display:contents !important;
  }

  .stage{
    order:2 !important;
    min-height:300px !important;
    border-radius:18px !important;
    margin:0 !important;
  }

  .stage-message{
    left:12px !important;
    right:12px !important;
    bottom:12px !important;
    font-size:13px !important;
    line-height:1.55 !important;
  }

  .controls{
    order:3 !important;
    display:grid !important;
    gap:8px !important;
    padding:10px 0 4px !important;
    border-top:0 !important;
    background:transparent !important;
  }

  .result{
    min-height:18px !important;
    padding:0 2px !important;
    font-size:13px !important;
    text-align:center !important;
  }

  #startBtn{
    width:100% !important;
    min-height:56px !important;
    border-radius:999px !important;
    font-size:14px !important;
    letter-spacing:.10em !important;
  }

  .side{
    order:4 !important;
    display:grid !important;
    gap:8px !important;
    align-content:start !important;
  }

  .side .stage-card{
    padding:12px !important;
    border-radius:16px !important;
  }

  .side .stage-card p{
    display:none !important;
  }

  .side .stage-card h3{
    margin:0 !important;
    font-size:20px !important;
    line-height:1.25 !important;
  }

  .stage-list{
    gap:7px !important;
  }

  .stage-btn{
    min-height:46px !important;
    padding:8px 10px !important;
    border-radius:14px !important;
  }

  .stage-btn strong{
    font-size:13px !important;
  }

  .stage-btn span{
    font-size:8px !important;
  }

  .left{
    order:5 !important;
    min-height:0 !important;
    display:block !important;
  }

  .left .section-head{
    display:flex !important;
    align-items:center !important;
    justify-content:space-between !important;
    gap:10px !important;
    padding:12px !important;
    border-bottom:0 !important;
  }

  .left .section-head .kicker{
    display:none !important;
  }

  .left .section-head h2{
    margin:0 !important;
    font-size:16px !important;
    line-height:1.3 !important;
  }

  .left .section-head p{
    display:none !important;
  }

  .mobile-log-toggle{
    display:inline-flex !important;
    align-items:center !important;
    justify-content:center !important;
    min-height:34px !important;
    padding:0 11px !important;
    border:1px solid rgba(255,43,99,.34) !important;
    border-radius:999px !important;
    color:#ffdce5 !important;
    background:rgba(255,255,255,.04) !important;
    font:900 11px/1 var(--font-display) !important;
    letter-spacing:.05em !important;
    white-space:nowrap !important;
  }

  .left:not(.mobile-log-open) .log-area{
    display:none !important;
  }

  .left.mobile-log-open .log-area{
    display:grid !important;
    max-height:260px !important;
    overflow:auto !important;
    padding:10px !important;
    gap:8px !important;
    -webkit-overflow-scrolling:touch !important;
  }

  .log-card{
    padding:10px !important;
    border-radius:14px !important;
  }

  .log-card-title strong{
    font-size:13px !important;
  }

  .log-card-title span{
    font-size:8px !important;
  }

  .log-card small{
    font-size:11px !important;
  }
}

@media (max-width:420px){
  .stage{
    min-height:284px !important;
  }

  #startBtn{
    min-height:54px !important;
  }

  .status-row{
    padding:6px !important;
  }

  .stat b{
    font-size:17px !important;
  }
}
`;
      doc.head.appendChild(style);
    }

    const left = doc.querySelector('.left');
    const sectionHead = left && left.querySelector('.section-head');

    if (left && sectionHead && !doc.getElementById('mobileLogToggle')){
      const btn = doc.createElement('button');
      btn.id = 'mobileLogToggle';
      btn.className = 'mobile-log-toggle';
      btn.type = 'button';

      const syncLabel = () => {
        btn.textContent = left.classList.contains('mobile-log-open') ? '기록 닫기' : '열린 기록 보기';
      };

      btn.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        left.classList.toggle('mobile-log-open');
        syncLabel();
      });

      sectionHead.appendChild(btn);
      if (!left.dataset.portalCompactReady){
        left.classList.remove('mobile-log-open');
        left.dataset.portalCompactReady = '1';
      }
      syncLabel();
    }

    const stage = doc.getElementById('gameStage');
    const startBtn = doc.getElementById('startBtn');

    if (stage && startBtn && !startBtn.dataset.portalScrollPatch){
      startBtn.dataset.portalScrollPatch = '1';
      startBtn.addEventListener('click', () => {
        setTimeout(() => {
          stage.scrollIntoView({ block:'start', behavior:'smooth' });
        }, 60);
      });
    }

    if (stage){
      doc.querySelectorAll('.stage-btn').forEach(btn => {
        if (btn.dataset.portalScrollPatch) return;
        btn.dataset.portalScrollPatch = '1';
        btn.addEventListener('click', () => {
          setTimeout(() => {
            stage.scrollIntoView({ block:'start', behavior:'smooth' });
          }, 80);
        });
      });
    }
  }

function openApp(app){
    if (!redRoute && !conversionPlayed){
      playConversion();
      return;
    }
    if (app === 'dread'){
      closeAllWindows();
      if (typeof dreadHardFire === 'function') dreadHardFire();
      return;
    }
    const win = document.getElementById(`window-${app}`);
    if (!win) return;
    closeAllWindows(win.id);
    win.classList.remove('hidden');
    syncWindowLayerState();
    centerWindow(win);
    bringFront(win);
    if (app === 'defeat') renderDefeatInbox('');
    if (app === 'idcard') renderIdCard();
    if (app === 'contents') renderContents();
    if (app === 'errors') renderErrorsAlbum();
    if (app === 'despair') { renderDespairBlank(); resetDespairMobileView(); }
    if (app === 'blackbox') ensureBlackboxFrame();
    if (app === 'wiki') { if (wikiSearchInput) wikiSearchInput.value = ''; renderWikiWaiting(); }
  }

  function playConversion(startSound=false){
    if (cutsceneRunning) return;
    conversionPlayed = true;
    startTransitionAudio();
    setSoundState(false, false);
    closeAllWindows();
    clearTimeout(conversionFinalNoiseTimer);
    clearTimeout(conversionHideTimer);
    conversionOverlay.classList.add('hidden');
    conversionOverlay.classList.remove('final-noise');
    document.body.classList.remove('full-glitch');
    document.body.classList.add('noise-burst');

    if (!cutscene || !cutLog){
      finishRouteSwitch();
      return;
    }

    cutsceneRunning = true;
    cutLog.textContent = '';
    cutscene.className = 'cutscene active blackout';
    cutscene.setAttribute('aria-hidden', 'false');
    document.body.classList.add('glitch-hit');

    try{
      if (navigator.vibrate) navigator.vibrate([40, 35, 70, 45, 90]);
    }catch(e){}

    setTimeout(() => {
      cutscene.classList.remove('blackout');
      cutscene.classList.add('storm');
      cutLog.textContent = `>>> foreign current detected
>>> syncing defeat / dread / despair
>>> do not turn off the screen`;
    }, 460);

    setTimeout(() => {
      cutscene.classList.remove('storm');
      cutscene.classList.add('image');
      cutLog.textContent = `>>> PILOT_STATE: ONLINE
>>> RED ROUTE: FORCED
>>> MAIN INTERFACE WILL BE REWRITTEN`;
    }, 1180);

    setTimeout(() => {
      cutscene.classList.add('blackout');
      cutLog.textContent = '';
    }, 3450);

setTimeout(() => {
  finishRouteSwitch();

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      cutscene.className = 'cutscene';
      cutscene.setAttribute('aria-hidden', 'true');
      cutsceneRunning = false;
    });
  });
}, 4050);
  }

function makeDraggable(win){
    const handle = win.querySelector('[data-drag-handle]');
    if (!handle) return;
    let dragging = false, startX=0, startY=0, startLeft=0, startTop=0;
    handle.addEventListener('mousedown', e => {
      if (window.matchMedia('(max-width:720px)').matches) return;
      if (e.target.closest('button')) return;
      dragging = true;
      bringFront(win);
      startX = e.clientX;
      startY = e.clientY;
      startLeft = win.offsetLeft;
      startTop = win.offsetTop;
      document.body.style.userSelect = 'none';
    });
    window.addEventListener('mousemove', e => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const maxLeft = Math.max(0, windowLayer.clientWidth - win.offsetWidth);
      const maxTop = Math.max(0, windowLayer.clientHeight - win.offsetHeight);
      win.style.left = `${Math.min(maxLeft, Math.max(0, startLeft + dx))}px`;
      win.style.top = `${Math.min(maxTop, Math.max(0, startTop + dy))}px`;
    });
    window.addEventListener('mouseup', () => { dragging = false; document.body.style.userSelect = ''; });
  }

  function makeProfileDraggable(){
    const handle = $('#introDragHandle');
    if (!introPopup || !handle) return;
    let dragging=false, pointerId=null, startX=0, startY=0, startLeft=0, startTop=0;
    handle.addEventListener('pointerdown', e => {
      if (window.matchMedia('(max-width:720px)').matches) return;
      if (e.target.closest('button')) return;
      dragging = true;
      pointerId = e.pointerId;
      handle.setPointerCapture(pointerId);
      startX = e.clientX;
      startY = e.clientY;
      startLeft = introPopup.offsetLeft;
      startTop = introPopup.offsetTop;
      document.body.style.userSelect = 'none';
    });
    handle.addEventListener('pointermove', e => {
      if (!dragging || e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const maxLeft = Math.max(0, introScreen.clientWidth - introPopup.offsetWidth);
      const maxTop = Math.max(0, introScreen.clientHeight - introPopup.offsetHeight);
      introPopup.style.left = `${Math.min(maxLeft, Math.max(0, startLeft + dx))}px`;
      introPopup.style.top = `${Math.min(maxTop, Math.max(0, startTop + dy))}px`;
    });
    function stop(e){
      if (!dragging || e.pointerId !== pointerId) return;
      dragging=false;
      document.body.style.userSelect = '';
      try{ handle.releasePointerCapture(pointerId); }catch(err){}
      pointerId=null;
    }
    handle.addEventListener('pointerup', stop);
    handle.addEventListener('pointercancel', stop);
  }

  window.closeWindow = closeWindow;
  window.closeAllWindows = closeAllWindows;
  window.centerWindow = centerWindow;
  window.bringFront = bringFront;
  window.openApp = openApp;
  window.playConversion = playConversion;
  window.makeDraggable = makeDraggable;
  window.makeProfileDraggable = makeProfileDraggable;
  window.applyBlackboxMobileCompact = applyBlackboxMobileCompact;
  Object.assign(window.VoxtekError || (window.VoxtekError = {}), {
    windows: { closeWindow, closeAllWindows, centerWindow, bringFront, openApp, playConversion, makeDraggable, makeProfileDraggable, applyBlackboxMobileCompact }
  });
})();
