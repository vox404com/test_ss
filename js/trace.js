(function(){
'use strict';

let traceClient = null;
  let traceChannel = null;
  let traceInitStarted = false;
  const traceSeenIds = new Set();

  function getPortalSupabaseClient(){
    if (traceClient) return traceClient;
    if (!window.supabase || !window.supabase.createClient) return null;
    traceClient = window.supabase.createClient(TRACE_SUPABASE_URL, TRACE_SUPABASE_KEY);
    return traceClient;
  }

  async function recordLoginLog(employee, loginName){
    try{
      if (!employee || !employee.employeeId || !employee.name) return;
      const client = getPortalSupabaseClient();
      if (!client){
        console.warn('[VOXTEK LOGIN LOG] Supabase client is not ready.');
        return;
      }

      const payload = {
        employee_id: employee.employeeId,
        display_name: employee.name,
        login_name: loginName || employee.name,
        route: redRoute ? 'RED_ROUTE' : 'LOGIN',
        user_agent: navigator.userAgent || ''
      };

      const { error } = await client
        .from(LOGIN_TABLE)
        .insert(payload);

      if (error) console.warn('[VOXTEK LOGIN LOG]', error.message);
    }catch(err){
      console.warn('[VOXTEK LOGIN LOG]', err);
    }
  }


  function getTraceEmployee(){
    return activeEmployee || getStoredEmployee();
  }

  function traceCanWrite(){
    const employee = getTraceEmployee();
    if (!employee || !employee.employeeId) return false;
    return !TRACE_ALLOWED_EMPLOYEE_IDS.length || TRACE_ALLOWED_EMPLOYEE_IDS.includes(employee.employeeId);
  }

  function updateTraceVisibility(){
    if (!traceDock) return;
    traceDock.setAttribute('aria-hidden', redRoute ? 'false' : 'true');
    if (!redRoute) closeTracePanel();
    updateTraceIdentity();
  }

  function updateTraceIdentity(){
    if (!traceIdentity) return;
    const employee = getTraceEmployee();
    const id = employee && employee.employeeId ? employee.employeeId : 'NO-ID';
    const name = employee && employee.name ? employee.name : '-';
    const allowed = traceCanWrite();
    traceIdentity.textContent = `${name} // ${id} // ${allowed ? 'WRITE OPEN' : 'READ ONLY'}`;
    if (traceInput) traceInput.disabled = !allowed;
    if (traceSend) traceSend.disabled = !allowed;
    if (traceStatus && !allowed) traceStatus.textContent = employee ? '이 계정은 아직 작성 권한이 없습니다.' : '로그인 정보가 없습니다.';
  }

  function openTracePanel(){
    if (!traceDock) return;
    traceDock.classList.add('open');
    updateTraceIdentity();
    initTraceGraffiti();
    setTimeout(() => traceInput && !traceInput.disabled && traceInput.focus(), 80);
  }

  function closeTracePanel(){
    if (!traceDock) return;
    traceDock.classList.remove('open');
  }

  function toggleTracePanel(){
    if (!traceDock) return;
    if (traceDock.classList.contains('open')) closeTracePanel();
    else openTracePanel();
  }

  function setTraceStatus(message){
    if (traceStatus) traceStatus.textContent = message || '';
  }

  function normalizeTraceRow(row){
    return {
      id: row.id || `${row.employee_id || 'local'}-${row.created_at || Date.now()}-${row.body || ''}`,
      employee_id: row.employee_id || '',
      display_name: row.display_name || 'UNKNOWN',
      body: String(row.body || '').slice(0, TRACE_TEXT_MAX),
      x_percent: Number(row.x_percent || 50),
      y_percent: Number(row.y_percent || 50),
      rotate_deg: Number(row.rotate_deg || 0),
      font_size: Number(row.font_size || 18),
      style_no: Number(row.style_no || 0),
      created_at: row.created_at || new Date().toISOString()
    };
  }

  function renderTraceGraffiti(row, fresh=false){
    const traceTarget = traceGraffitiBoard || traceGraffitiLayer;
    if (!traceTarget || !row) return;
    const item = normalizeTraceRow(row);
    if (!item.body.trim()) return;
    if (traceSeenIds.has(item.id)) return;
    traceSeenIds.add(item.id);

    const el = document.createElement('div');
    el.className = `trace-graffiti trace-list-item trace-style-${Math.abs(item.style_no) % 5}`;
    el.dataset.traceId = item.id;
    el.textContent = item.body;
    el.title = `${item.display_name} // ${item.employee_id}`;
    if (fresh) el.classList.add('is-new');
    traceTarget.appendChild(el);

    while (traceTarget.querySelectorAll('.trace-graffiti').length > TRACE_MAX_ITEMS){
      const first = traceTarget.querySelector('.trace-graffiti');
      if (!first) break;
      traceSeenIds.delete(first.dataset.traceId);
      first.remove();
    }

    traceTarget.scrollTop = traceTarget.scrollHeight;
  }

  function makeTracePayload(body){
    const employee = getTraceEmployee();
    const mobile = window.matchMedia('(max-width:720px)').matches;
    return {
      employee_id: employee && employee.employeeId ? employee.employeeId : 'NO-ID',
      display_name: employee && employee.name ? employee.name : 'UNKNOWN',
      body: body.slice(0, TRACE_TEXT_MAX),
      x_percent: Math.round((mobile ? 7 + Math.random()*58 : 8 + Math.random()*64) * 10) / 10,
      y_percent: Math.round((8 + Math.random()*76) * 10) / 10,
      rotate_deg: Math.round((Math.random()*32 - 16) * 10) / 10,
      font_size: Math.floor((mobile ? 13 : 15) + Math.random()*8),
      style_no: Math.floor(Math.random()*5)
    };
  }

  async function loadTraceGraffiti(){
    if (!traceClient) return;
    const { data, error } = await traceClient
      .from(TRACE_TABLE)
      .select('id, employee_id, display_name, body, x_percent, y_percent, rotate_deg, font_size, style_no, created_at')
      .order('created_at', { ascending:false })
      .limit(TRACE_MAX_ITEMS);

    if (error){
      setTraceStatus(`TRACE 연결 대기: ${error.message}`);
      return;
    }

    if (Array.isArray(data)){
      data.reverse().forEach(row => renderTraceGraffiti(row, false));
      if (data.length) setTraceStatus('낙서장 기록을 불러왔습니다.');
      else setTraceStatus('아직 남은 흔적이 없습니다.');
    }
  }

  function initTraceGraffiti(){
    updateTraceIdentity();
    if (!redRoute) return;
    if (traceInitStarted) return;
    if (!window.supabase || !window.supabase.createClient){
      setTraceStatus('Supabase 스크립트 로딩 대기 중.');
      return;
    }

    traceInitStarted = true;
    traceClient = getPortalSupabaseClient();
    if (!traceClient){
      traceInitStarted = false;
      setTraceStatus('Supabase 연결을 확인하세요.');
      return;
    }
    loadTraceGraffiti();

    traceChannel = traceClient
      .channel('voxtek-graffiti-live')
      .on('postgres_changes', { event:'INSERT', schema:'public', table:TRACE_TABLE }, payload => {
        renderTraceGraffiti(payload.new, true);
        setTraceStatus('새 흔적이 수신되었습니다.');
      })
      .subscribe(status => {
        if (status === 'SUBSCRIBED') setTraceStatus('LIVE TRACE 연결 완료.');
      });
  }

  async function submitTraceGraffiti(){
    if (!redRoute) return;
    updateTraceIdentity();
    if (!traceCanWrite()){
      setTraceStatus('이 계정은 아직 작성 권한이 없습니다.');
      return;
    }

    const text = traceInput ? traceInput.value.trim().replace(/\s+/g, ' ') : '';
    if (!text){
      setTraceStatus('남길 문장을 입력하세요.');
      return;
    }
    if (text.length > TRACE_TEXT_MAX){
      setTraceStatus(`${TRACE_TEXT_MAX}글자까지만 작성할 수 있습니다.`);
      return;
    }

    initTraceGraffiti();
    if (!traceClient){
      setTraceStatus('Supabase 연결을 확인하세요.');
      return;
    }

    const payload = makeTracePayload(text);
    if (traceSend) traceSend.disabled = true;

    const { data, error } = await traceClient
      .from(TRACE_TABLE)
      .insert(payload)
      .select()
      .single();

    if (traceSend) traceSend.disabled = false;

    if (error){
      setTraceStatus(`등록 실패: ${error.message}`);
      return;
    }

    if (traceInput) traceInput.value = '';
    if (data) renderTraceGraffiti(data, true);
    setTraceStatus('낙서장에 남았습니다.');
  }

  window.recordLoginLog = recordLoginLog;
  window.updateTraceVisibility = updateTraceVisibility;
  window.closeTracePanel = closeTracePanel;
  window.toggleTracePanel = toggleTracePanel;
  window.initTraceGraffiti = initTraceGraffiti;
  window.submitTraceGraffiti = submitTraceGraffiti;
  window.getPortalSupabaseClient = getPortalSupabaseClient;
  Object.assign(window.VoxtekError || (window.VoxtekError = {}), {
    trace: { recordLoginLog, updateTraceVisibility, closeTracePanel, toggleTracePanel, initTraceGraffiti, submitTraceGraffiti, getPortalSupabaseClient }
  });
})();
