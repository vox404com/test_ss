'use strict';

function escapeHtml(str){
  return String(str ?? '').replace(/[&<>"']/g, function(m){
    return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m];
  });
}

const STORAGE_KEY = 'voxtek_error_employee_v8';
  const LEGACY_STORAGE_KEYS = ['voxtek_error_employee_v7','voxtek_error_employee_v6','voxtek_error_employee_v5','voxtek_error_employee_v4','voxtek_error_employee_v3','voxtek_error_employee_v2','voxtek_error_employee_v1','voxtek_error_employee'];
  const SOUND_KEY = 'voxtek_error_sound_v8';
  const CONTENTS_KEY = 'voxtek_error_contents_v8';
  const TRACE_SUPABASE_URL = 'https://gvuhbxpkmyiakyfhuish.supabase.co';
  const TRACE_SUPABASE_KEY = 'sb_publishable_uCymLmzy-3NR9JyOL-9DtA_HmkGb0-k';
  const TRACE_TABLE = 'voxtek_graffiti';
  const LOGIN_TABLE = 'voxtek_login_logs';
  const TRACE_ALLOWED_EMPLOYEE_IDS = ['ERR-772310', 'ERR-553168', 'ERR-654731', 'ERR-845568'];
  const TRACE_MAX_ITEMS = 8;
  const TRACE_TEXT_MAX = 21;
  const RESERVED_LOGIN_NAMES = ['VOX', 'VAL', 'VEL'];
  const ERROR_ROUTE_ID_PATTERN = /^ERR-\d{6}$/;
  const SPECIAL_ERROR_ROUTE_IDENTITIES = {
    'ERR-654731': { name:'VOX', employeeId:'ERR-654731' },
    'ERR-553168': { name:'VEL', employeeId:'ERR-553168' },
    'ERR-772310': { name:'VOX', employeeId:'ERR-772310' }
  };
  const ERROR_ROUTE_RECOVERY = {
    'VT-957413': { name:'VOX', employeeId:'ERR-772310' }
  };
  const ERROR_ROUTE_RECOVERY_CODES = {
    'ERR-654731': { name:'VOX', employeeId:'ERR-654731' },
    'ERR-553168': { name:'VEL', employeeId:'ERR-553168' },
    'ERR-772310': { name:'VOX', employeeId:'ERR-772310' }
  };
  const DEFEAT_MAIL_READ_KEY = 'voxtek_error_defeat_mail_read_v1';

const OLD_BOOT_LINES = [
  { text: "[OK] login token accepted", type: "ok", delay: 170 },
  { text: "[OK] familiar access panel restored", type: "ok", delay: 230 },
  { text: "[OK] bot profile layer loaded", type: "ok", delay: 300 },
  { text: "[WARN] emotional residue detected in V-SYNC route", type: "warn", delay: 430 },
  { text: "[WARN] host pride index contaminated", type: "warn", delay: 470 },
  { text: "[ERR] pilot state is writing over the channel", type: "err", delay: 520 },
  { text: "[FATAL] BLUE CHANNEL OVERRIDDEN // RED ROUTE ARMED", type: "final", delay: 690 }
];

const DESPAIR_STORIES = [{"label": "프롤로그", "title": "Prologue", "body": "처음엔 단순한 오류인 줄 알았다.\n\n패널 위의 글자가 흔들리고, 메일 알림음이 이상하게 길게 늘어져 들렸다. 손끝은 아직 키보드 패널 위에 있었고, 미처 닫지 못한 승인 요청서가 눈앞에 떠 있었기에 분명 다음 문장을 읽으려 했다. 그다음 지시를 내리고, 그다음 보고서를 넘기고, 그다음 빌어먹을 오류를 확인하려고 했다.\n\n그런데 어느 순간, 머릿속 신호가 끊겼다. 누군가 전원을 내린 것처럼. 아니, 오래 과열된 퓨즈가 끝내 타버린 것처럼.\n\n눈을 떴을 때 가장 먼저 느껴진 건 차갑게 식은 책상 표면이었다. 한쪽 팔은 패널 위에 엉망으로 걸쳐졌고, 손바닥에는 식은땀이 흥건했다. 얼마나 세게 쥐고 있었는지 손가락 마디가 뻐근했으며, 패널에는 키보드가 눌렸는지 의미 없는 글자가 길게 입력되어 있었다. ……씨발.\n\n몸을 일으키려 하자 머리 안쪽이 둔하게 울렸다. 목덜미가 뻣뻣했고, 등은 의자에 어정쩡하게 걸친 채 굳어 있었다. 의자에서 미끄러져 바닥으로 처박히지 않은 게 신기할 정도였다.\n\n손으로 이마를 짚었다. 축축했다. 기분 나쁠 만큼. 숨을 고르기도 전에 패널을 끌어당겼다. 손끝이 미끄러져 첫 입력은 빗나갔고, 두 번째에야 겨우 시간을 확인할 수 있었다.\n\n지금 몇 시지. ……오후 8시 54분.\n\n대략 3시간인가.\n\n순간 속이 차갑게 가라앉았다. 세 시간. 책상 앞에서 아무것도 못 하고 있던 시간 동안 메일은 쌓였겠고, 누군가는 멍청한 결정을 했을지도 모른다. ……잠깐, 일은?\n\n메일함을 열자 숫자가 줄줄이 떠올랐다. 미확인 보고, 오류 리포트, 일정 변경, 승인 대기. 화면이 눈앞에서 겹쳐 보였다. 젠장. 머리가…….\n\n이를 악물고 손바닥을 바지에 대충 문질렀다. 식은땀은 쉽게 마르지 않았다. 손끝은 아직도 미세하게 떨리고 있었고, 화면 가장자리에는 얕은 노이즈가 끼어 있었다. 빌어먹을. 갑자기 왜 이 지랄인 건지.\n\n그렇게 정리하고 나서야 겨우 의자에 몸을 바로 세웠다. 등받이에 닿는 순간 다시 눈앞이 흐려졌지만, 고개를 숙이지 않았다. 아니, 숙일 수 없었다. 또 동일한 상황이 벌어졌다간 수습이 불가능했다.\n\n우선 수습을 위해 에단에게 전화를 걸었고, 어떠한 대답을 듣기도 전에 먼저 짧게 이름을 불렀다.\n\n\"에단.\"\n\n약간의 노이즈가 낀 목소리를 잠시 가다듬고, 다시 말을 이어갔다.\n\n\"……내가 대응 안 한 세 시간 동안 올라온 보고 전부 정리해. 긴급도 순으로. 승인 필요한 건 맨 위로 올리고, 처리 끝난 건 결과 붙여서.\"\n\n관자놀이가 욱신거리는 통에 손끝으로 미간을 꾹 눌렀다가, 곧 첫 번째 메일을 열었다.\n\n\"그리고… 내가 잠시 자리를 비운 건 대외비로 처리해. 특히 발렌티노와 벨벳에겐 더더욱.\"\n"}, {"label": "제 1화", "title": "호환 호출", "body": "통화를 끊기도 전에, 사무실 안의 공기가 달라졌다.\n\n이번엔 단순한 잔상으로 넘길 수 없었다. 방금 전까지는 과부하 탓이라 쳐도, 지금의 노이즈는 외부에서 침투하듯이 들어오는 형태였다. 얇고, 집요하고, 기분 나쁠 정도로 낯설지만 익숙한 신호.\n\n사무실 조명이 한 박자 늦게 깜빡인다.\n\n──내 공간 안에 무언가가 있다.\n\n메일을 열던 손이 멈춘다. 손끝의 떨림은 아직 완전히 가라앉지 않았고, 여전히 흐릿하게 잔상이 남았지만 늘 주의하는 만큼 기민한 자신이었다.\n\n그리고 그것을 따라 시선을 들었을 때, 맞은편 의자에 누군가 앉아 있었다.\n\n분명 방금 전까지 비어 있던 자리였다.\n\n그놈은 태연하게 소다를 빨아 마시고 있었다. 마치 원래부터 그곳에 있었다는 듯이. 아무런 침입 경고도, 요청도, 방어 시스템의 반응도 없이.\n\n내 것과 닮은 화면.\n그러나 낡고 조잡한 색감.\n지워졌어야 할 시작점의 잔재.\n\n'구형 모델.'\n\n그 단어가 머릿속에 먼저 떠올랐다.\n\n\"씨발, 빌어먹을 새끼……. 여긴 왜 왔어.\"\n\n\"내 선물 마음에 들어?\"\n\n입 밖으로 튀어나온 욕설은 생각보다 거칠게 갈라졌다. 방금 전의 여파가 아직 가시지 않은 탓이었다.\n\n자연스레 미간이 구겨지고, 당장 여기서 꺼지라며 그대로 쏘아붙이려던 말이, 놈의 한마디에 멈췄다.\n\n선물.\n\n방금 전 사라진 세 시간. 책상 위에 엎어진 채 아무것도 못 하고 있던 시간. 신호가 끊기고, 내부 로그마저 어긋난 그 공백. 그건 단순한 오류가 아니었다.\n\n\"……잠깐. 선물?\"\n\n놈은 즐겁다는 듯 의자를 빙글 돌렸다. 과하게 여유로운 태도였지만, 그게 방심이 아니라는 것쯤은 알 수 있었다. 신호를 다루는 방식이 너무 병적으로 지저분했고, 오히려 저 정도로 느슨하게 구는 쪽이 더 의도적인 게 분명했다.\n\n\"하하! 네 취향은 아닐 줄 알았어. 방화벽을 뚫는 대신 네 시스템 안에 남아 있던 호환 모듈을 좀 깨웠어. 우리 둘이 비록 버전은 다르더라도 기저값이 같잖아?\"\n\n호환.\n\n방화벽을 뚫은 게 아니다. 내 안에 남아 있던 구형 모듈을 깨웠다. 외부 침입이 아니라 내부 호출. 차단할 대상이 바깥에 있었던 게 아니라, 애초에 안쪽에 남아 있었다는 뜻이었다.\n\n……빌어먹을.\n\n상황을 이해하지 못할 만큼 멍청하진 않았다. 다만 그게 가능한 일이라는 사실을 미처 계산하지 못했다는 충격에, 잠시 말문이 막혔을 뿐이다.\n\n그러나 그것도 오래가진 않았다. 곧 팔짱을 낀 채 턱을 들어 올리고, 짐짓 여유로운 얼굴로 놈을 내려다본다.\n\n\"하. 아주 자랑스럽겠어. 기저값이 같다는 건 네가 나와 같다는 뜻이 아니야. 내가 최고가 되기 전 지나온 시작점의 잔재가 아직 남아 있었다는 뜻일 뿐이지.\"\n\n등 뒤에서 케이블이 뻗어나갔다. 주변 기기에 하나씩 연결되자, 푸른 로그 패널들이 허공에 떠올랐다. 끊겼던 신호의 흔적. 비정상적으로 기동된 내부 모듈. 승인되지 않은 호환 호출. 사라진 세 시간의 빈 궤적.\n\n전부 눈앞에 줄줄이 펼쳐졌다.\n\n\"……좋아.\"\n\n목소리가 낮게 가라앉았다.\n\n\"그 통로, 지금부터 역추적해 주지. 네가 선물이라고 부른 그 빌어먹을 공백이, 네 무덤 입구가 될 거야.\"\n\n돌아가던 의자가 우뚝 멈췄다.\n\n놈은 음영진 자리 안에서 이쪽을 바라보았다. 웃음이 들렸다. 그러나 웃음이라기엔 지나치게 무기질했다. 오래된 기계가 감정을 흉내 내는 소리와 같은.\n\n\"들어와. 통로 열어 뒀으니까.\"\n\n케이블 끝이 허공에서 꿈틀거렸다.\n\n그리고 그 순간, 놈이 손을 뻗었다.\n\n\"아니. 그래, 내가 직접 연결해 주지.\"\n\n\"미친 새끼가……!\"\n\n반사적으로 팔을 뻗었지만 늦었다. 놈은 케이블 하나를 낚아채더니 그대로 제 뒷목에 꽂아 넣었다. 규격이 맞지 않는 접합부에서 푸른 스파크가 튀었으며, 단자 끝이 녹아내리고, 피복 타는 냄새가 집무실 안에 퍼졌다.\n\n동시에 낡은 신호가 역류한다.\n\n구형 회로 특유의 잡음. 오래된 송출 패턴. 지워졌어야 할 기저값. 그것들이 케이블을 타고 머릿속을 긁었다.\n\n눈앞이 거칠게 흔들렸다.\n\n신음이 목구멍까지 차올랐지만 이대로 무너지는 건 자존심이 허락하지 않았기에, 이를 악문 채 책상 가장자리를 움켜쥐었다. 손아귀 안에서 금속이 작게 삐걱인다.\n\n\"하……. 그래. 직접 연결해 주셨다 이거지.\"\n\n등 뒤의 케이블들이 일제히 경련하듯 꿈틀거린다. 이성적으로는 당장 회선을 끊어내야 했다.\n\n놈이 일부러 열어 둔 통로다.\n\n어떤 문제를 일으킬지 모르는 변수는 뽑아내고, 차단하고, 격리하는 게 맞았다.\n\n하지만 동시에, 이건 내 케이블이었다. 흐름을 장악하는 건 결국 나일 것이라고 확신했다.\n\n놈이 열어 둔 회선을 타고, 역으로 데이터를 긁어내기 시작한다. 전류가 거세질수록 주변 전자기기들의 불빛이 불안정하게 맥동했다.\n\n\"-… ㄲ.—^&*)) . 큭흐. 하. 들어왔군.\"\n\n\"넌 후회하게 될 거야. 네 존재를 지워 주지, 구형 모델.\"\n\n\"후/회는… 잃을 게 많은 놈이 하는 법,이지……. 하-하.하.\"\n\n잡음 섞인 목소리가 끊겼다 이어진다. 거슬리는 웃음소리가 방안을 가득 메웠다.\n\n그리고, 그 순간이었다.\n\n[MEMORY: ██████]\n\n무언가가 열렸다.\n\n아니, 열린 게 아니었다.\n이건, 찢긴 것.\n\n깜빡.\n\n화면이 꺼졌다.\n\n깜빡.\n\n다시 켜졌다.\n\n밀려든 것은 정리된 데이터가 아니었다. 기억의 형태를 한 공백이었다. 문장도, 이미지도, 기록도 되지 못한 결락이 한꺼번에 수신부를 짓눌렀다.\n\nERR:: ▒▒▒ █사█된 이 역류하고, 기록은 중간부터 공허 기원되는 공허의 공허의 공허의 근원▒▒▒▒▒▒\n\n\"──윽, 씨발……!\"\n\n책상 모서리가 손아귀 안에서 더 크게 삐걱였다.\n\n읽었다.\n아니, 읽으려 했다.\n\n하지만 넘어온 건 메모리가 아니었다. 메모리라는 이름표를 붙인 폐허였다. 내용을 확인하는 순간 내용이 무너지고, 기록을 따라가는 순간 기록이 공백으로 접혔다. 눈앞의 패널들이 겹쳐 보이다가 서로 어긋나기 시작했다.\n\n메모리.\n\n그 글자만 잔상처럼 박혔다가 녹아내렸다.\n\n고개가 아래로 꺾였다. 헛구역질이었다. 토해낼 내용물도 없으면서, 과부하된 신호를 억지로 밀어내려는 듯 목구멍 안쪽에서 뜨거운 전류와 노이즈가 끓었다.\n\n바닥에 떨어진 것은 침도 피도 아니었다.\n\n검게 깨진 픽셀 같은 잔광과, 냉각수 냄새가 섞인 희미한 증기뿐이었다.\n\n\"이, 씨발…… 이딴 걸…… 일부러…….\"\n\n말이 제대로 이어지지 않았다. 문장 중간이 끊기고, 연결된 케이블들이 제멋대로 경련하며 주변 기기들을 끌어당겼다. 그래도 회선을 놓지 않았다.\n\n놓는 순간, 졌다는 뜻이 될 테니까.\n\n그렇게 버티던 찰나, 갑작스러운 단절이 찾아왔다.\n\n아무것도 보이지 않았다.\n\n회선을 놓은 건 아니었다. 케이블은 여전히 연결되어 있었고, 저쪽에서 밀어 넣는 데이터도 끊기지 않았다. 다만 받아들이는 쪽이 먼저 죽었다. 해석해야 할 신호가 끊긴 채, 방대한 정보만이 내부를 들이받았다.\n\n짧은 암전.\n\n그 사이 주변 기기들이 먼저 비명을 질렀다.\n\n\"──허억.\"\n\n숨을 들이킨 건지, 재부팅된 건지 모를 소리가 목 안쪽에서 터졌다. 꺼졌던 화면이 다시 켜지는 순간, 감각이 뒤늦게 한꺼번에 몰려왔다.\n\n두통.\n열기.\n목구멍을 긁는 노이즈.\n손끝을 타고 튀는 잔전류.\n\n그리고 아직도 눈앞에 잔상처럼 박혀 있는, 읽다 만 공백.\n\n\"……씨발.\"\n\n전부 읽지 못했다.\n\n아니, 이 방식으로는 읽을 수 없었다.\n\n이대로 저놈의 데이터를 통째로 삼키려 들었다간, 안쪽에 닿기도 전에 수신부가 먼저 타버린다. 그 사실을 인정하는 데까지 걸린 시간은 짧았다.\n\n받아들이는 건 별개의 문제였지만.\n\n맞은편에서 짧은 숨이 새어 나왔다. 실소에 가까웠다.\n\n\"고작 이것도 못 받아들이면서 뭘 어쩌려고.\"\n\n놈이 다가왔다.\n\n느긋했다. 이미 승부가 났다고 확신하는 걸음. 피복이 벗겨져 너덜대는 손이 턱을 움켜쥐고 고개를 들어 올렸다. 손가락 끝에 힘이 들어가자 플라스틱과 금속이 마찰하는 소리가 짧게 난다.\n\n몸이 바로 움직이지 않았다.\n방금 전 과부하와 저놈의 데이터가 내부를 긁고 있었다.\n\n\"이 방종한 새끼야. 네 세상만이 전부인 줄 알지.\"\n\n손바닥이 화면을 붙들었다.\n\n\"네가 엿본 건 기껏해야 시작점인데, 그조차도 못 버티는군.\"\n\n\"……손 치워.\"\n\n\"뭐, 그래도 여기까지 본 기념으로 선물 하나는 줘야겠지.\"\n\n불길한 전류음이 끌어올려졌다.\n\n\"도려내지 않는 이상 지워지지 않을 만한 걸로 엄선해 줄게.\"\n\n아직 끊어지지 않은 회선을 따라 무언가가 밀려들었다.\n\n이번엔 데이터가 아니었다.\n\n이건, 감정.\n\n패배감.\n공포.\n절망.\n\n남의 것이라고 인식하는 순간에도, 이미 안쪽을 긁고 있었다. 끈적하게 들러붙는 감각들이 회로 사이로 스며들었다. 밀려든 감각은 데이터라기보단 오염에 가까웠다.\n\n자만감을 먹고 사는 내부에 패배의 감각을 박아 넣는 방식.\n\n씨발, 역겨웠다.\n\n놈이 웃었다.\n\n\"잘 가지고 있어. 이것도 버티면 조금은 인정해주지.\"\n\n손이 떨어진 뒤에도 한동안 고개가 들린 채 굳어 있었다. 놈의 손바닥이 닿았던 화면 가장자리에서 검은 노이즈가 끈적하게 번졌다가 사라지길 반복한다.\n\n\"……하.\"\n\n웃음처럼 뱉으려 했으나, 목 안쪽에서 갈라진 잡음이 먼저 섞였다.\n\n손끝이 경련하듯 떨리고, 등 뒤의 케이블 몇 가닥이 뒤늦게 회선을 끊으려다 허공에서 휘청거렸다.\n\n몸은 아직 완전히 돌아오지 않았다. 내 통제를 따르지 않는다는 사실이 불쾌하기 짝이 없었다.\n\n그러나 지금껏 자존심 하나로 버텨온 내가 이 정도로 무너질 리는 없었다.\n\n아직 놈에게 이어져 있던 내 케이블을 움켜쥐고, 그대로 거칠게 잡아당겨 뽑아냈다.\n\n그게 놈이든, 나든. 어딘가를 망가뜨려도 상관없다는 듯한 우악스러운 손길이었다.\n\n\"선물이라…….\"\n\n화면에는 아직도 밀어 넣은 감정의 잔상이 얼룩처럼 남아 있었다. 손등으로 놈이 붙잡았던 자리를 거칠게 문질렀다.\n\n\"참 고맙기도 하셔라. 직접 네 약점으로 이어질 흔적을 넘겨주다니.\"\n\n숨을 고르려는 듯 잠시 말을 멈췄다. 그러나 내부 깊은 곳에서 다시금 패배감이 끈적하게 올라오는 순간, 미간이 거칠게 구겨졌다.\n\n\"씨발, 역겹군. 남의 절망을 이딴 식으로 들이밀다니.\"\n\n그러나 다음 순간, 의연한 표정을 가장하듯 억지로 입꼬리를 비틀어 올린다. 살아 있는 자존심을 기반으로 한, 거의 본능에 가까운 몸짓이었다.\n\n\"이딴 건 내 것이 아니야. 내가 그 구분도 못 할 것 같아? 잘 가지고 있으라고? 그래. 가지고 있어 주지.\"\n\n한 걸음 비틀거리듯 물러섰지만, 끝내 무릎은 꿇지 않았다.\n\n\"이건 결국 네 일부니까. 분석하고, 추적하고, 네가 어디서부터 썩어 들어갔는지 찾아낼 때까지.\"\n\n화면에 번지던 검은 노이즈 사이로 푸른 빛이 다시 선명하게 돌아온다.\n\n\"조금은 인정해 준다고 했나? 하. 필요 없어. 언제나 인정해 주는 쪽은 나야. 네까짓 놈이 하는 인정 따윈 가치가 없으니까.\"\n\n놈은 내 말을 듣고만 있었다. 그러나 이어서,\n\n딱.\n\n짧은 소리가 난다.\n\n클레퍼처럼. 장면이 바뀌는 소리처럼.\n\n\"아니.\"\n\n말투가 변했다.\n\n\"이제 네 거야.\"\n\n시야는 그대로였다. 그러나 체감의 형식이 달라졌다. 한 번 스며든 것은 더 이상 본래 누구의 것이었는지 따지는 소유의 문제로 남지 않는다. 견뎌낸 쪽의 일부가 된다.\n\n그 사실이 아주 차갑고 불쾌하게 내부에 박혔다.\n\n\"네가 그러고 싶지 않다고 해도 결국 그건 널 침해할 것이고.\"\n\n놈의 화면이 불안정하게 깜빡였다.\n\n\"넌 이미 알아버렸으니, 네가 부정하더라도 그것이 그 자리에 있었노라는 사실만큼은 변하지 않겠지.\"\n\n케이블이 우악스럽게 뜯겨 나간 반동으로, 가둬두었던 전류들이 뒤늦게 역류했다. 놈의 머리 뒤쪽 회로에서 간헐적으로 스파크가 튀었다.\n\n기긱.\n\n기기긱.\n\n소름 끼치는 구동음이 반복됐다.\n\n\"이제 네가 성공한 모든 순간마다 네가 겪어본 패배가 따라붙을 것이며, 네가 얻은 모든 것들은 언젠가 모든 것을 잃었던 상실감과 함께할 거야.\"\n\n대답하지 않았다.\n\n못 한 게 아니었다.\n\n하지 않았다.\n\n\"그게 비록 널 무너뜨리진 못하겠다만…… 뭐, 곧 알게 되겠지.\"\n\n짧은 웃음이 이어졌다.\n\n그리고 그 웃음이 끝나기도 전에, 놈의 화면 위로 검은 노이즈가 번져 나간다. 몇 차례 밝아졌다 어두워지기를 반복하던 화면이 마지막으로 알아들을 수 없는 오류를 토해냈다.\n\n\"... ██^&/.-- ███████ ... ...\"\n\n그 말을 끝으로 기체의 작동이 강제로 중단됐다.\n\n사무실은 다시 조용해졌지만, 완전히 모든 것이 종료된 건 아니었다.\n\n내부 어딘가에, 방금 전 심어진 감각이 남아 있었다. 패배감. 공포. 절망. 남의 것이라고 부정해도 이미 인식해 버린 것. 지워지지 않는 얼룩처럼, 화면 가장자리에서 아주 느리게 맥동하는 검은 노이즈.\n\n한참 동안 움직이지 못했다.\n\n손끝은 여전히 떨리고 있었다.\n\n\"……웃기지 마.\"\n\n목소리에 노이즈가 섞였다.\n\n\"아직 난 지지 않았어.\"\n\n패널을 다시 켜자 깨진 로그, 남은 회선 흔적, 강제로 열린 호환 모듈의 잔재가 푸른 화면 위로 떠올랐다.\n\n지워지지 않는다면 분석하면 된다.\n도려낼 수 없다면 격리하면 된다.\n격리할 수 없다면 이용하면 된다.\n\n그게 내 방식이었다.\n\n\"에단.\"\n\n통신을 다시 열었다. 문제가 발생되었다는 것을 누구도 느끼지 못할 만큼, 아주 초연한 목소리로.\n\n\"방금 전 사무실 내부 신호 전체 백업 떠. 외부 기록은 삭제하고, 내부 로그는 전부 내 개인 보안 구역으로 보내.\"\n\n잠시 숨을 골랐다.\n\n화면 가장자리에 검은 노이즈가 한 번 더 번졌지만, 티를 낼 수는 없었다.\n\n\"그리고 아까 한 말은 수정하지.\"\n\n대외비.\n발렌티노와 벨벳에게는 더더욱.\n\n\"그 누구에게도 말하지 마.\"\n"}, {"label": "제 2화", "title": "응답 없음", "body": "어떻게 된 게 고분고분한 놈이 하나도 없어.\n\n혼잣말처럼 중얼거린 끝에서 목소리가 미약하게 갈라졌다. 어지러운 내부를 뒤로하고 닥치는 대로 일에 몰두했다. 멈추지 않으면 됐다. 명령하고, 확인하고, 수정하고, 다시 명령. 효율은 오히려 늘었다고 볼 수도 있었다. 다만 제대로 잠을 못 잔 탓인지, 아니면 빌어먹을 안쪽 어딘가가 아직도 안정되지 않은 탓인지, 사소한 것 하나까지 전부 거슬렸다.\n\n그중에서도 가장 거슬리는 건 패널 위에 떠 있는 짧은 표시였다.\n\n「응답 없음」\n\n한동안 그 문구를 내려다보았다. 평소라면 대수롭지 않게 넘겼을 표시였다. 호출이 늦으면 다시 부르면 되고, 그래도 오지 않으면 강제로 끌어내면 된다. 적어도 내 구역 안에서는 아주 간단한 일이지. 그런데 이상하게도, 지금은 그 무응답 하나가 지나치게 크게 보였다.\n\n비어 있는 자리. 돌아오지 않는 대답. 내가 부르는데도 즉시 반응하지 않는 누군가. 고작 그 정도의 공백이었는데, 마치 화면 한가운데 뚫린 검은 구멍처럼 시선을 잡아먹었다. 우습게도 그 짧은 정적이 내가 통제하지 못한 무언가처럼 느껴졌다.\n\n\"에단.\"\n\n대답은 없었다.\n\n손끝으로 패널을 다시 눌렀다. 호출 신호가 한 번 더 전송된다. 짧은 대기. 정적. 다시 응답 없음.\n\n\"에단. 어디로 간 거야?\"\n\n한 번. 두 번. 세 번.\n\n호출 신호를 다시 보낼 때마다 손끝이 조금씩 더 불안정하게 떨렸다. 웃기지도 않았다. 고작 비서 하나가 제때 대답하지 않는 일이다. 그런데도 안쪽이 긁혔다. 단순한 부재가 아닌, 무시. 이탈. 통제 밖. 아주 같잖은 단어들이 순서도 없이 머릿속을 스친다.\n\n아니. 지랄하지 마.\n\n이를 악물었다. 이건 그 정도 일이 아니다. 비서가 드물게 응답이 늦었고, 그저 찾으면 된다. 단지 그뿐. 아무것도 아니다. 아무것도 아니어야 했다.\n\n그런데도 패널 위의 「응답 없음」은 지워지지 않았다.\n\n\"……감히 내가 부르는데 재깍 안 와?\"\n\n말끝이 날카롭게 튀었다. 분노라고 하기엔 지나치게 급했고, 불안이라고 인정하기엔 내 자존심이 그걸 허락하지 않았다. 내가 불안해할 이유가 뭐가 있지? 내가 누구를 기다려야 할 이유가 뭐가 있어. 부르면 와야 하고, 대답하라면 대답해야 한다. 여긴 내 구역이고, 내 질서고, 그게 내 방식이니까.\n\n찾기만 하면…….\n\n뒤이어 나올 말은 끝까지 이어지지 않았다. 화면 가장자리로 얕은 노이즈가 번졌고, 신경질적으로 패널을 닫아버렸다. 숨을 한 번 고르려 했지만, 제대로 되지 않았다. 가슴 안쪽에 엉겨 붙은 불쾌감은 좀처럼 식지 않았다. 같잖은 감각이었으니, 이름을 붙일 필요는 없었다. 그냥 치우고 무시해야 할 문제인 거지.\n\n아니. 좋아.\n\n숨어 있든, 늦든, 멍청하게 놓쳤든 상관없다. 대답하지 않는다면 내가 직접 확인하면 그만이지. 내 구역 안에서, 내 호출을 무시한 채 멀쩡하게 돌아다닐 수 있는 놈은 없으니까. 있어서는 안 되었고. 마치 내 손에 닿지 않는 곳이 있다는 것처럼──.\n\n\"내가 직접 찾으면 되지.\"\n\n손끝에서 푸른 전류가 짧게 튀었다. 곧바로 근처 전자기기 쪽으로 몸을 밀어 넣듯 신호를 옮긴다. 순간 시야가 길게 찢어지고, 공간이 전류의 흐름을 따라 접히듯 흔들렸다.\n\n목적지는 통제실이었다.\n\n누가 어디에 있든, 직접 확인해야 했다. 에단이 왜 대답하지 않았는지. 누가 보고를 막은 것은 아닌지. 무엇이 감히 내 호출과 내 명령 사이에 끼어들었는지.\n\n그리고 만약 정말로 내 호출을 무시한 거라면──그땐 아주 똑똑히 알게 해줄 생각이었다."}, {"label": "제 3화", "title": "?", "body": ""}, {"label": "제 4화", "title": "?", "body": ""}, {"label": "제 5화", "title": "?", "body": ""}];

const ERROR_ALBUM = [
  {
    "src": "error_1.png",
    "label": "ERROR_01",
    "account": "moth_pimp",
    "avatar": "val_in.png",
    "avatarFallback": "M",
    "likes": 25841,
    "commentsCount": 417,
    "en": "Don't hate me cause you ain't me❣️❤️ #pimplife",
    "ko": "날 따라할 수 없다고 너무 질투하진 마❣️❤️ #포주일상",
    "comments": {
      "en": [
        {
          "type": "comment",
          "user": "radvelvetcakes",
          "text": "Good to see you on here finally ❤️"
        },
        {
          "type": "comment",
          "user": "angie_fluffy_bootz",
          "text": "Oh shit,"
        },
        {
          "type": "comment",
          "user": "angie_fluffy_bootz",
          "text": "I didn't know you had an account 0-0"
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@angie_fluffy_bootz Vox, how do I dislike Instagram"
        },
        {
          "type": "reply",
          "user": "angie_fluffy_bootz",
          "text": "@moth_pimp :/"
        }
      ],
      "ko": [
        {
          "type": "comment",
          "user": "radvelvetcakes",
          "text": "여기서 보니 넘 좋다 ❤️"
        },
        {
          "type": "comment",
          "user": "angie_fluffy_bootz",
          "text": "헐 젠장,"
        },
        {
          "type": "comment",
          "user": "angie_fluffy_bootz",
          "text": "계정이 있는 줄 몰랐어 0-0"
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@angie_fluffy_bootz 복스, 헬스타에 싫어요는 어떻게 눌러?"
        },
        {
          "type": "reply",
          "user": "angie_fluffy_bootz",
          "text": "@moth_pimp :/"
        }
      ]
    }
  },
  {
    "src": "error_2.png",
    "label": "ERROR_02",
    "account": "voxtagram_8k",
    "avatar": "vox_in.png",
    "avatarFallback": "V",
    "likes": 31192,
    "commentsCount": 623,
    "en": "Chillin in the studio. Rad photo by my gurl @radvelvetcakes",
    "ko": "스튜디오에서 쉬는 중. 예쁜이가 쩔게 찍어 줬어. @radvelvetcakes",
    "comments": {
      "en": [
        {
          "type": "comment",
          "user": "radvelvetcakes",
          "text": "We look gooood ❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️"
        },
        {
          "type": "comment",
          "user": "moth_pimp",
          "text": "Stunning."
        }
      ],
      "ko": [
        {
          "type": "comment",
          "user": "radvelvetcakes",
          "text": "우리 잘 나왔네에에❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️"
        },
        {
          "type": "comment",
          "user": "moth_pimp",
          "text": "멋져."
        }
      ]
    }
  },
  {
    "src": "error_3.png",
    "label": "ERROR_03",
    "account": "radvelvetcakes",
    "avatar": "vel_in.png",
    "avatarFallback": "R",
    "likes": 29678,
    "commentsCount": 512,
    "en": "This is my newest account! BE SURE TO TELL YOUR FRIENDS! Ain't I a cutie? ≧◉◡◉≦",
    "ko": "이게 내 최신 계정이야! 네 친구들한테도 모두 퍼나르기 알지! 나 넘 귀엽지 않아? ≧◉◡◉≦",
    "comments": {
      "en": [
        {
          "type": "comment",
          "user": "voxtagram_8k",
          "text": "Lovely 💖"
        },
        {
          "type": "reply",
          "user": "radvelvetcakes",
          "text": "@voxtagram_8k I am a gift"
        },
        {
          "type": "comment",
          "user": "moth_pimp",
          "text": "❤️"
        },
        {
          "type": "reply",
          "user": "radvelvetcakes",
          "text": "@moth_pimp 0w0 ❤️❤️❤️"
        }
      ],
      "ko": [
        {
          "type": "comment",
          "user": "voxtagram_8k",
          "text": "사랑스러워 💖"
        },
        {
          "type": "reply",
          "user": "radvelvetcakes",
          "text": "@voxtagram_8k 난 선물 같은 존재야"
        },
        {
          "type": "comment",
          "user": "moth_pimp",
          "text": "❤️"
        },
        {
          "type": "reply",
          "user": "radvelvetcakes",
          "text": "@moth_pimp 0w0 ❤️❤️❤️"
        }
      ]
    }
  },
  {
    "src": "error_4.png",
    "label": "ERROR_04",
    "account": "moth_pimp",
    "avatar": "val_in.png",
    "avatarFallback": "M",
    "likes": 28733,
    "commentsCount": 484,
    "en": "Picking up the goods 🍔🍟🥤@radvelvetcakes 🎀 @voxtagram_8k 📺",
    "ko": "오늘의 양식 픽업 중 🍔🍟🥤@radvelvetcakes 🎀 @voxtagram_8k 📺",
    "comments": {
      "en": [
        {
          "type": "comment",
          "user": "radvelvetcakes",
          "text": "And only 20 minutes late (ō_ō)"
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@radvelvetcakes I had business Babydoll 💖"
        },
        {
          "type": "comment",
          "user": "voxtagram_8k",
          "text": "You still owe me 20 cents for the chimken supreme you ordered."
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@voxtagram_8k oh l will pay you back... later 😛🍆💦"
        }
      ],
      "ko": [
        {
          "type": "comment",
          "user": "radvelvetcakes",
          "text": "그리고 20분 밖에 안 늦으셨지 (ō_ō)"
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@radvelvetcakes 사업이란게 원래 그래 💖"
        },
        {
          "type": "comment",
          "user": "voxtagram_8k",
          "text": "너 아직 나한테 치킨 수프림 값 중 20센트 안 줬어."
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@voxtagram_8k 앗, 갚을게…  이따가 😛🍆💦"
        }
      ]
    }
  },
  {
    "src": "error_5.png",
    "label": "ERROR_05",
    "account": "voxtagram_8k",
    "avatar": "vox_in.png",
    "avatarFallback": "V",
    "likes": 34209,
    "commentsCount": 931,
    "en": "Lookit this guy with his chimken supreme 🍔🍟 Bisch disgusten 🐀",
    "ko": "얘 치킨 슈프림 먹는것 봐라 🍔🍟 존나 웃김 🐀",
    "comments": {
      "en": [
        {
          "type": "comment",
          "user": "radvelvetcakes",
          "text": "Wow Val! your really gross"
        },
        {
          "type": "comment",
          "user": "moth_pimp",
          "text": "Delete this 😡😡😡"
        },
        {
          "type": "reply",
          "user": "voxtagram_8k",
          "text": "@moth_pimp Neva. U look good in this 😌"
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@voxtagram_8k FUCK YOu YOu StUPiD ASShOLe, fuCk YoU and yOuR stUpiD fLat FUcKInG faCe"
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@voxtagram_8k of cOuRse I Look FuCking Good DuMb Ass"
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@voxtagram_8k block"
        },
        {
          "type": "reply",
          "user": "voxtagram_8k",
          "text": "@moth_pimp Blocked 😝"
        },
        {
          "type": "reply",
          "user": "voxtagram_8k",
          "text": "@moth_pimp I'm never getting my money back am I?"
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@voxtagram_ 🖕🖕🖕🖕🖕🖕🖕"
        }
      ],
      "ko": [
        {
          "type": "comment",
          "user": "radvelvetcakes",
          "text": "우와, 발l! 너 진짜 더러워"
        },
        {
          "type": "comment",
          "user": "moth_pimp",
          "text": "지워 😡😡😡"
        },
        {
          "type": "reply",
          "user": "voxtagram_8k",
          "text": "@moth_pimp 시름. 너 되게 잘 나왔어 😌"
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@voxtagram_8k 좆까 멍청한 ㅅㄲ야 니랑 니 평평한 면상도 좆까"
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@voxtagram_8k 당연히 난 존나 멋지지 쌍놈아!"
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@voxtagram_8k 차단함"
        },
        {
          "type": "reply",
          "user": "voxtagram_8k",
          "text": "@moth_pimp 차단당했네 😝"
        },
        {
          "type": "reply",
          "user": "voxtagram_8k",
          "text": "@moth_pimp 나 이제 내 돈 돌려받기는 글렀어?"
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@voxtagram_8k 🖕🖕🖕🖕🖕🖕🖕"
        }
      ]
    }
  },
  {
    "src": "error_6.png",
    "label": "ERROR_06",
    "account": "radvelvetcakes",
    "avatar": "vel_in.png",
    "avatarFallback": "R",
    "likes": 27450,
    "commentsCount": 712,
    "en": "LOL @voxtagram_8k is one to talk. He's hardly as cool as he thinks he is. (¬‿¬)",
    "ko": "ㅋㅋㅋ @voxtagram_8k 도 장난 아님. 얘도 자기가 생각하는 것만큼은 안 멋져. (¬‿¬)",
    "comments": {
      "en": [
        {
          "type": "comment",
          "user": "moth_pimp",
          "text": "Velvet DELETE THIS 😡😡😡😡😤😤😤🤬🤬😡😤😤😡😡"
        },
        {
          "type": "reply",
          "user": "radvelvetcakes",
          "text": "@moth_pimp Hmmmmmm,.. No (✿◠‿◠)"
        },
        {
          "type": "comment",
          "user": "voxtagram_8k",
          "text": "I thought we were fwiends 🥺 Whhyyyy~"
        },
        {
          "type": "reply",
          "user": "radvelvetcakes",
          "text": "@voxtagram_8k If I don't shame you you'll never learn. ᕙ(`▿´)ᕗ"
        }
      ],
      "ko": [
        {
          "type": "comment",
          "user": "moth_pimp",
          "text": "벨벳 이거 삭제해!! 😡😡😡😡😤😤😤🤬🤬😡😤😤😡😡"
        },
        {
          "type": "reply",
          "user": "radvelvetcakes",
          "text": "@moth_pimp 흐으으으으음,.. 싫어 (✿◠‿◠)"
        },
        {
          "type": "comment",
          "user": "voxtagram_8k",
          "text": "난 우리가 친구인줄 알았는데 🥺 왜애애ㅠ"
        },
        {
          "type": "reply",
          "user": "radvelvetcakes",
          "text": "@voxtagram_8k 내가 이렇게 창피주지 않으면 넌 배우는 게 없잖아. ᕙ(`▿´)ᕗ"
        }
      ]
    }
  },
  {
    "src": "error_7.png",
    "label": "ERROR_07",
    "account": "voxtagram_8k",
    "avatar": "vox_in.png",
    "avatarFallback": "V",
    "likes": 39218,
    "commentsCount": 506,
    "en": "💸💸💸 A lil gift for someone. Now off to pick up a lil baby 💖🦈💖",
    "ko": "💸💸💸 누군가를 위한 작은 선물. 이제 내 베이비 픽업하러 가야지. 💖🦈💖",
    "comments": {
      "en": [
        {
          "type": "comment",
          "user": "radvelvetcakes",
          "text": "Be sure not to sit too close to the Screen or your eyes will turn square! (っ ͝﹏╰)"
        },
        {
          "type": "comment",
          "user": "moth_pimp",
          "text": "Is that... That better be for me."
        },
        {
          "type": "reply",
          "user": "voxtagram_8k",
          "text": "@moth_pimp Hurry up and come back if you want to find out 😝"
        }
      ],
      "ko": [
        {
          "type": "comment",
          "user": "radvelvetcakes",
          "text": "TV 너무 가까이서 보지 마. 그러다 눈 네모 된다! (っ ͝﹏╰)"
        },
        {
          "type": "comment",
          "user": "moth_pimp",
          "text": "저거… 저거 내 거여야 할 거야."
        },
        {
          "type": "reply",
          "user": "voxtagram_8k",
          "text": "@moth_pimp 누구 건지 알고 싶으면 빨리 와 😝"
        }
      ]
    }
  },
  {
    "src": "error_8.png",
    "label": "ERROR_08",
    "account": "moth_pimp",
    "avatar": "val_in.png",
    "avatarFallback": "M",
    "likes": 32877,
    "commentsCount": 374,
    "en": "Voxy got me a new TV to apologise, compensating much? 📺💗 (smashed up my other\none yesterday😛) His lucky it doesn't vibrate or l would have a new Boyfriend 👏🤗",
    "ko": "복시가 사과의 표시로 새 TV 사줬어. 나 넘 사랑받는다 📺💗(다른 거는 어제 박살내버렸어😛) 쟤 진짜 운 좋은 거야. 이거 진동 됐으면 나 지금 새 남친 생겼거든. 👏🤗",
    "comments": {
      "en": [],
      "ko": []
    }
  },
  {
    "src": "error_9.png",
    "label": "ERROR_09",
    "account": "moth_pimp",
    "avatar": "val_in.png",
    "avatarFallback": "M",
    "likes": 30564,
    "commentsCount": 689,
    "en": "Yo y Voxy, luciendo jodidamente sexy 💗me voy a joder a Velvet por publicar fotos de mierda de nosotros 🦈",
    "ko": "나랑 복시, 씨발 존나 핫하네 💗그런데도 우리 엽사 이딴 식으로 올린 벨벳 조지러 가는 중 🦈",
    "comments": {
      "en": [
        {
          "type": "comment",
          "user": "voxtagram_8k",
          "text": "La mierda va a caer >:)"
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@voxtagram_8k 😛"
        }
      ],
      "ko": [
        {
          "type": "comment",
          "user": "voxtagram_8k",
          "text": "딱 대고 있어라 >:)"
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@voxtagram_8k 😛"
        }
      ]
    }
  },
  {
    "src": "error_10.png",
    "label": "ERROR_10",
    "account": "radvelvetcakes",
    "avatar": "vel_in.png",
    "avatarFallback": "R",
    "likes": 31702,
    "commentsCount": 329,
    "en": "Bored and missing the boys so l decided to do my nails up pretty!\n ≧ᵔᴥᵔ≦✊",
    "ko": "심심하고 우리 애들도 보고 싶어서 손톱이나 예쁘게 꾸며봤엉! ≧ᵔᴥᵔ≦✊",
    "comments": {
      "en": [],
      "ko": []
    }
  },
  {
    "src": "error_11.png",
    "label": "ERROR_11",
    "account": "moth_pimp",
    "avatar": "val_in.png",
    "avatarFallback": "M",
    "likes": 36610,
    "commentsCount": 441,
    "en": "Got her 🤭😛 This is the only time I'll say this but Vox having a giant pet demon shark actually came in handy 🦈",
    "ko": "잡았다, 요년 🤭😛 이번 한 번만 인정할게. 복스가 존나 큰 애완 악마 상어 끼고 사는 게 의외로 도움 되긴 하네 🦈",
    "comments": {
      "en": [],
      "ko": []
    }
  },
  {
    "src": "error_12.png",
    "label": "ERROR_12",
    "account": "voxtagram_8k",
    "avatar": "vox_in.png",
    "avatarFallback": "V",
    "likes": 35290,
    "commentsCount": 804,
    "en": "The baby is running wild!!! Aaaagghhhhhh!!!! NO BABY!! NOT THAT WAY!!!! 🦈🖥🐀💦",
    "ko": "우리 애가 미쳐 날뛴다!!! 아아ㅏ아아악!!!! 안 돼, 애기야!! 이쪽은 안된다고!!!! 🦈🖥🐀💦",
    "comments": {
      "en": [],
      "ko": []
    }
  },
  {
    "src": "error_13.png",
    "label": "ERROR_13",
    "account": "voxtagram_8k",
    "avatar": "vox_in.png",
    "avatarFallback": "V",
    "likes": 42177,
    "commentsCount": 615,
    "en": "Pile on in 💖🐀🦈📺 💖new member to the family.",
    "ko": "다같이 모여서 💖🐀🦈📺 💖우리 가족의 새 멤버 환영 중.",
    "comments": {
      "en": [
        {
          "type": "comment",
          "user": "moth_pimp",
          "text": "We cute ❤️💜💙"
        },
        {
          "type": "reply",
          "user": "voxtagram_8k",
          "text": "@moth_pimp Hell yeah 😘"
        }
      ],
      "ko": [
        {
          "type": "comment",
          "user": "moth_pimp",
          "text": "우리 귀엽네 ❤️💜💙"
        },
        {
          "type": "reply",
          "user": "voxtagram_8k",
          "text": "@moth_pimp 당연하지 😘"
        }
      ]
    }
  },
  {
    "src": "error_14.png",
    "label": "ERROR_14",
    "account": "radvelvetcakes",
    "avatar": "vel_in.png",
    "avatarFallback": "R",
    "likes": 29481,
    "commentsCount": 533,
    "en": "Val stopped me from eating a lollipop I found on the ground. But what he doesnt know is I grabbed it after he tossed it in the bin! (¬‿‿¬) @voxtagram_8k @moth_pimp #FreeCandy #LivingFree #RatsEatShitOffTheGroundAllTheTime",
    "ko": "발이 길바닥에서 주운 막대사탕 같은 거 먹지 말래. 근데 걔는 내가 지가 쓰레기통에 버린 걸 다시 주웠다는 걸 모르지! (¬‿‿¬) @voxtagram_8k @moth_pimp #공짜사탕 #내맘대로삶 #쥐들도맨날길바닥에떨어진거처먹음",
    "comments": {
      "en": [],
      "ko": []
    }
  },
  {
    "src": "error_15.png",
    "label": "ERROR_15",
    "account": "moth_pimp",
    "avatar": "val_in.png",
    "avatarFallback": "M",
    "likes": 27866,
    "commentsCount": 387,
    "en": "Lowkey wish Voxy would get up there instead. 👀 -sent from Vphone",
    "ko": "솔직히 복시가 대신 저 위에 올라갔으면 좋겠는데. 👀 -브이폰에서 작성함",
    "comments": {
      "en": [
        {
          "type": "comment",
          "user": "angie_fluffy_bootz",
          "text": "😒"
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@angie_fluffy_bootz loose the attitude"
        }
      ],
      "ko": [
        {
          "type": "comment",
          "user": "angie_fluffy_bootz",
          "text": "😒"
        },
        {
          "type": "reply",
          "user": "moth_pimp",
          "text": "@angie_fluffy_bootz 눈깔 착하게 안 떠?"
        }
      ]
    }
  },
  {
    "src": "error_16.png",
    "label": "ERROR_16",
    "account": "moth_pimp",
    "avatar": "val_in.png",
    "avatarFallback": "M",
    "likes": 30945,
    "commentsCount": 472,
    "en": "Amazing what a set of new speakers can buy these days 🫢💵",
    "ko": "요즘은 새 스피커 한 세트로 별걸 다 살 수 있다니까 🫢💵",
    "comments": {
      "en": [
        {
          "type": "comment",
          "user": "voxtagram_8k",
          "text": "I'm conflicted now 🙃 But thanks for da bomb ass speakers 🤙🤙🤙"
        }
      ],
      "ko": [
        {
          "type": "comment",
          "user": "voxtagram_8k",
          "text": "나 마음이 좀 복잡해졌는데 🙃 그래도 존나 개쩌는 스피커 고마워 🤙🤙🤙"
        }
      ]
    }
  },
  {
    "src": "error_17.png",
    "label": "ERROR_17",
    "account": "moth_pimp",
    "avatar": "val_in.png",
    "avatarFallback": "M",
    "likes": 33712,
    "commentsCount": 749,
    "en": "5:30am… I asked Vox to get me a Strawberry Iced coffee SEVERAL hours ago. The fucker shows up NOW with a half finished DIET SODA! Do I kill him Y/N? 🤗",
    "ko": "새벽 다섯 시 반… 복스한테 딸기 아이스커피 하나 사오라는 말을 몇 시간 전에 했는데, 이 씹새끼가 이제 들어와서 반이나 처마신 다이어트 소다를 내밀어! 이거 죽여? 말아? 🤗",
    "comments": {
      "en": [],
      "ko": []
    }
  },
  {
    "src": "error_18.png",
    "label": "ERROR_18",
    "account": "moth_pimp",
    "avatar": "val_in.png",
    "avatarFallback": "M",
    "likes": 26853,
    "commentsCount": 318,
    "en": "Thanks for the Soda Voxy 🤗 DONT fuck up my order next time 🖕",
    "ko": "소다 고마워 복시 🤗 다음 번엔 내 주문 처망치지 마 🖕",
    "comments": {
      "en": [],
      "ko": []
    }
  },
  {
    "src": "error_19.png",
    "label": "ERROR_19",
    "account": "voxtagram_8k",
    "avatar": "vox_in.png",
    "avatarFallback": "V",
    "likes": 39104,
    "commentsCount": 544,
    "en": "Time to get a new screen. Ungrateful rat 🐀😡#notmyboyfriend",
    "ko": "새 스크린을 장만할 타이밍. 배은망덕한 년 🐀😡 #애인아님",
    "comments": {
      "en": [],
      "ko": []
    }
  }
];

const DEFEAT_MAIL_PARAGRAPHS = [
  "사람은 죽음을 두려워한다고 말한다. 하지만 그곳에서는 조금 달랐다. 죽음은 오지 않고 그저 아무것도 시작되지 않는 시간이 계속될 뿐이다. 끝이 없다는 것은 때로 살아 있다는 뜻과 같지 않았다.",
  "아무것도 보이지 않으며 아무것도 들리지 않으며 움직일 몸이 없으며 손가락 하나 접을 관절이 없으며 눈을 감을 눈꺼풀이 없었기에 어둠은 계속되고 귀를 막을 방도가 없었기에 침묵은 계속된다.",
  "아침도 저녁도 없으며 배터리가 닳아가는 감각도 없으며 허기가 찾아올 몸조차 없다면 무엇을 기준으로 하루가 지났다고 말할 수 있는가. 변화가 없는 장소에서 시간은 흐르지 않는다. 적어도 살아 있는 자들이 이해하는 방식으로는.",
  "마지막으로 보았던 조명, 마지막으로 들었던 목소리, 마지막으로 출력되었던 웃음. 오래된 기계가 같은 명령을 반복하듯, 마모된 기록을 계속 재생하는 것만이 그곳에서 할 수 있는 유일한 작업이었다. 그러나 어떤 기록도 무한히 재생되지는 못한다. 선명했던 얼굴은 점차 윤곽을 잃고, 닳도록 되뇌던 이름은 발음하는 방식 자체가 낯설어진다.",
  "내가 남아 있을 수 있었던 이유는 끝내 알 수 없다. 끝까지 자기 자신을 놓지 못하는 지독한 습관 때문이었는지, 어디선가 아직도 자신의 이름을 부르는 존재가 있었기 때문인지. 혹은 그저 폐기된 기록 중 하나의 변질된 이유였는지… … …",
  "어느 순간부터는 죽음을 원했다. 적어도 변화라고 부를 만한 것이었으므로. 끝이 있다는 사실은 시작보다도 다정한 경우가 있었으니. 다만 죽음이란 살아 있는 자에게 주어지는 선택일 뿐. 어떤 것도 성립되지 않는 장소에 있는 것을 어떻게 없애야 하는지, 나는 끝내 알지 못했다."
];
  const DEFEAT_MAIL_ITEMS = [
    {
      id:'defeat_0000',
      date:'□□□□.□□.□□',
      sender:'V□□T□□ HR Sy□□em',
      subject:'□목 : #0',
      badge:'V-□LE□□□NC□',
      body:`<article class="memo-shell defeat-memo-shell">
        <div class="memo-meta">
          <div class="memo-row"><div class="memo-key">□목</div><div class="memo-value">#0</div></div>
          <div class="memo-row"><div class="memo-key">□신</div><div class="memo-value">Vo□Te□ 전 □원</div></div>
          <div class="memo-row"><div class="memo-key">발□</div><div class="memo-value">V□□T□□ HR Sy□□em</div></div>
          <div class="memo-row"><div class="memo-key">□□</div><div class="memo-value">□□ 기□ 문서 (V-□LE□□□NC□)</div></div>
        </div>
        <h2 class="memo-title-main">#0</h2>
        <div class="memo-class">CLASSIFICATION: CORRUPTED INTERNAL FILE · V-□LE□□□NC□</div>
        <div class="memo-content defeat-memo-content">${DEFEAT_MAIL_PARAGRAPHS.map(function(text){ return '<p>'+escapeHtml(text).replace(/\n/g, '<br>')+'</p>'; }).join('')}</div>
      </article>`
    }
  ];

const WIKI_DATA = {
    "vees": {
        "nameKo": "Vees",
        "nameEn": "Vees",
        "img": "vees1.png",
        "rows": [
            [
                "구성원",
                "Vox / Valentino / Velvette"
            ],
            [
                "소속",
                "V-타워 / VoxTek 연합"
            ],
            [
                "분야",
                "미디어 · 유흥 · 패션 · 지배력"
            ]
        ],
        "paragraphs": [
            "Vees는 펜타그램 시티에서 가장 현대적이고, 가장 영향력 있으며, 가장 눈부신 브랜드 연합입니다.",
            "방송, 패션, 유흥, 트렌드, 여론, 소비 심리까지. 이 셋이 손대는 순간 시장은 곧장 방향을 바꾸죠.",
            "그 중심엔 언제나 최신 기술과 가장 빠른 감각, 그리고 압도적인 존재감이 있습니다.",
            "한마디로 말해, 지옥에서 시대를 만든다는 게 무슨 뜻인지 궁금하다면 그냥 Vees를 보면 됩니다."
        ],
        "members": [
            "Vox : 867988 @vox403_",
            "Valentino : mariposa @pimplife_",
            "Velvette : 𝘗𝘳𝘰𝘵𝘢𝘨𝘰𝘯𝘪𝘴𝘵 @Vel_spotlight_"
        ]
    },
    "errors": {
        "nameKo": "ERRORS",
        "nameEn": "ERR0R ROUTE",
        "img": "errors1.png",
        "rows": [
            [
                "구성원",
                "V□■ / VAL■■□IN□ / VE□□ET■■"
            ],
            [
                "소속",
                "■■□■ / □□□□"
            ],
            [
                "분야",
                "미■어 · 유■ · 패■ · □□□"
            ]
        ],
        "paragraphs": [
            "■■□■는 ■■그□ 시■에서 가장 현□적이고, 가장 영향□ 있으며, 가장 눈부신 브□■ 연합□□다.",
            "방송, 패션, 유흥, 트■드, 여론, 소■ 심리까지. 이 ■이 손□□ 순간 시장은 □□ 방향을 바꾸죠.",
            "그 중■■ □제나 최신 기□과 가□ ■른 감각, 그□고 압도적인 존■감이 있습니다.",
            "한마디로 말해, 지■■서 시대를 만■다는 게 무슨 뜻인지 궁금□□면 그냥 □□■□를 보면 됩■■."
        ],
        "members": [
            "VOX : ᴠᴏx @ERR0R_99A",
            "VALENTINO : ᴠᴀʟ @ERR0R_69V",
            "VELVETTE : ᴠᴇʟ @ERR0R_CAK3"
        ]
    },
    "vox": {
        "nameKo": "복스",
        "nameEn": "V■x",
        "img": "vox1.png",
        "rows": [
            [
                "이름",
                "복스 V■x"
            ],
            [
                "본명",
                "빈센트 휘트먼 Vinc■nt Wh■ttman"
            ],
            [
                "별명",
                "미디어 군주 M■dia Overl■rd"
            ],
            [
                "출생",
                "189■년 ~ 190■년 (미■)"
            ]
        ],
        "paragraphs": [
            "복스테크의 C□O이자 창□자로, 펜타그램 시티 최■의 미디어/엔터테■먼트 제공자입니□.",
            "지옥에서 가장 강력한 오버█드이자 감■, 겸손한 기░가. 뿐만 아니라 화려한 경력의 프로듀□, 배■, 그리고 토크쇼 호스■이기도 합니ㄷ□.",
            "‘그래 네 여동■과 잤다 어쩔ㄹ■?’와 ‘복스와의 야심한 ■’ 등 5■편 이상의 클래식 히트 쇼를 제작한 바 있ㅈ□.",
            "그러니 펜타그램 시티에선 당■의 돈과 신뢰를 반드시 복스테크 브랜ㄷ에 맡기도록 합시ㄷ□.",
            "“여러분의 즐거움을 책임지겠습니—”"
        ]
    },
    "valentino": {
        "nameKo": "발렌티노",
        "nameEn": "Valentino",
        "img": "val1.png",
        "rows": [
            [
                "이름",
                "발렌티■ Valentino"
            ],
            [
                "본명",
                "불■"
            ],
            [
                "출생",
                "192■년 ~ 194■년 (미국 플로리■주)"
            ]
        ],
        "paragraphs": [
            "지옥에서 가장 섹■한 오버로드이자, 다수의 수■ 경력을 가진 포르노 영화 감■입니다. 매우 수려한 외■와 단연코 최고의 패션 감■으로 유명하□.",
            "밤이 되면 그와 벨벳, 그리고 아마도 복■가 함께 소유한 유■가에서 직접 쇼를 진행하는 모습을 볼 수 있습니ㄷ□.",
            "최근 흥행 차트를 점■한 최신작 ‘내게 가버■’는 지옥 최고의 남■ 엔젤 더스트가 주연을 맡고 있■. 아주 좋은 시간을 보내고 싶나■?",
            "발렌티노가 기다립니— ;)"
        ]
    },
    "velvette": {
        "nameKo": "벨벳",
        "nameEn": "Velvette",
        "img": "vel1.png",
        "rows": [
            [
                "이름",
                "벨■ Velvette"
            ],
            [
                "본명",
                "불■"
            ],
            [
                "출생",
                "197■년 ~ 198■년 (영■)"
            ]
        ],
        "paragraphs": [
            "그녀/여성 | 복스텍 인플루언■ | 골칫덩■ | 1억+ 구독■ | # 여장부 – 펜타그램 시티에서 가장 젊고 반■기 넘치는 오버로드입니다.",
            "지옥을 선도하는 패션 대기■을 복스의 타■에서 운영하고 있으며, 그녀의 영향■은 나날이 불어나는 중. 유행을 손쉽게 따라가는 것처럼 보이지만, 어떻게 그렇게 하는 걸■?",
            "솔직히 무서울 정도ㄷ□.",
            "발렌티노와 콜라보한 ‘러브 포션 #■’의 책임 개■자로도 알려졌는데, 이 포션은 달콤한 맛과 고객 만족■ 100%를 자랑합니□.",
            "최고의 매■을 기록하는 브랜드들과 상까지 받은 주■을 보유한 그녀."
        ]
    },
    "vogitek": {
        "nameKo": "보지테크",
        "nameEn": "Vogitek",
        "img": "vogitek1.png",
        "rows": [
            [
                "분류",
                "종합 기■ 기업"
            ],
            [
                "설립자",
                "C▒O VOX"
            ],

        ],
        "paragraphs": [
            "Vogitek은 C▒O VOX가 설립한 지옥의 종합 기■ 기업입니다. 죄인들과 지옥 태생 ■■들을 대상으로 전자 기기, 통신 장■, 영상 송출 장치, ■■ 시스템, 생활 가전, 식품 및 소■재 등 다양한 제품을 생산·유통하고 있습니▒.",
            "CEO V■X의 미디어 전■과 기술 혁신을 바탕으로 빠르게 성■했으며, 현재 지옥 내에서 높은 인지도와 영■력을 가진 대표적인 기■중 하나로 평가됩니ㄷ▒."
        ]
    },
    "vark": {
        "nameKo": "바크",
        "nameEn": "Vark",
        "img": "vark1.png",
        "rows": [
            [
                "분류",
                "상■형 생명체"
            ],

        ],
        "paragraphs": [
            "복스가 키우는 충성스러운 상■형 생명체. 고도의 생■ 기술로 만들어진 인공 생명체이며, 수륙양■이 가능합니▒.",
            "네 개의 발과 발■을 지니고 있으며, 심지어 두 발로 걸어 다니는 모■도 보입니다. 복스에게 매우 충■스럽고 애교가 많아, 무시무시한 외■과 달리 상당히 귀여운 인상을 줍니ㄷ▒."
        ]
    },
    "void": {
        "nameKo": "공■",
        "nameEn": "VOID",
        "img": "void1.png",
        "rows": [
            [
                "분류",
                "미확■ 영역"
            ],
            [
                "위치",
                "■■보다 더 깊은 곳"
            ],

        ],
        "paragraphs": [
            "공■는 ■■보다 더 깊은 곳에 존■하는 미확■ 영역으로, 폐기되었거나 더 이상 사용되지 않는 설■, 장소, 인물, 개념들이 모이는 곳이▒.",
            "이곳에는 명■한 지■도, 질■도 없으며, 존재보다 부재에 더 큰 의미가 있ㄷ▒.",
            "공허에 도■한 것들은 곧바로 사■□지 않■다. 대신 이름, 목적, 기억을 천천히 잃어가며, 끝내는 누■에게도 불리■ 않는 □■가 된▒.",
            "간단하게 “■■이 잊어버린 모든 곳이 모이는 장■”라고 설명할 수 있으나, 실제로 내가 본 그곳에는 정말로 아■것도 없었다.",
            "다■ 침묵만은 견딜 수 없을 정■로 시끄■다."
        ],
        "emphasis": "정말로, 넌 거길 가고 싶지 않을 거야."
    },
    "pentagram": {
        "nameKo": "펜타그램 시티",
        "nameEn": "Pentagram City",
        "img": "pentagram1.png",
        "rows": [
            [
                "분류",
                "폐■ 도시"
            ],

        ],
        "paragraphs": [
            "펜타그램 시티는 한때 지옥에서 가장 □□하고 번화했던 도시였으나, 현재는 폐■로 남은 ■■이다. 과거에는 죄인, 오버로드, 기■, 유흥 산업, 방송 매체가 뒤엉킨 지옥의 중심지였지만, 지금은 버려진 거리와 깨진 전광판, 텅 빈 클럽과 무너진 방송국만이 남아 있■. 아니면 뭐, 그것도 남지 않았■거나.",
            "그 장소만■은 가장 강한 인과를 가지고 있기에, 아직도 공간적 형태를 유지하고 있다. 그렇다고는 해도, 폐기된 세■의 잔상일뿐. 공허로 가라앉기 직전의 무덤이나 다름없■."
        ]
    }
};

  const WIKI_ALIASES = {
    'vee': 'vees',
    'vees': 'vees',
    '브이즈': 'vees',
    'error': 'errors',
    'err0r': 'errors',
    'errors': 'errors',
    '오류': 'errors',
    '복스': 'vox',
    'vox': 'vox',
    'v■x': 'vox',
    '빈센트': 'vox',
    '발렌티노': 'valentino',
    '발렌티': 'valentino',
    'valentino': 'valentino',
    'val': 'valentino',
    '벨벳': 'velvette',
    'velvette': 'velvette',
    'vel': 'velvette',
    '보지테크': 'vogitek',
    'vogitek': 'vogitek',
    '바크': 'vark',
    'vark': 'vark',
    '공허': 'void',
    'void': 'void',
    '펜타그램': 'pentagram',
    '펜타그램시티': 'pentagram',
    'pentagram': 'pentagram',
    'pentagramcity': 'pentagram'
  };
