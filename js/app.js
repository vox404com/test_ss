'use strict';

const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

  window.assetFail = function(img){
    const parent = img && img.parentElement;
    if (!parent) return;
    img.style.display = 'none';
    const fallback = parent.querySelector('.asset-fallback, .icon-fallback, .fallback');
    if (fallback){
      fallback.style.display = 'flex';
      if (!fallback.textContent.trim()) fallback.textContent = img.getAttribute('src') || 'ASSET';
    }
  };

  const loginScreen = $('#loginScreen');
  const desktopScreen = $('#desktopScreen');
  const introScreen = $('#introScreen');
  const introPopup = $('#introPopup');
  const employeeNameInput = $('#employeeName');
  const loginBtn = $('#loginBtn');
  const quitBtn = $('#quitBtn');
  const adminLoginOpenBtn = $('#adminLoginOpenBtn');
  const adminLoginModal = $('#adminLoginModal');
  const adminLoginCancel = $('#adminLoginCancel');
  const loginStatus = $('#loginStatus');
  const vsyncOverlay = $('#vsyncOverlay');
  const vsyncPanel = $('#vsyncPanel');
  const introCloseBtn = $('#introCloseBtn');
  const conversionOverlay = $('#conversionOverlay');
  const oldBootScreen = $('#bootScreen');
  const oldBootLines = $('#bootLines');
  const cutscene = $('#cutscene');
  const cutLog = $('#cutLog');
  const routeSwitchCover = $('#routeSwitchCover');
  const topbarName = $('#topbarName');
  const clockChip = $('#clockChip');
  const soundToggle = $('#soundToggle');
  const bgAudio = $('#bgAudio');
  const transitionAudio = $('#transitionAudio');
  const windowLayer = $('#windowLayer');
  const quitModal = $('#quitModal');
  const cancelQuit = $('#cancelQuit');
  const confirmQuit = $('#confirmQuit');
  const contentsTitle = $('#contentsTitle');
  const contentsBody = $('#contentsBody');
  const contentsSave = $('#contentsSave');
  const contentsList = $('#contentsList');
  const wikiSearchInput = $('#wikiSearchInput');
  const wikiSearchBtn = $('#wikiSearchBtn');
  const wikiResult = $('#wikiResult');

  const windows = $$('.window');
  const desktopIcons = $$('.desktop-icon');
  const heroImg = $('.desktop-hero img');
  const topbarLogo = $('.topbar-logo');
  const blackboxFrame = $('#blackboxFrame');
  const traceDock = $('#traceDock');
  const traceTab = $('#traceTab');
  const traceClose = $('#traceClose');
  const tracePanel = $('.trace-panel');
  const traceGraffitiLayer = $('#traceGraffitiLayer');
  const traceGraffitiBoard = $('#traceGraffitiBoard');
  const traceInput = $('#traceInput');
  const traceSend = $('#traceSend');
  const traceStatus = $('#traceStatus');
  const traceIdentity = $('#traceIdentity');
  const errorsImage = $('#errorsImage');
  const errorsIndexLabel = $('#errorsIndex');
  const errorsPrevBtn = $('#errorsPrev');
  const errorsNextBtn = $('#errorsNext');
  const errorsFallback = $('#errorsFallback');
  const errorsCaption = $('#errorsCaption');
  const errorsLangToggle = $('#errorsLangToggle');
  const errorsAvatar = $('#errorsAvatar');
  const errorsAvatarFallback = $('#errorsAvatarFallback');
  const errorsAccountId = $('#errorsAccountId');
  const errorsCaptionUser = $('#errorsCaptionUser');
  const errorsLikeCount = $('#errorsLikeCount');
  const errorsCommentButton = $('#errorsCommentButton');
  const errorsCommentsPanel = $('#errorsCommentsPanel');
  const despairTitle = $('#despairTitle');
  const despairText = $('#despairText');
  const despairPageLabel = $('#despairPageLabel');
  const despairPrevBtn = $('#despairPrev');
  const despairNextBtn = $('#despairNext');
  const despairBackBtn = $('#despairBack');
  const despairWindow = $('#window-despair');

let activeEmployee = null;
let isBooting = false;
  let redRoute = false;
  let conversionPlayed = false;
  let zCounter = 20;
  let conversionFinalNoiseTimer = null;
  let conversionHideTimer = null;
  let cutsceneRunning = false;
  let currentErrorAlbumIndex = 0;
  let currentErrorsLang = 'ko';
  let errorsCommentsOpen = false;
  let currentDespairIndex = -1;
  let uiBound = false;

  function safeGet(key){ try{ return localStorage.getItem(key); }catch(e){ return null; } }
  function safeSet(key, value){ try{ localStorage.setItem(key, value); }catch(e){} }
  function safeRemove(key){ try{ localStorage.removeItem(key); }catch(e){} }

const VoxtekError = window.VoxtekError = window.VoxtekError || {};
function callGlobal(name, ...args){
  const fn = window[name];
  return typeof fn === 'function' ? fn(...args) : undefined;
}
Object.assign(VoxtekError, { $, $$, safeGet, safeSet, safeRemove, callGlobal });
  function isReservedLoginName(name){ return RESERVED_LOGIN_NAMES.includes(String(name || '').trim().toUpperCase()); }
  function getSpecialIdentityById(employeeId){ return SPECIAL_ERROR_ROUTE_IDENTITIES[String(employeeId || '').trim().toUpperCase()] || null; }
  function pad2(n){ return String(n).padStart(2, '0'); }
  function todayDotted(){
    const d = new Date();
    return `${d.getFullYear()}.${pad2(d.getMonth()+1)}.${pad2(d.getDate())}`;
  }
  function updateClock(){
    const d = new Date();
    if (clockChip) clockChip.textContent = `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
  }

  function bindActivation(target, handler){
    if (!target || typeof handler !== 'function') return;
    let lastRun = 0;
    const run = event => {
      const now = Date.now();
      if (now - lastRun < 320) return;
      lastRun = now;
      if (event){
        event.preventDefault();
        event.stopPropagation();
      }
      handler(event);
    };
    target.addEventListener('click', run);
    target.addEventListener('pointerup', run, true);
    target.addEventListener('touchend', run, { capture:true, passive:false });
  }

  function getStorageKeys(){
    return [STORAGE_KEY].concat(LEGACY_STORAGE_KEYS || []);
  }
  function normalizeErrorEmployee(parsed, key){
    if (!parsed || !parsed.name) return null;
    const now = new Date().toISOString();
    const recovery = parsed.employeeId ? ERROR_ROUTE_RECOVERY[String(parsed.employeeId)] : null;
    if (recovery){
      const payload = {
        name:recovery.name,
        employeeId:recovery.employeeId,
        joinedAt:parsed.joinedAt || now,
        lastLoginAt:now
      };
      safeSet(STORAGE_KEY, JSON.stringify(payload));
      if (key && key !== STORAGE_KEY) safeRemove(key);
      return payload;
    }
    const special = parsed.employeeId ? getSpecialIdentityById(parsed.employeeId) : null;
    if (special){
      const payload = {
        name:special.name,
        employeeId:special.employeeId,
        joinedAt:parsed.joinedAt || now,
        lastLoginAt:parsed.lastLoginAt || now
      };
      safeSet(STORAGE_KEY, JSON.stringify(payload));
      if (key && key !== STORAGE_KEY) safeRemove(key);
      return payload;
    }
    if (isReservedLoginName(parsed.name)){
      if (key) safeRemove(key);
      return null;
    }
    if (parsed.employeeId && !ERROR_ROUTE_ID_PATTERN.test(String(parsed.employeeId))){
      if (key) safeRemove(key);
      return null;
    }
    if (!parsed.employeeId) parsed.employeeId = `ERR-${Math.floor(100000 + Math.random()*900000)}`;
    safeSet(STORAGE_KEY, JSON.stringify(parsed));
    return parsed;
  }
  function getStoredEmployee(){
    const keys = getStorageKeys();
    for (const key of keys){
      try{
        const raw = safeGet(key);
        if (!raw) continue;
        const parsed = normalizeErrorEmployee(JSON.parse(raw), key);
        if (parsed) return parsed;
      }catch(e){}
    }
    return null;
  }
  function getRecoveryLogin(name){
    return ERROR_ROUTE_RECOVERY_CODES[String(name || '').trim().toUpperCase()] || null;
  }
  function canUseReservedLoginName(name){
    const current = getStoredEmployee();
    const special = current ? getSpecialIdentityById(current.employeeId) : null;
    return !!special && special.name === String(name || '').trim().toUpperCase();
  }
  function saveEmployee(name){
    const current = getStoredEmployee();
    const now = new Date().toISOString();
    const recovery = getRecoveryLogin(name);
    const payload = recovery ? {
      name:recovery.name,
      employeeId:recovery.employeeId,
      joinedAt:current && current.employeeId === recovery.employeeId ? current.joinedAt : now,
      lastLoginAt:now
    } : current && current.name === name && current.employeeId && ERROR_ROUTE_ID_PATTERN.test(String(current.employeeId)) ? {...current, lastLoginAt:now} : {
      name,
      joinedAt:now,
      employeeId:`ERR-${Math.floor(100000 + Math.random()*900000)}`,
      lastLoginAt:now
    };
    safeSet(STORAGE_KEY, JSON.stringify(payload));
    return payload;
  }

  function updateLoginState(){
    const saved = getStoredEmployee();
    loginStatus.textContent = '';
    if (saved){
      employeeNameInput.value = saved.name;
      employeeNameInput.readOnly = true;
      employeeNameInput.placeholder = '';
      quitBtn.classList.remove('hidden');
      quitBtn.disabled = false;
    } else {
      employeeNameInput.value = '';
      employeeNameInput.readOnly = false;
      employeeNameInput.placeholder = '이름을 입력하세요';
      quitBtn.classList.add('hidden');
      quitBtn.disabled = true;
    }
  }

  function setRedRoute(on){
    redRoute = !!on;
    document.body.classList.toggle('error-red', redRoute);
    if (heroImg){
      const nextHero = redRoute ? heroImg.dataset.redSrc : heroImg.dataset.blueSrc;
      if (nextHero) heroImg.src = nextHero;
    }
    if (topbarLogo) topbarLogo.textContent = redRoute ? 'VOGITEK' : 'VOXTEK';
    updateIconTheme();
    callGlobal('updateTraceVisibility');
    if (redRoute) callGlobal('initTraceGraffiti');
  }

  function showRouteSwitchCover(){
    if (!routeSwitchCover) return;
    routeSwitchCover.classList.remove('hidden');
    requestAnimationFrame(() => routeSwitchCover.classList.add('active'));
  }

  function hideRouteSwitchCover(){
    if (!routeSwitchCover) return;
    routeSwitchCover.classList.remove('active');
    setTimeout(() => routeSwitchCover.classList.add('hidden'), 160);
  }

  function clearDesktopIconState(){
    desktopIcons.forEach(btn => btn.blur());
    if (document.activeElement && typeof document.activeElement.blur === 'function'){
      document.activeElement.blur();
    }
  }

  function waitForRouteImage(img){
    return new Promise(resolve => {
      if (!img || img.complete) {
        resolve();
        return;
      }
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        img.removeEventListener('load', finish);
        img.removeEventListener('error', finish);
        resolve();
      };
      img.addEventListener('load', finish, { once:true });
      img.addEventListener('error', finish, { once:true });
      setTimeout(finish, 900);
    });
  }

  function waitForRouteAssets(){
    const imgs = [];
    if (heroImg) imgs.push(heroImg);
    desktopIcons.forEach(btn => {
      const img = btn.querySelector('img');
      if (img) imgs.push(img);
    });
    return Promise.all(imgs.map(waitForRouteImage));
  }

  function finishRouteSwitch(){
    clearDesktopIconState();
    document.body.classList.add('route-switch-lock', 'route-assets-pending');
    showRouteSwitchCover();

    setRedRoute(true);
    document.body.classList.remove('glitch-hit', 'noise-burst');
    stopTransitionAudio();
    stopErrorAudio(true);

    waitForRouteAssets().then(() => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.body.classList.remove('route-assets-pending');
          setTimeout(() => {
            document.body.classList.remove('route-switch-lock');
            hideRouteSwitchCover();
            clearDesktopIconState();
          }, 180);
        });
      });
    });
  }
  function updateIconTheme(){
    desktopIcons.forEach(btn => {
      const img = btn.querySelector('img');
      const nextLabel = redRoute ? (btn.dataset.redLabel || '') : (btn.dataset.blueLabel || '');
      const label = btn.querySelector('.icon-label');
      if (label && nextLabel) label.textContent = nextLabel;

      if (img){
        img.style.display = 'block';
        const next = redRoute ? img.dataset.redSrc : img.dataset.blueSrc;
        if (next) img.src = next;
        if (nextLabel) img.alt = `${nextLabel} 아이콘`;
      }

      const fallback = img && img.parentElement ? img.parentElement.querySelector('.icon-fallback') : btn.querySelector('.icon-fallback');
      if (fallback){
        fallback.textContent = nextLabel || fallback.textContent;
        fallback.style.display = 'none';
      }
    });
  }

  function runBootSequence(callback){
    isBooting = true;
    loginBtn.disabled = true;
    quitBtn.disabled = true;
    adminLoginOpenBtn.disabled = true;

    vsyncOverlay.classList.add('hidden');
    vsyncOverlay.classList.remove('boot-chaos');
    vsyncPanel.classList.remove('fatal', 'boot-error-jitter');
    document.body.classList.remove('noise-burst', 'glitch-hit');

    if (!oldBootScreen || !oldBootLines){
      isBooting = false;
      loginBtn.disabled = false;
      adminLoginOpenBtn.disabled = false;
      if (!quitBtn.classList.contains('hidden')) quitBtn.disabled = false;
      callback && callback();
      return;
    }

    oldBootLines.innerHTML = '';
    oldBootScreen.className = 'screen boot-screen active';
    oldBootScreen.setAttribute('aria-hidden', 'false');

    let total = 0;
    OLD_BOOT_LINES.forEach((line) => {
      total += line.delay;
      setTimeout(() => {
        const div = document.createElement('div');
        div.className = `boot-line ${line.type}`;
        div.textContent = line.text;
        oldBootLines.appendChild(div);
        oldBootLines.scrollTop = oldBootLines.scrollHeight;

        if (line.type === 'final'){
          oldBootScreen.classList.add('corrupt');
          document.body.classList.add('glitch-hit');
          setTimeout(() => document.body.classList.remove('glitch-hit'), 500);
        }
      }, total);
    });

    setTimeout(() => {
      oldBootScreen.classList.add('shutdown');
    }, total + 600);

    setTimeout(() => {
      oldBootScreen.className = 'screen boot-screen';
      oldBootScreen.setAttribute('aria-hidden', 'true');
      oldBootLines.innerHTML = '';
      document.body.classList.remove('glitch-hit', 'noise-burst');
      isBooting = false;
      loginBtn.disabled = false;
      adminLoginOpenBtn.disabled = false;
      if (!quitBtn.classList.contains('hidden')) quitBtn.disabled = false;
      callback && callback();
    }, total + 1200);
  }

  function enterDesktop(employee){
    activeEmployee = employee;
    topbarName.textContent = employee ? employee.name : '-';
    $('#cardName').textContent = employee ? employee.name : '-';
    $('#cardJoinDate').textContent = employee && employee.joinedAt ? todayDotted() : '-';
    $('#cardDayCount').textContent = '입사 00일';
    loginScreen.classList.add('hidden');
    desktopScreen.classList.remove('hidden');
    closeAllWindows();
    setRedRoute(false);
    conversionPlayed = false;
    stopTransitionAudio();
    stopErrorAudio(false);
  }

  function showIntroProfile(employee){
    enterDesktop(employee);
    introScreen.classList.remove('hidden');
    requestAnimationFrame(centerIntroPopup);
    setTimeout(centerIntroPopup, 60);
  }
  function closeIntroProfile(){
    if (!introScreen || introScreen.classList.contains('hidden')) return;
    introPopup.classList.add('profile-closing');
    introScreen.classList.add('profile-screen-closing');
    document.body.classList.add('noise-burst');
    setTimeout(() => {
      introScreen.classList.add('hidden');
      introPopup.classList.remove('profile-closing');
      introScreen.classList.remove('profile-screen-closing');
      document.body.classList.remove('noise-burst');
      setRedRoute(false);
      conversionPlayed = false;
      stopTransitionAudio();
      stopErrorAudio(false);
    }, 0);
  }
  function centerIntroPopup(){
    if (!introPopup || introScreen.classList.contains('hidden')) return;
    if (window.matchMedia('(max-width:720px)').matches) return;
    const bounds = introScreen.getBoundingClientRect();
    const rect = introPopup.getBoundingClientRect();
    introPopup.style.left = `${Math.max(10, Math.round((bounds.width - rect.width)/2))}px`;
    introPopup.style.top = `${Math.max(18, Math.round((bounds.height - rect.height)/2))}px`;
  }

  function handleLogin(){
    if (isBooting) return;
    const raw = employeeNameInput.value.trim();
    if (!raw){
      loginStatus.textContent = '이름부터 입력해. 아무나 들여보낼 생각은 없거든.';
      employeeNameInput.focus();
      return;
    }
    if (isReservedLoginName(raw) && !canUseReservedLoginName(raw)){
      loginStatus.textContent = '■■■ ■■■ ■■ Absolutely not.';
      employeeNameInput.focus();
      return;
    }
    loginStatus.textContent = '';
    const employee = saveEmployee(raw);
    recordLoginLog(employee, raw);
    runBootSequence(() => showIntroProfile(employee));
  }

  function resetEmployee(){
    getStorageKeys().forEach(safeRemove);
    safeRemove(SOUND_KEY);
    safeRemove(DEFEAT_MAIL_READ_KEY);
    if (bgAudio){ bgAudio.pause(); bgAudio.currentTime = 0; }
    setSoundState(false, false);
    activeEmployee = null;
    conversionPlayed = false;
    cutsceneRunning = false;
    if (oldBootScreen){
      oldBootScreen.className = 'screen boot-screen';
      oldBootScreen.setAttribute('aria-hidden', 'true');
    }
    if (oldBootLines) oldBootLines.innerHTML = '';
    if (cutscene){
      cutscene.className = 'cutscene';
      cutscene.setAttribute('aria-hidden', 'true');
    }
    if (cutLog) cutLog.textContent = '';
    stopTransitionAudio();
    stopErrorAudio(false);
    document.body.classList.remove('glitch-hit', 'noise-burst');
    setRedRoute(false);
    closeAllWindows();
    desktopScreen.classList.add('hidden');
    introScreen.classList.add('hidden');
    loginScreen.classList.remove('hidden');
    quitModal.classList.add('hidden');
    updateLoginState();
    employeeNameInput.focus();
  }

let activeDefeatMailId = '';

  function getDefeatReadMailIds(){
    try{
      const parsed = JSON.parse(localStorage.getItem(DEFEAT_MAIL_READ_KEY) || '[]');
      return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
    }catch(e){
      return [];
    }
  }

  function setDefeatReadMailIds(ids){
    try{
      localStorage.setItem(DEFEAT_MAIL_READ_KEY, JSON.stringify([...new Set((ids || []).filter(Boolean))]));
    }catch(e){}
  }

  function markDefeatMailRead(id){
    if (!id) return;
    const ids = getDefeatReadMailIds();
    if (!ids.includes(id)){
      ids.push(id);
      setDefeatReadMailIds(ids);
    }
    updateDefeatUnreadIndicator();
  }

  function defeatUnreadMailCount(){
    const readIds = new Set(getDefeatReadMailIds());
    return DEFEAT_MAIL_ITEMS.filter(function(item){ return !readIds.has(item.id); }).length;
  }

  function updateDefeatUnreadIndicator(){
    const count = defeatUnreadMailCount();
    const badge = $('#defeatUnreadBadge');
    const icon = $('#defeatDesktopIcon');
    if (badge){
      badge.textContent = String(count);
      badge.classList.toggle('hidden', count <= 0);
    }
    if (icon){
      icon.classList.toggle('has-unread', count > 0);
      icon.setAttribute('title', count > 0 ? '읽지 않은 메일 '+count+'건' : '읽지 않은 메일 없음');
      icon.setAttribute('aria-label', count > 0 ? 'DEFEAT, 읽지 않은 메일 '+count+'건' : 'DEFEAT');
    }
  }

  function renderDefeatInbox(selectedId = activeDefeatMailId){
    const shell = $('#defeatMailShell');
    const list = $('#defeatMailList');
    const detail = $('#defeatMailDetail');
    if (!shell || !list || !detail) return;
    const selected = selectedId ? DEFEAT_MAIL_ITEMS.find(function(item){ return item.id === selectedId; }) : null;
    activeDefeatMailId = selected ? selected.id : '';
    shell.classList.toggle('mail-selected', !!selected);
    if (selected) markDefeatMailRead(selected.id);
    else updateDefeatUnreadIndicator();
    const readIds = new Set(getDefeatReadMailIds());
    list.innerHTML = DEFEAT_MAIL_ITEMS.map(function(item){
      const unread = !readIds.has(item.id);
      return `
        <button class="mail-item ${item.id === activeDefeatMailId ? 'is-active' : ''} ${unread ? 'is-unread' : ''}" type="button" data-defeat-mail-id="${escapeHtml(item.id)}">
          <span class="mail-item-subject-row">
            <span class="mail-item-subject">${escapeHtml(item.subject)}</span>
            ${unread ? '<span class="mail-item-unread-chip">UNREAD</span>' : ''}
          </span>
          <span class="mail-item-meta">${escapeHtml(item.sender)} · ${escapeHtml(item.date)}</span>
          <span class="mail-item-badge">${escapeHtml(item.badge || 'MAIL')}</span>
        </button>
      `;
    }).join('');
    list.querySelectorAll('[data-defeat-mail-id]').forEach(function(button){
      button.addEventListener('click', function(){ renderDefeatInbox(button.dataset.defeatMailId); });
    });
    if (selected){
      detail.innerHTML = `<div class="mail-mobile-detailbar"><button class="mail-mobile-back" type="button" data-defeat-mail-back>← 받은 메일함</button></div>${selected.body}`;
    } else {
      detail.innerHTML = `<div class="mail-empty"><div><strong>메□을 선□□세요.</strong>■■■ 메□ 제□□을 클□□면 상□ 내용이 □□됩□다.<br>□지 □은 □일은 □□ 표시로 강□□니다.</div></div>`;
    }
    const back = detail.querySelector('[data-defeat-mail-back]');
    if (back) back.addEventListener('click', function(){ renderDefeatInbox(''); });
    detail.scrollTop = 0;
  }

function renderIdCard(){
    const employee = activeEmployee || getStoredEmployee();
    const joinDate = new Date(2019, 9, 29);
    const today = new Date();
    const joinStart = new Date(joinDate.getFullYear(), joinDate.getMonth(), joinDate.getDate());
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const dayMs = 24 * 60 * 60 * 1000;
    const tenureDays = Math.max(1, Math.floor((todayStart - joinStart) / dayMs) + 1);

    $('#cardName').textContent = employee ? employee.name : '-';
    $('#cardGreeting').textContent = '접속 기록이 오염되었습니다.';
    $('#cardJoinDate').textContent = '2019.10.29';
    $('#cardDayCount').textContent = `입사 ${tenureDays.toLocaleString('ko-KR')}일`;
    $('#cardEmployment').textContent = '?';
    $('#cardPosition').textContent = '□■■□□□';
    const badge = $('#cardBadgeImage');
    if (badge){ badge.style.display='block'; badge.src='v2.png'; }
    const fb = $('#cardBadgeFallback');
    if (fb) fb.style.display='none';
  }

  function loadContents(){
    try{ return JSON.parse(safeGet(CONTENTS_KEY) || '[]'); }catch(e){ return []; }
  }
  function saveContentsList(list){ safeSet(CONTENTS_KEY, JSON.stringify(list.slice(-40))); }
  function renderContents(){
    if (!contentsList) return;
    const list = loadContents().slice().reverse();
    if (!list.length){
      contentsList.innerHTML = '<div class="contents-item">저장된 서사 기록이 없습니다.</div>';
      return;
    }
    contentsList.innerHTML = list.map(item => `<article class="contents-item"><strong>${escapeHtml(item.title || '무제')}</strong><br><span class="mono">${escapeHtml(item.date || '')}</span><p>${escapeHtml((item.body || '').slice(0, 180))}${(item.body || '').length > 180 ? '…' : ''}</p></article>`).join('');
  }
  function saveContentEntry(){
    const title = contentsTitle.value.trim() || '무제';
    const body = contentsBody.value.trim();
    if (!body){ contentsBody.focus(); return; }
    const list = loadContents();
    list.push({title, body, date:todayDotted()});
    saveContentsList(list);
    contentsTitle.value = '';
    contentsBody.value = '';
    renderContents();
    renderErrorsAlbum();
  }

function bindUI(){
    if (uiBound) return;
    uiBound = true;

    bindActivation(loginBtn, handleLogin);
    if (employeeNameInput) employeeNameInput.addEventListener('keydown', e => { if (e.key === 'Enter') handleLogin(); });
    bindActivation(adminLoginOpenBtn, () => { if (adminLoginModal) adminLoginModal.classList.remove('hidden'); });
    bindActivation(adminLoginCancel, () => { if (adminLoginModal) adminLoginModal.classList.add('hidden'); });
    if (adminLoginModal) adminLoginModal.addEventListener('click', e => { if (e.target === adminLoginModal) adminLoginModal.classList.add('hidden'); });
    bindActivation(introCloseBtn, closeIntroProfile);
    bindActivation(soundToggle, () => { callGlobal('toggleSound'); });
    bindActivation(quitBtn, () => {
      if (!quitBtn || quitBtn.classList.contains('hidden') || quitBtn.disabled || !getStoredEmployee()) return;
      if (quitModal) quitModal.classList.remove('hidden');
    });
    bindActivation(cancelQuit, () => { if (quitModal) quitModal.classList.add('hidden'); });
    bindActivation(confirmQuit, resetEmployee);
    if (quitModal) quitModal.addEventListener('click', e => { if (e.target === quitModal) quitModal.classList.add('hidden'); });

    desktopIcons.forEach(btn => {
      btn.addEventListener('click', event => {
        if (event.defaultPrevented) return;
        clearDesktopIconState();
        btn.blur();
        callGlobal('openApp', btn.dataset.app);
        setTimeout(clearDesktopIconState, 0);
      });
      btn.addEventListener('touchend', () => setTimeout(clearDesktopIconState, 0), { passive:true });
    });

    if (traceTab) traceTab.addEventListener('click', () => callGlobal('toggleTracePanel'));
    if (traceClose) traceClose.addEventListener('click', () => callGlobal('closeTracePanel'));
    if (traceSend) traceSend.addEventListener('click', () => callGlobal('submitTraceGraffiti'));
    if (traceInput) traceInput.addEventListener('input', () => { if (traceInput.value.length > TRACE_TEXT_MAX) traceInput.value = traceInput.value.slice(0, TRACE_TEXT_MAX); });
    if (traceInput) traceInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); callGlobal('submitTraceGraffiti'); } });
    if (tracePanel) tracePanel.addEventListener('click', e => e.stopPropagation());

    if (wikiSearchBtn) wikiSearchBtn.addEventListener('click', () => callGlobal('searchWiki'));
    if (wikiSearchInput) wikiSearchInput.addEventListener('keydown', e => { if (e.key === 'Enter') callGlobal('searchWiki'); });
    $$('[data-wiki-entry]').forEach(btn => btn.addEventListener('click', () => callGlobal('renderWiki', btn.dataset.wikiEntry)));

    if (despairPrevBtn) despairPrevBtn.addEventListener('click', () => callGlobal('stepDespairStory', -1));
    if (despairNextBtn) despairNextBtn.addEventListener('click', () => callGlobal('stepDespairStory', 1));
    if (despairBackBtn) despairBackBtn.addEventListener('click', () => callGlobal('resetDespairMobileView'));
    $$('.despair-chapter').forEach(btn => btn.addEventListener('click', () => callGlobal('renderDespairStory', Number(btn.dataset.despairIndex))));

    if (errorsPrevBtn) errorsPrevBtn.addEventListener('click', () => callGlobal('stepErrorsAlbum', -1));
    if (errorsNextBtn) errorsNextBtn.addEventListener('click', () => callGlobal('stepErrorsAlbum', 1));
    if (errorsLangToggle) errorsLangToggle.addEventListener('click', () => callGlobal('toggleErrorsLanguage'));
    if (errorsCommentButton) errorsCommentButton.addEventListener('click', () => callGlobal('toggleErrorsComments'));
    document.addEventListener('keydown', event => callGlobal('handleErrorsAlbumKey', event));

    $$('.window-close').forEach(btn => btn.addEventListener('click', () => callGlobal('closeWindow', btn.dataset.close)));
    windows.forEach(win => {
      win.addEventListener('mousedown', () => callGlobal('bringFront', win));
      callGlobal('makeDraggable', win);
    });

    if (windowLayer) windowLayer.addEventListener('click', e => {
      if (!window.matchMedia('(max-width:720px)').matches) return;
      if (e.target !== windowLayer) return;
      callGlobal('closeAllWindows');
    });

    if (contentsSave) contentsSave.addEventListener('click', saveContentEntry);
    window.addEventListener('resize', () => {
      if (introScreen && !introScreen.classList.contains('hidden')) centerIntroPopup();
      if (!callGlobal('isMobileView')) callGlobal('resetDespairMobileView');
      const visible = windows.find(win => !win.classList.contains('hidden'));
      if (visible) callGlobal('centerWindow', visible);
    });

    if (blackboxFrame){
      blackboxFrame.addEventListener('load', () => {
        const compact = window.applyBlackboxMobileCompact;
        if (typeof compact !== 'function') return;
        setTimeout(compact, 80);
        setTimeout(compact, 420);
      });
    }
  }

  function initialize(){
    bindUI();
    updateClock();
    setInterval(updateClock, 1000);
    updateLoginState();
    callGlobal('restoreSound');
    setRedRoute(false);
    callGlobal('makeProfileDraggable');
    renderContents();
    updateDefeatUnreadIndicator();
    if (!window.matchMedia('(max-width:720px)').matches && employeeNameInput) employeeNameInput.focus();
  }

  if (document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', initialize, { once:true });
  } else {
    initialize();
  }
