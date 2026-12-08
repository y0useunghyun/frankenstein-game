// 죽음들. 빅토르의 길: 클레르발 · 엘리자베트 · 묘지 · 빅토르. 두 길 모두의 끝: 괴물의 장작더미. (index.html보다 먼저 불러옴. 안쪽 함수는 게임이 돌 때 index.html 것을 씀)
// 원문: 김선형 옮김. 추출 오타만 고침 (윌턴→월턴, 했으니→했으나)
const DEATH_Q = {
  born:    ['이상한 감정들이 복합적으로 나를 사로잡았고, 나는 동시에 보고 느끼고 듣고 냄새를 맡았다.', '나는 걸었고, 아래로 내려갔던 것 같다.'],
  plea:    ['‘지금이 바로 그때입니다! 저를 구해주세요, 보호해주세요! 제가 찾는 친구들은 바로 선생님과 가족분들입니다!’', '‘하느님 맙소사!’ 노인이 외쳤다. ‘대체 누구십니까?’'],
  beaten:  ['분노에 넋을 잃은 그는 나를 덮쳐 땅에 쓰러뜨리고, 지팡이로 나를 심하게 내리쳤다.', '그러나 내 심장이 쓰디쓴 슬픔에 젖어 있었기에 참았다.'],
  curse:   ['저주받을, 저주받을 창조자! 어째서 나는 살았던 것인가?'],
  child:   ['이 어린 생물은 편견이 없고, 기형에 대한 공포심을 가질 만큼 오래 살지도 않았다.'],
  name:    ['‘이 끔찍하게 못생긴 괴물! 날 놔줘. 우리 아빠는 평의원이셔. 프랑켄슈타인 의원님이란 말이야.’'],
  claim:   ['‘프랑켄슈타인! 그렇다면 너는 숙적의 가문이구나.’'],
  boydead: ['나는 아이 입을 막으려고 목덜미를 잡았는데, 잠시 후 그애는 죽어서 내 발치에 누워 있었다.'],
  locket:  ['꼼짝도 않고 아이만 바라보고 있던 나는 아이의 가슴에서 뭔가 빛나는 걸 발견했다.', '세상에서 가장 어여쁜 여인의 초상이었다.'],
  ask:     ['“나를 위해 여자를 만들어달라. 내 존재에 필요한 공감을 함께 나누며 살아갈 수 있도록.”'],
  south:   ['“당신이 동의한다면, 당신이나 다른 인간이 다시는 우리 모습을 보지 못하게 하겠다. 남아메리카의 광활한 황야로 가겠다.”'],
  agree:   ['“요구에 응하겠다. 동반자가 되어줄 여자를 넘겨받자마자 유럽을 떠나고, 인간과 가까이 있는 다른 모든 장소에서도 영원히 떠나겠다고 맹세한다면 말이다.”'],
  swear:   ['“맹세한다. 태양에 대고, 저 푸른 하늘에 대고, 당신이 내 기도를 들어준다면, 태양과 하늘이 존재하는 한 당신이 내 모습을 다시 보는 일은 없을 것이다.”'],
  follow:  ['나는 그를 따라 스위스를 떠나왔다. 영국의 히스 평원과 스코틀랜드의 사막에서 몇 달을 살았다.', '헤아릴 수 없는 피로와 추위와 굶주림을 참아냈다.', '창 너머에서, 그는 약속대로 내 짝을 만들고 있었다.'],
  broken:  ['“당신이 시작한 일을 파괴해버리다니, 의도가 무엇인가? 감히 약속을 깨고자 하는가?”'],
  nomore:  ['“꺼져버려! 나는 약속을 파기한다.”', '“네놈만큼이나 흉측하고 사악한 괴물을 다시는 만들어내지 않겠다.”'],
  envy:    ['내 존재와 그에 수반되는 말할 수 없는 고통을 초래한 장본인이 감히 행복을 꿈꾸고 있다는 걸 알게 되었을 때,', '무력한 질투와 쓰디쓴 분노가 나를 끔찍하게 허기진 복수심으로 가득 채우고 말았다.', '내가 했던 협박을 기억해낸 나는 그대로 행해야겠다고 결심했다.'],
  gone:    ['하지만 막상 그녀가 죽었을 때! ……아니, 그때 나는 비참하지 않았다.'],
  seen:    ['그때 문득 고개를 든 나는 달빛에 비친 악마가 창틀에 서 있는 모습을 보았다.'],
  floe:    ['“어서 와라, 내 원수. 우리에겐 목숨을 걸고 벌여야 할 결투가 남아 있으니까.”'],
  clerval: ['생명이 없는 앙리 클레르발의 시신이 내 앞에 축 늘어져 있는 모습을 보는 순간, 재판도, 동석한 치안판사와 증인들의 존재도 뇌리에서 꿈처럼 사라져버리고 말았다.',
            '“내가 만든 살인 기계가 자네마저, 사랑하는 앙리, 자네 목숨마저 앗아가버렸단 말인가?”'],
  fever:   ['두 달 동안 사경을 헤매며 누워 있었다.', '어떤 때는 괴물의 손가락이 목덜미를 벌써 그러쥐고 있다는 느낌이 들어, 번뇌와 고통에 큰 소리로 비명을 지르기도 했다.'],
  sleepless: ['클레르발을 잃고 두 달을 앓았다. 몸은 아직 그때에서 돌아오지 못했다.', '권총을 쥔 손에 힘이 잘 들어가지 않는다.'],
  fear:    ['“오늘밤만 지나면 모든 게 안전해질 거야. 하지만 오늘밤은 무서워. 끔찍하게 무서운 밤이야.”'],
  scream:  ['바로 그 순간, 갑자기 날카롭고 소름끼치는 비명소리가 들려왔다.', '엘리자베트가 들어간 바로 그 방에서 나는 소리였다.'],
  bride:   ['그녀는 거기 그렇게 있었다.', '소름 끼치는 악마의 손자국이 목덜미에 남아 있었고, 입술에서 나오던 숨결도 이미 그친 지 오래였다.'],
  grin:    ['괴물의 얼굴에 비웃음이 떠올라 있었다.', '괴물은 악마 같은 손가락을 들어 아내의 시신을 가리키며 나를 조롱하는 시늉을 했다.'],
  shot:    ['허겁지겁 창가로 달려가서 가슴에서 권총을 꺼내어 발사했다.', '그러나 괴물은 몸을 피해 뛰어내리더니 번개 같은 속도로 달려가서 호수로 풍덩 뛰어들었다.'],
  father:  ['아버지는 축적되는 불행의 무게를 견디며 살아갈 수가 없었다.', '떠난 이들의 혼령이 애도하는 사람의 머리 주위를 떠돌며, 느낄 수 있지만 볼 수는 없는 그림자를 드리우고 있는 것 같았다.'],
  doubt:   ['이제 나는 또다른 존재를 창조하려 하는데, 이번에도 마찬가지로 그 성정에 대해서는 전혀 알 수가 없었다.', '짝보다 천배 더한 악의에 불타 살해와 불행 자체를 즐길지도 몰랐다.', '그는 인간의 거주지를 벗어나 사막에 몸을 숨기겠다고 했다. 그러나 그녀는 약속을 하지 않았다.', '악마들의 종족이 지상에 번식하게 될지도 모른다.'],
  graves:  ['바람에 부드럽게 흔들리는 나뭇잎 소리뿐, 만물은 쥐죽은듯 고요했다.', '그들은 죽었고 나는 살았다.', '그들을 죽인 살인자 역시 살아있었고, 그를 파멸시키기 위해 나는 지쳐빠진 육신을 질질 끌고 가야만 한다.'],
  vow:     ['풀밭에 무릎을 꿇고 땅바닥에 키스를 하며, 떨리는 입술로 외쳤다.', '“이런 불행을 초래한 악마를 추적할 것을 맹세한다. 그 아니면 내가 치명적인 결투로 죽어갈 때까지.”'],
  laugh:   ['내게 돌아온 대답은 밤의 정적을 뚫고 울려퍼진 악마 같은 너털웃음 소리였다.'],
  mock:    ['“만족스럽군. 한심한 위인 같으니라고! 살겠다고 결심하다니, 아주 만족스러워.”'],
  cold:    ['북쪽으로 여행을 계속하는 동안, 눈발이 굵어졌고 추위는 도저히 참을 수 없을 정도로 극심해졌다.', '추위, 궁핍과 피로 따위는 내가 운명적으로 견뎌내야 할 고통 중에서는 아무것도 아니었다.'],
  spent:   ['개들도 몇 마리나 죽어 넘어졌다.', '그리고 나 역시 불안과 압박에 시달리다못해 쓰러지기 일보 직전이 되었다.'],
  onboard: ['배에 올랐을 때는 원기가 완전히 소진되어, 차라리 가중된 고난에 굴복해버리고 죽어버릴 것만 같았다.', '사명을 완수하지 못한 내게 죽음은 아직도 두려운 일이지만.'],
  homeward: ['얼음이 쪼개지고, 남쪽으로 향하는 항로가 완전히 툭 터졌습니다.', '이 광경을 본 선원들은 고국으로의 귀환이 보장되었다고 생각하고 격렬한 환호성을 터뜨렸습니다.', '졸고 있던 프랑켄슈타인이 일어나 소동의 원인을 묻더군요.', '“곧 영국으로 돌아가게 되어 환호를 울리는 겁니다.”'],
  refuse:  ['“뜻이 정 그렇다면 그렇게 하십시오. 그렇지만 저는 안 갑니다.”', '“대장님은 목표를 포기할 수 있을지 몰라도, 제 목적은 하늘이 부여한 것이니 감히 그럴 수는 없습니다.”', '“내 몸은 쇠약하나 틀림없이 내 복수를 돕는 정령들이 필요한 힘을 줄 겁니다.”'],
  faint:   ['이 말을 하며 그는 침대에서 벌떡 일어나려 했지만, 몸에 큰 무리가 되었습니다.', '그는 뒤로 쓰러져 혼절하고 말았습니다.', '의사는 진정제를 처방하고는 환자의 요양을 방해하지 말고 쉬게 하라고 했습니다.', '그러면서 제게는 친구의 목숨이 몇 시간 남지 않았다고 말하더군요.'],
  farewell: ['“안녕히, 월턴! 평온함에서 행복을 찾고 야심을 피하세요.”'],
  close:   ['약 반시간 후에 그는 다시 말해보려 했으나 끝내 하지 못했습니다.', '힘없이 내 손을 꼭 잡고서 영영 눈을 감았지요.', '그리고 온화한 미소의 빛도 그 입술에서 덧없이 사라졌습니다.'],
  corpse:  ['선실에 들어갔습니다. 그곳에는 불운했던 내 사랑하는 친구의 시신이 누워 있었습니다.', '그런데 그 시신 위에 몸을 굽히고 있던 형체에 대해서는 도저히 형용할 말을 찾을 수 없습니다.'],
  maker:   ['“저기 그가 누워 있군, 하얗고 차가운 몸으로 죽어서.”', '“나를 존재하게 만든 이는 이미 죽었다.”'],
  leap:    ['괴물은 이렇게 말하며 선실 창문에서 펄쩍 뛰어 배에 바짝 붙어 있던 얼음뗏목에 올랐습니다.', '그리고 순식간에 세찬 파도에 떠밀려 어둠 속으로 아득히 사라져갔습니다.'],
  pyre:    ['“그러나 머지않아 나는 죽을 것이다.”', '“의기양양하게 장작더미에 올라, 고문하는 불길의 고통 속에서 희열을 느끼리라.”'],
  ashes:   ['“그 화염이 잦아들면 나의 재는 바람에 휩쓸려 바다로 날아가리라.”', '“내 영혼은 평화로이 잠들 것이고, 행여 영혼이 생각을 한다 해도 설마 이렇지야 않겠지. 이만 안녕히.”'],
};

// ───────── 인물 ─────────
const WOMAN = ['...kkkk...', '..kbbbbk..', '.kbbwwbbk.', '.kbwkwkbk.', '.kbwwwwbk.', '..kbwwbk..', '..krrrrk..', '.krrrrrrk.', '.wrrrrrrw.',
  '..rrrrrr..', '..rrrrrr..', '.krrrrrrk.', '.rrrrrrrr.', 'krrrrrrrrk', 'krrrrrrrrk', '.kkk..kkk.'];
const dressed = (map, c) => map.map(r => r.replace(/r/g, c));
const ELIZABETH = dressed(WOMAN, 'w');
const CLERVAL = ['...kkkk...', '..kbbbbk..', '..kbbbbk..', '..kwwwbk..', '..kkwkwk..', '..kwwwwk..', '...kwwk...', '..kgwwgk..', '.kggwwggk.',
  '.kggwwggk.', 'kwggwwggwk', '.kggggggk.', '..gggggg..', '..nn..nn..', '..nn..nn..', '..kk..kk..'];
const MAGISTRATE = [['...kkkk...', '..kwwwwk..', '..kwwwwk..', '..kwkwkk..', '..kwwwwk..', '...kwwk...', '..kCwwCk..', '.kCCCCCCk.', '.wCCCCCCw.',
  '..CCCCCC..', '..CCCCCC..', '..CCCCCC..', '..pp..pp..', '..pp..pp..', '..kk..kk..'],
  ['...kkkk...', '..kwwwwk..', '..kwwwwk..', '..kwkwkk..', '..kwwwwk..', '...kwwk...', '..kCwwCk..', '.kCCCCCCk.', '.wCCCCCCw.',
  '..CCCCCC..', '..CCCCCC..', '..CCCCCC..', '...pppp...', '..pp..pp..', '.kk....kk.']];

const OLDMAN = ['...kkkk...', '..kwwwwk..', '.kwwwwwwk.', '.kwkwwkwk.', '..kwwwwk..', '..kwwwwk..', '..kwwwwk..', '.kgwwwwgk.', '.kggwwggk.', '.wggggggw.', '..gggggg..', '..nnnnnn..', '..nn..nn..'];
const BOY = ['..kkkk..', '.kbbbbk.', '.kbwwwk.', '.kwkwkk.', '.kwwwwk.', '..krrk..', '.krrrrk.', '.wrrrrw.', '..pppp..', '..p..p..', '..k..k..'];

function lying(map, x, y) {                              // 누운 몸: 머리가 왼쪽, (x, y) = 왼쪽 아래
  const c = sprite(map); ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 2); ctx.drawImage(c, 0, 0); ctx.restore();
}
function shade(a, c = '11,10,13') { if (a > 0) { ctx.fillStyle = `rgba(${c},${a})`; ctx.fillRect(Math.round(cam) - 1, 0, W + 2, HH); } }
function flame(x, y) { R(ctx, x, y - ((t >> 3) % 2), 2, 4, '#f2a541'); R(ctx, x, y + 1, 1, 2, '#ffe08a'); }
function diamond(x, y) { const b = Math.round(Math.abs(Math.sin(t / 10)) * -4);
  [[0, -3, 1], [-1, -2, 3], [-2, -1, 5], [-3, 0, 7], [-2, 1, 5], [-1, 2, 3], [0, 3, 1]].forEach(([dx, dy, w]) => R(ctx, x + dx, y + dy + b, w, 1, '#f1d54a')); }

// ───────── 장면 ─────────
const DEATHS = {
  // 클레르발: 판사를 따라가 천을 걷으면 사람들이 꿈처럼 사라지고 열병
  clerval: {
    name: '아일랜드 · 여관', w: 320, fx: 'rain', rainIn: [[64, 38, 28, 30], [150, 38, 28, 30]],
    things: [{ x: 240, q: 'clerval', who: '빅토르' }, { x: 0, q: 'fever', who: '빅토르', auto: true }],
    bg(g, w) {
      px(g, 0, 0, w, BG_FLOOR, '#2b2a24'); speck(g, 0, 0, w, BG_FLOOR, '#35342c', 500, 211);
      for (let x = 0; x < w; x += 52) { px(g, x, 0, 5, BG_FLOOR, '#3a2d22'); px(g, x, 0, 1, BG_FLOOR, '#4e3e30'); } px(g, 0, 18, w, 5, '#3a2d22'); px(g, 0, 18, w, 1, '#4e3e30');
      px(g, 0, BG_FLOOR - 22, w, 22, '#3a2d22'); for (let x = 0; x < w; x += 10) px(g, x, BG_FLOOR - 21, 1, 21, '#2a2019');
      windowFrame(g, 64, 38, 28, 30, '#1a1510', '#26313f', '#3a2d22'); windowFrame(g, 150, 38, 28, 30, '#1a1510', '#26313f', '#3a2d22');
      px(g, 208, 98, 64, 8, '#4a3a2c'); px(g, 208, 98, 64, 1, '#6a5640'); px(g, 212, 106, 4, 12, '#33271e'); px(g, 264, 106, 4, 12, '#33271e');   // 관을 올린 대
      px(g, 206, 92, 68, 7, '#5a4030'); px(g, 206, 92, 68, 1, '#7a5a40');
      [200, 278].forEach(x => { px(g, x, 84, 2, 34, '#6a6a72'); px(g, x - 2, 116, 6, 2, '#6a6a72'); px(g, x - 1, 78, 4, 7, '#ece6d6'); });
      planks(g, 0, BG_FLOOR, w, BG_H - BG_FLOOR, '#30281f', '#221b14', '#3d3328', false, 212);
    },
    mech: {
      hint: m => !read.has('clerval') ? (m.kx < 176 ? '배를 타고 떠돌다 아일랜드에 닿았는데, 살인범으로 몰렸습니다. 치안판사를 따라가 시신을 확인하세요 →' : '관으로 다가가 천을 걷으세요') : '',
      init(m) { m.kx = 62; m.k = 0; },
      tick(m) {
        if (!read.has('clerval')) { m.move = m.kx < 180 && me.x > m.kx - 60; if (m.move) m.kx += 0.85 * PACE; return; }
        if (read.has('fever')) { m.lock = false; return; }
        m.lock = true; if (++m.k === 80) say('fever', '빅토르');
      },
      draw(m) {
        flame(200, 74); flame(278, 74);
        lying(CLERVAL, 230, 97);
        if (!read.has('clerval')) { R(ctx, 226, 85, 24, 9, '#cfc8b6'); R(ctx, 226, 85, 24, 1, '#ece6d6'); R(ctx, 228, 94, 20, 3, '#b8b09c'); }
        const a = Math.max(0, 1 - m.k / 60);
        if (a) { npc(MAGISTRATE[m.move ? walk() : 0], m.kx, 1, a); npc(VILLAGER[0], 134, 1, a); npc(FELIX[0], 284, -1, a); }
        if (m.k) shade(read.has('fever') ? 0.25 : Math.min(0.55, m.k / 140), '60,10,14');
      },
    },
  },

  // 엘리자베트: 숨을 만한 곳 세 군데를 살피는 사이 방에서 비명 → 창가의 괴물에게 총
  elizabeth: {
    name: '에비앙 · 결혼식 날 밤', w: 420, fx: '',
    things: [{ x: 0, q: 'sleepless', who: '빅토르', auto: true }, { x: 56, q: 'fear', who: '빅토르', when: () => read.has('sleepless') }, { x: 0, q: 'scream', who: '빅토르', auto: true }, { x: 0, q: 'bride', who: '빅토르', auto: true },
      { x: 0, q: 'grin', who: '빅토르', auto: true }, { x: 372, q: 'shot', who: '빅토르', when: () => read.has('grin') }],
    bg(g, w) {
      px(g, 0, 0, w, BG_FLOOR, '#2d2530'); for (let x = 0; x < w; x += 8) px(g, x, 0, 3, BG_FLOOR, '#32293a');
      px(g, 0, BG_FLOOR - 18, w, 18, '#3a2d22'); px(g, 0, BG_FLOOR - 18, w, 1, '#5a4636');
      windowFrame(g, 30, 36, 26, 34, '#15121a', '#222c44', '#3a2d22');
      planks(g, 92, 62, 26, 56, '#43322a', '#2c201a', '#56423a', true, 221); px(g, 104, 62, 1, 56, '#1e1612'); px(g, 101, 90, 2, 3, '#b8a070'); px(g, 107, 90, 2, 3, '#b8a070');   // 옷장
      px(g, 152, 34, 34, 3, '#4a3a2c'); for (let x = 154; x < 184; x += 5) { px(g, x, 37, 5, 81, '#5b2f2f'); px(g, x, 37, 1, 81, '#43201f'); }                                        // 커튼
      px(g, 254, 55, 18, BG_FLOOR - 55, '#15101a');
      for (let i = 0; i < 8; i++) { const x = 214 + i * 5, y = BG_FLOOR - 7 - i * 7; px(g, x, y, 6, 7, '#3f3028'); px(g, x, y, 6, 1, '#5e4a3c'); px(g, x, y + 7, 6, 4, '#2c201a'); if (y + 11 < BG_FLOOR) px(g, x, y + 11, 6, BG_FLOOR - y - 11, '#15101a'); }
      px(g, 254, 55, 18, 4, '#3f3028'); px(g, 254, 55, 18, 1, '#5e4a3c'); px(g, 254, 59, 18, 3, '#2c201a');
      for (let k = 0; k <= 40; k++) px(g, 216 + k, BG_FLOOR - 19 - Math.round(k * 1.4), 1, 2, '#6e5848');
      for (let i = 0; i < 8; i += 2) px(g, 216 + i * 5, BG_FLOOR - 17 - i * 7, 1, 10, '#5e4a3c');
      px(g, 214, BG_FLOOR - 22, 3, 22, '#5e4a3c'); px(g, 213, BG_FLOOR - 24, 5, 3, '#6e5848');
      px(g, 272, 0, 8, BG_FLOOR, '#241c26'); px(g, 272, 50, 8, 68, '#3a2d22');                                                                                                          // 방문 자리
      px(g, 280, 0, w - 280, BG_FLOOR, '#2b2f42'); for (let y = 5; y < BG_FLOOR - 18; y += 11) for (let x = 284 + (y % 2 ? 6 : 0); x < w; x += 12) px(g, x, y, 2, 2, '#363b52');
      px(g, 280, BG_FLOOR - 12, w - 280, 12, '#3a2d22');
      px(g, 300, 46, 3, 72, '#4a3a2c'); px(g, 348, 66, 3, 52, '#4a3a2c'); px(g, 300, 98, 50, 10, '#5a4030'); px(g, 303, 92, 45, 7, '#d8d2c4'); px(g, 303, 92, 45, 1, '#f4efe2'); px(g, 303, 86, 12, 7, '#ece6d6');   // 신혼 침대
      windowFrame(g, 378, 40, 30, 40, '#15121a', '#3a4668', '#3a2d22'); px(g, 398, 46, 7, 7, '#e8dca0');
      planks(g, 0, BG_FLOOR, w, BG_H - BG_FLOOR, '#33272c', '#241b20', '#42333a', false, 222);
    },
    mech: {
      hint: m => !read.has('fear') ? '' : !read.has('scream') ? `괴물이 숨어 있을 만한 곳을 살피세요 (${m.seen.length}/3)` : !read.has('bride') ? '엘리자베트의 방으로 달려가세요 →'
        : read.has('grin') && !read.has('shot') ? '창가로 가서 권총을 쏘세요 →' : '',
      done: m => m.mx > 60,
      init(m) { m.w = 0; m.ex = 70; m.seen = []; m.pause = 0; m.k = 0; m.mx = 0; m.spots = [105, 169, 230]; },
      tick(m) {
        if (!read.has('sleepless')) { me.x = Math.min(me.x, 40); if (++m.w === 30) say('sleepless', '빅토르'); return; }
        if (!read.has('fear')) { me.x = Math.min(me.x, 74); return; }
        if (m.ex < 290) m.ex += 1.2 * PACE;
        if (!read.has('scream')) {
          m.lock = m.pause > 0; if (m.pause) m.pause--;
          const s = m.spots.find(x => !m.seen.includes(x) && dist(me.x + 6, x) < 5);
          if (s) { m.seen = [...m.seen, s]; m.pause = 34; }
          me.x = Math.min(me.x, 252);
          if (m.seen.length === 3 && !m.pause && m.ex >= 290 && ++m.k === 25) { m.k = 0; window.bgmHush && bgmHush(true); jolt(50, 11, '255,250,240'); say('scream', '빅토르'); }
          return;
        }
        if (!read.has('bride')) { if (me.x > 300) say('bride', '빅토르', () => jolt(36, 9, '200,215,255')); return; }
        if (!read.has('grin')) { m.lock = true; if (++m.k === 50) { m.lock = false; say('grin', '빅토르'); } return; }
        if (read.has('shot')) m.mx++;
      },
      draw(m) {
        if (read.has('fear') && !read.has('scream')) m.spots.filter(x => !m.seen.includes(x)).forEach(x => diamond(x, 54));
        if (m.pause) { ctx.fillStyle = '#ece6d6'; ctx.font = '12px Galmuri'; ctx.fillText('…', me.x + 2, FLOOR - 20); }
        if (m.ex < 290) npc(ELIZABETH, m.ex, 1);
        if (!read.has('scream') || me.x < 274) { R(ctx, 280, 0, 140, HH, '#0b0a0d'); R(ctx, 272, 50, 8, 68, '#4a3a2c'); R(ctx, 277, 84, 2, 3, '#b8a070'); }   // 닫힌 방: 들어가기 전엔 어둠
        else {
          lying(ELIZABETH, 318, 94); R(ctx, 315, 92, 3, 8, '#4a3a2c');                                                    // 침대를 가로질러, 머리카락이 흘러내림
          if (read.has('bride')) {
            R(ctx, 378, 40, 30, 40, '#4a5a86'); R(ctx, 396, 44, 9, 9, '#f2e6b0');                                          // 활짝 열린 셔터, 달빛
            if (m.mx < 26) { ctx.save(); ctx.beginPath(); ctx.rect(378, 40, 30, 40); ctx.clip(); npc(ME[0], 385, -1, 1, 84 + m.mx * 2); ctx.restore(); if (!m.mx && m.k >= 50) R(ctx, 374, 64, 8, 2, '#a3b19a'); }
            R(ctx, 372, 38, 5, 46, '#3a2d22'); R(ctx, 409, 38, 5, 46, '#3a2d22');
          }
          if (m.mx && m.mx < 7) { R(ctx, me.x + 10, FLOOR - 12, 8, 3, '#ffe08a'); shade(0.5 - m.mx / 14, '255,240,200'); }   // 총
        }
      },
    },
  },

  // 묘지: 세 사람의 무덤 → 맹세 → 어둠 속 웃음, 달이 뜨고 괴물이 달아남
  cemetery: {
    name: '제네바 · 묘지', w: 380, fx: 'night',
    things: [{ x: 94, q: 'graves', who: '빅토르' }, { x: 194, q: 'father', who: '빅토르' }, { x: 250, q: 'vow', who: '빅토르', when: () => read.has('graves') && read.has('father') },
      { x: 0, q: 'laugh', who: '빅토르', auto: true }, { x: 0, q: 'mock', who: '괴물', auto: true }],
    far(g, w) { sky(g, w, 0, 96, ['#07080f', '#0c0f1a', '#141a2a', '#1c2436']); stars(g, w, 60, 50, 231); range(g, w, 100, 34, 1.1, '#131826', '#0e121d'); },
    bg(g, w) {
      px(g, 0, 92, w, 26, '#10160f'); for (let x = 0; x < w; x += 7) { px(g, x, 84, 2, 34, '#1e2028'); px(g, x, 82, 2, 2, '#343844'); } px(g, 0, 90, w, 1, '#1e2028'); px(g, 0, 108, w, 1, '#1e2028');   // 철책
      [[20, 24], [290, 26], [350, 22]].forEach(([x, s], i) => { px(g, x, 60, 5, 58, '#1c1612'); leafTree(g, x + 2, 106, s, '#1c1612', ['#0c130e', '#111a13', '#17231a'], 232 + i); });
      px(g, 0, BG_FLOOR, w, BG_H - BG_FLOOR, '#161d14'); speck(g, 0, BG_FLOOR, w, 26, '#202a1c', w * 2, 236);
      [[58, 9, 18], [124, 12, 26], [194, 13, 28]].forEach(([x, r, h]) => {                                                // 윌리엄(작음) · 엘리자베트 · 아버지
        px(g, x - r, BG_FLOOR - h, r * 2, h, '#6a6e78'); px(g, x - r + 2, BG_FLOOR - h - 2, r * 2 - 4, 2, '#6a6e78'); px(g, x - r, BG_FLOOR - h, 2, h, '#8a8e98'); px(g, x + r - 2, BG_FLOOR - h, 2, h, '#464a54');
        px(g, x - 1, BG_FLOOR - h + 3, 2, 8, '#3a3e48'); px(g, x - 3, BG_FLOOR - h + 5, 6, 2, '#3a3e48'); px(g, x - r - 3, BG_FLOOR, r * 2 + 6, 3, '#2a2a20');
      });
      grass(g, 0, BG_FLOOR + 1, w, '#26341f', '#36482c', 237);
    },
    mech: {
      hint: () => !(read.has('graves') && read.has('father')) ? '윌리엄, 엘리자베트, 아버지가 묻힌 곳입니다. 무덤 앞에 서세요' : !read.has('vow') ? '무릎을 꿇고 복수를 맹세하세요 →' : '',
      init(m) { m.k = 0; m.mx = 300; },
      tick(m) {
        if (!read.has('vow')) { me.x = Math.min(me.x, 268); return; }
        if (!read.has('laugh')) { m.lock = true; if (++m.k === 60) say('laugh', '빅토르'); return; }
        if (!read.has('mock')) { if (++m.k === 110) say('mock', '괴물'); return; }
        m.lock = false; if (m.mx < 400) m.mx += 2.6 * PACE;
      },
      draw(m) {
        ctx.font = '12px Galmuri'; ctx.fillStyle = '#ece6d6'; ctx.textAlign = 'center'; ctx.globalAlpha = 0.6;
        [['윌리엄', 58, 92], ['엘리자베트', 124, 84], ['아버지', 194, 82]].forEach(([n, x, y]) => { if (dist(me.x + 6, x) < 34) ctx.fillText(n, x, y); });
        ctx.globalAlpha = 1; ctx.textAlign = 'left';
        if (read.has('laugh')) {                                                                                          // 커다란 원형의 달
          const x = cam + W - 128, y = Math.max(40, 88 - (m.k - 60) * 1.2);
          ctx.fillStyle = 'rgba(232,220,160,.12)'; ctx.beginPath(); ctx.arc(x, y, 26, 0, 7); ctx.fill();
          for (let dy = -16; dy <= 16; dy++) { const r = Math.round(Math.sqrt(256 - dy * dy)); R(ctx, x - r, y + dy, r * 2, 1, dy > 8 ? '#c9bd88' : '#e8dca0'); }
        }
        if (read.has('laugh') && m.mx < 400) npc(ME[read.has('mock') ? walk() : 0], m.mx, read.has('mock') ? 1 : -1);
      },
    },
  },

  // 월턴의 배 선실: 빅토르가 눈을 감고, 괴물이 창으로 들어와 시신 위에 몸을 굽힘
  cabin: {
    name: '북극 · 월턴의 선실', w: 300, fx: '', max: 280,
    things: [{ x: 0, q: 'onboard', who: '빅토르', auto: true }, { x: 0, q: 'homeward', who: '월턴', auto: true }, { x: 0, q: 'refuse', who: '빅토르', auto: true }, { x: 0, q: 'faint', who: '월턴', auto: true }, { x: 0, q: 'farewell', who: '빅토르', auto: true }, { x: 0, q: 'close', who: '월턴', auto: true }, { x: 0, q: 'corpse', who: '월턴', auto: true }],
    bg(g, w) {
      planks(g, 0, 0, w, BG_FLOOR, '#3a2c20', '#281d14', '#4a3a2a', false, 241);
      [0, 96, 206, 294].forEach(x => { px(g, x, 0, 6, BG_FLOOR, '#2c2118'); px(g, x, 0, 1, BG_FLOOR, '#5a4636'); }); px(g, 0, 16, w, 5, '#2c2118');
      windowFrame(g, 224, 42, 44, 34, '#1c140e', '#0e1626', '#5a4636'); for (let i = 0; i < 12; i++) px(g, 226 + (i * 17) % 40, 44 + (i * 7) % 18, 1, 1, '#9aa6c8'); px(g, 224, 70, 44, 6, '#cdd8e4'); px(g, 245, 42, 2, 34, '#1c140e');
      px(g, 30, 60, 34, 24, '#5a4a34'); px(g, 32, 62, 30, 20, '#c8b98e'); px(g, 38, 66, 10, 8, '#8a9a94'); px(g, 50, 70, 8, 6, '#8a9a94');           // 해도
      px(g, 140, 98, 62, 8, '#5a4030'); px(g, 140, 98, 62, 1, '#7a5a40'); px(g, 142, 106, 4, 12, '#33271e'); px(g, 196, 106, 4, 12, '#33271e');         // 침상
      px(g, 142, 93, 58, 6, '#8a8676'); px(g, 142, 88, 13, 7, '#ece6d6'); px(g, 118, 98, 14, 20, '#4a3a2c'); px(g, 123, 91, 4, 7, '#ece6d6');
      planks(g, 0, BG_FLOOR, w, BG_H - BG_FLOOR, '#33271c', '#231a12', '#423426', false, 242);
    },
    mech: {
      hint: m => m.ph === 1 ? '그래도 괴물을 쫓아야 합니다. 일어나 걸어 보세요 ←' : '',
      done: () => false,                                   // 걸어서 나가지 않음
      init(m) { m.k = 0; m.speed = 0.25; m.mx = 252; m.ph = 0; m.hideMe = 1; m.lock = true; me.x = 150; me.dir = -1; },
      tick(m) {
        if (m.ph === 0) {
          if (++m.k === 40) say('onboard', '빅토르', () => say('homeward', '월턴', () => say('refuse', '빅토르', () => { m.ph = 1; m.hideMe = 0; m.lock = false; m.sx = me.x; })));
          return;
        }
        if (m.ph === 1) {
          if (Math.abs(me.x - m.sx) > 20) { m.ph = 2; m.lock = true; m.hideMe = 1; say('faint', '월턴', () => say('farewell', '빅토르', () => { m.ph = 3; m.k = 0; })); }
          return;
        }
        if (m.ph !== 3) return;
        m.k++;
        if (m.k === 70) say('close', '월턴');
        if (m.k === 170) m.in = 1;
        if (m.k > 210 && m.mx > 160) m.mx -= 0.9 * PACE;
        if (m.k === 310) say('corpse', '월턴', () => say('vend', '월턴', () => say('maker', '괴물', () => say('raft', '괴물'))));
        if (m.k > 325) m.out = Math.min(1, (m.k - 325) / 40);                                                              // 창밖으로 뛰어내림
        if (m.k === 380) say('leap', '월턴', () => enter(scene + 1));
      },
      draw(m) {
        const out = read.has('close');
        if (!out) { flame(124, 87); ctx.fillStyle = 'rgba(242,165,65,.07)'; ctx.beginPath(); ctx.arc(125, 92, 46 + Math.sin(t / 9) * 2, 0, 7); ctx.fill(); }
        if (m.hideMe) { lying(VICTOR[0], 148, 97); R(ctx, 160, 90, 38, 6, '#8a8676'); R(ctx, 160, 90, 38, 1, '#a8a492'); }
        if (m.ph < 3 || m.k < 170) npc(VICTOR_FRIEND, m.ph < 2 ? 104 : 128, 1);
        else if (m.k > 290) npc(VICTOR_FRIEND, 40, 1);                                                                     // 소리를 듣고 돌아온 월턴
        if (out) shade(0.35, '8,12,26');
        if (m.in && !(m.out >= 1)) { const o = m.out || 0, d = Math.min(1, (m.k - 170) / 40); npc(ME[d === 1 && (m.mx > 160 || o) ? walk() : 0], m.mx + o * 80, o ? 1 : -1, d * (1 - o * o), FLOOR - (1 - d) * 40 - Math.sin(o * Math.PI / 2) * 40); }
      },
    },
  },

  // 괴물의 길: 눈먼 노인에게 매달리지만 펠릭스에게 맞고 쫓겨남
  reject: {
    name: '드 라세의 오두막 · 안', w: 300, fx: '',
    things: [{ x: 186, q: 'plea', who: '괴물' }, { x: 0, q: 'beaten', who: '괴물', auto: true }, { x: 0, q: 'curse', who: '괴물', auto: true }],
    bg(g, w) {
      planks(g, 0, 0, w, BG_FLOOR, '#43342a', '#2e231b', '#564436', true, 251); px(g, 0, 14, w, 5, '#2c2118'); [0, 90, 240].forEach(x => px(g, x, 0, 5, BG_FLOOR, '#2c2118'));
      planks(g, 10, 54, 26, 64, '#33271e', '#221a13', '#43342a', true, 252); px(g, 31, 86, 2, 3, '#b8a070'); windowFrame(g, 54, 46, 24, 24, '#1c140e', '#7a8a9a', '#5a4636');
      stonewall(g, 204, 40, 34, 78, '#5a5650', '#403c38', '#6e6a62', 253); px(g, 210, 88, 22, 30, '#15100c'); px(g, 200, 84, 42, 4, '#4a3a2c'); px(g, 212, 112, 18, 5, '#3a2d22');            // 벽난로
      px(g, 106, 98, 40, 4, '#6a5038'); px(g, 109, 102, 3, 16, '#4a3626'); px(g, 140, 102, 3, 16, '#4a3626'); px(g, 114, 94, 8, 4, '#b5a88a'); px(g, 130, 92, 5, 6, '#8a6a4a');
      planks(g, 262, 54, 26, 64, '#33271e', '#221a13', '#43342a', true, 254); planks(g, 0, BG_FLOOR, w, BG_H - BG_FLOOR, '#3d3024', '#2a2018', '#4e3e30', false, 255);
    },
    mech: {
      hint: () => !read.has('plea') ? '식구들이 나가고 눈먼 노인만 있습니다. 노인에게 말을 거세요 →' : read.has('beaten') && !read.has('curse') ? '맞서지 말고 달아나세요 →' : '',
      init(m) { m.fx = -14; m.k = 0; m.hit = 0; },
      tick(m) {
        if (!read.has('plea')) { me.x = Math.min(me.x, 190); return; }
        if (m.hit) m.hit--;
        if (!read.has('beaten')) {
          m.lock = true;
          if (me.x - m.fx > 14) m.fx += 2 * PACE; else if (++m.k % 26 === 1) { m.hit = 10; me.x += 4; if (m.k > 60) say('beaten', '괴물'); }
          return;
        }
        m.lock = false; m.stun = 0;
        if (me.x > 246 && !read.has('curse')) say('curse', '괴물');
      },
      draw(m) {
        R(ctx, 214, 106, 14, 8, '#b5533d'); R(ctx, 217, 101 + (t >> 3) % 3, 8, 11, '#f2a541'); R(ctx, 219, 106, 3, 6, '#ffe08a');
        R(ctx, 186, 108, 14, 10, '#4a3626'); npc(OLDMAN, 188, -1, 1, 112);
        if (read.has('plea')) { const d = me.x >= m.fx ? 1 : -1; npc(FELIX[me.x - m.fx > 14 && !read.has('beaten') ? walk() : 0], m.fx, d); R(ctx, m.fx + (d > 0 ? 9 : -4), m.hit > 4 ? 94 : 88, 2, 16, '#8b6a44'); if (m.hit > 5) shade(0.25, '181,83,61'); }
      },
    },
  },

  // 괴물의 길: 윌리엄. 죽음은 보여 주지 않고 화면이 꺼졌다 켜짐. 남는 건 초상화뿐
  william: {
    name: '제네바 근교 · 들판', w: 340, fx: '',
    things: [{ x: 0, q: 'child', who: '괴물', auto: true }, { x: 0, q: 'name', who: '윌리엄', auto: true }, { x: 0, q: 'claim', who: '괴물', auto: true }, { x: 0, q: 'boydead', who: '괴물', auto: true }],
    far(g, w) { sky(g, w, 0, 92, ['#2a2c48', '#5a4460', '#a8605a', '#e0a060']); range(g, w, 98, 40, 0.8, '#3a3450', '#2c2842'); },
    bg(g, w) {
      px(g, 0, 98, w, 20, '#2e3a2c'); for (let x = 0; x < w; x += 5) px(g, x, 97 - (x * 7) % 3, 5, 3, '#2e3a2c');
      [[34, 24], [276, 28]].forEach(([x, s], i) => { px(g, x, 58, 6, 60, '#2a1f18'); leafTree(g, x + 3, 106, s, '#2a1f18', ['#1a2a1e', '#243828', '#3a4a30'], 261 + i); });
      px(g, 0, BG_FLOOR, w, BG_H - BG_FLOOR, '#26301f'); speck(g, 0, BG_FLOOR, w, 26, '#34402a', w * 2, 263); grass(g, 0, BG_FLOOR + 1, w, '#3a4a2c', '#566a3c', 264);
    },
    mech: {
      hint: () => '',
      init(m) { m.bx = 360; m.k = 0; },
      tick(m) {
        if (read.has('boydead')) { m.lock = false; m.k++; return; }
        if (me.x < 96 && !m.on) return;
        m.on = 1; m.lock = true;
        if (m.bx - me.x > 40) { m.bx -= 1.4 * PACE; return; }
        m.k++;
        if (m.k === 15) say('child', '괴물');
        if (m.k === 50) say('name', '윌리엄', () => say('claim', '괴물'));
        if (m.k === 110) say('boydead', '괴물', () => { m.k = 0; me.x = 180; me.dir = 1; });
      },
      draw(m) {
        if (!read.has('boydead')) { if (m.on) { npc(BOY, m.bx, m.k > 25 ? 1 : -1); if (m.k > 25) bang(m.bx + 2, FLOOR - 16); } if (m.k > 52) shade(Math.min(1, (m.k - 52) / 45)); }
        else {
          shade(Math.max(0.45, 1 - m.k / 60), '10,12,28');                                                                // 해가 짐
        }
      },
    },
  },

  // 괴물의 길: 월턴의 선실. 이미 죽은 창조자 앞에 섬
  betray: {
    name: '오크니 · 작업장 창밖', w: 320, fx: 'night',
    things: [{ x: 209, q: 'follow', who: '괴물' }, { x: 0, q: 'broken', who: '괴물', auto: true }, { x: 0, q: 'nomore', who: '빅토르', auto: true }, { x: 0, q: 'window', who: '괴물', auto: true }],
    bg(g, w) {
      sky(g, w, 0, 74, ['#0a0d14', '#111722', '#18202e']); stars(g, w, 60, 40, 401);
      waves(g, 0, 74, w, 44, '#0e1824', '#22344a', 402);
      stonewall(g, 150, 62, 124, BG_FLOOR - 62, '#3a3842', '#2a2830', '#4a4852', 403);
      for (let i = 0; i < 26; i++) px(g, 140 + i, 62 - i, 144 - i * 2, 1, i % 2 ? '#4a3e2a' : '#3a3020');
      windowFrame(g, 196, 76, 26, 18, '#1a1820', '#f2c26b', '#2a2830');
      for (let y = BG_FLOOR; y < BG_FLOOR + 12; y++) for (let x = 188 - (y - BG_FLOOR); x < 230 + (y - BG_FLOOR); x++) if (BAYER[(y & 3) * 4 + (x & 3)] < 3) px(g, x, y, 1, 1, '#3a3424');
      px(g, 0, BG_FLOOR, w, BG_H - BG_FLOOR, '#24262a'); speck(g, 0, BG_FLOOR, w, 26, '#34363c', w * 2, 404);
      [[30, 6], [92, 4], [292, 7]].forEach(([x, h]) => { px(g, x, BG_FLOOR - h, 12, h, '#3a3c44'); px(g, x + 2, BG_FLOOR - h, 6, 1, '#4e5058'); });
    },
    mech: {
      hint: () => !read.has('follow') ? '나를 만든 사람이 섬의 작업장에 있습니다. 불 켜진 창가로 다가가세요 →' : '',
      init(m) { m.k = 0; },
      tick(m) {
        if (!read.has('follow')) { me.x = Math.min(me.x, 214); return; }
        if (read.has('window')) { m.lock = false; return; }
        m.lock = true; m.k++;
        if (m.k === 90) say('broken', '괴물', () => say('nomore', '빅토르', () => say('window', '괴물')));
      },
      draw(m) {
        const tearing = m.k > 15 && m.k < 75, j = tearing ? ((t >> 2) % 2) : 0;
        R(ctx, 197, 77, 24, 16, '#f2c26b'); R(ctx, 197, 88, 24, 2, '#5a4430');
        if (m.k <= 15) R(ctx, 200, 85, 12, 3, '#76866f');
        else [[199, 86], [205, 87], [210, 85], [215, 87]].forEach(([x, y], i) => R(ctx, x + (tearing ? ((t + i * 3) >> 2) % 3 - 1 : 0), y - (tearing ? (t + i * 5) % 6 : 0), 3, 2, '#76866f'));
        R(ctx, 213 + j, 79, 4, 4, '#26222b'); R(ctx, 211 + j, 83, 8, 6, '#26222b');
        R(ctx, 208, 77, 1, 16, '#1a1820'); R(ctx, 197, 84, 24, 1, '#1a1820');
      },
    },
  },

  inn: {
    name: '에비앙 · 여관 창밖', w: 400, fx: '', max: 380,
    things: [{ x: 204, q: 'envy', who: '괴물' }, { x: 0, q: 'gone', who: '괴물', auto: true }],
    bg(g, w) {
      sky(g, w, 0, 70, ['#0c0e1c', '#141a30', '#1e2742']); stars(g, w, 56, 50, 411); moon(g, 330, 24, 7, '#e8dca0', ['#c8bc80', '#2a3450']);
      range(g, w, 74, 18, 4.2, '#1a2034', '#151a2c');
      waves(g, 0, 74, w, 44, '#121c30', '#26385a', 412);
      stonewall(g, 70, 56, 170, BG_FLOOR - 56, '#4a4250', '#36303c', '#5a5262', 413);
      for (let i = 0; i < 22; i++) px(g, 62 + i, 56 - i, 186 - i * 2, 1, i % 2 ? '#3a2d3a' : '#2e2430');
      windowFrame(g, 104, 70, 20, 16, '#15121a', '#1e2236', '#3a2d22');
      windowFrame(g, 190, 74, 28, 22, '#15121a', '#e8b860', '#3a2d22');
      for (let y = BG_FLOOR; y < BG_FLOOR + 12; y++) for (let x = 184 - (y - BG_FLOOR); x < 224 + (y - BG_FLOOR); x++) if (BAYER[(y & 3) * 4 + (x & 3)] < 3) px(g, x, y, 1, 1, '#3a3424');
      px(g, 0, BG_FLOOR, 300, BG_H - BG_FLOOR, '#26281f'); speck(g, 0, BG_FLOOR, 300, 26, '#343828', 600, 414);
      waves(g, 300, BG_FLOOR - 2, w - 300, BG_H - BG_FLOOR + 2, '#121c30', '#26385a', 415); px(g, 296, BG_FLOOR - 2, 6, 4, '#3a3c44');
    },
    mech: {
      hint: m => !read.has('envy') ? '오늘은 그의 결혼식 날 밤입니다. 불 켜진 창가로 다가가세요 →' : m.run && !read.has('dive') ? '빅토르가 총을 쏩니다. 호수로 달아나세요 →' : '',
      done: () => false,
      init(m) { m.k = 0; m.v = 0; m.run = 0; m.out = 0; },
      tick(m) {
        if (!read.has('envy')) { me.x = Math.min(me.x, 214); return; }
        if (!read.has('gone')) { m.lock = true; m.hideMe = m.k > 10 && m.k < 100; if (++m.k === 110) say('gone', '괴물'); return; }
        if (!m.run) { m.lock = true; m.hideMe = false; if (++m.v === 80) { m.run = 1; m.lock = false; } return; }
        if (!read.has('dive')) { if (me.x > 300) { read.add('dive'); m.lock = true; m.hideMe = true; } return; }
        if (++m.out === 70) enter(scene + 1);
      },
      draw(m) {
        ctx.save(); ctx.beginPath(); ctx.rect(191, 75, 26, 20); ctx.clip();
        R(ctx, 191, 75, 26, 20, read.has('gone') ? '#8a6a40' : '#e8b860'); R(ctx, 191, 90, 26, 5, '#d8d2c4');
        if (!read.has('envy') || m.k <= 10) npc(ELIZABETH, 196, 1, 1, 100);
        else lying(ELIZABETH, 193, 92);
        if (m.v > 30) npc(VICTOR[0], 206, -1, 1, 100);
        ctx.restore(); R(ctx, 203, 75, 1, 20, '#15121a'); R(ctx, 191, 84, 26, 1, '#15121a');
        if (m.v >= 62 && m.v < 70) { R(ctx, 199, 86, 6, 2, '#ffe08a'); shade(0.4, '255,240,200'); }
        if (m.k > 10 && !read.has('gone')) shade(1);
        if (m.out && m.out < 30) { R(ctx, me.x - 4 - m.out, FLOOR - 1, 8 + m.out * 2, 1, '#8aa0c0'); npc(ME[0], me.x, 1, 1 - m.out / 30, FLOOR + m.out); }
      },
    },
  },

  wake: {
    name: '북극 · 월턴의 선실', w: 300, fx: '', max: 280,
    things: [{ x: 168, q: 'vend', who: '월턴' }, { x: 0, q: 'maker', who: '괴물', auto: true }, { x: 0, q: 'raft', who: '괴물', auto: true }, { x: 0, q: 'leap', who: '월턴', auto: true }],
    bg: (g, w) => DEATHS.cabin.bg(g, w),
    mech: {
      hint: () => !read.has('vend') ? '나를 만든 사람이 숨을 거두었습니다. 시신 앞으로 가세요 ←' : '',
      done: () => false,
      init(m) { m.k = 0; m.in = 0; m.lock = true; m.hideMe = true; me.x = 240; me.dir = -1; },
      tick(m) {
        if (m.in < 1) { m.in = Math.min(1, m.in + 1 / 40); if (m.in === 1) { m.lock = false; m.hideMe = false; } return; }
        if (!read.has('vend')) return;
        m.lock = true; m.k++;
        if (m.k === 30) say('maker', '괴물', () => say('raft', '괴물'));
        if (m.k > 45) { m.hideMe = true; m.out = Math.min(1, (m.k - 45) / 40); }
        if (m.k === 100) say('leap', '월턴', () => enter(scene + 1));
      },
      draw(m) {
        lying(VICTOR[0], 148, 97); R(ctx, 160, 90, 38, 6, '#8a8676'); R(ctx, 160, 90, 38, 1, '#a8a492');
        if (read.has('vend') || me.x < 200) npc(VICTOR_FRIEND, 60, 1);
        shade(0.35, '8,12,26');
        if (m.in < 1) npc(ME[0], 240, -1, m.in, FLOOR - (1 - m.in) * 40);
        if (m.out && m.out < 1) npc(ME[walk()], me.x + m.out * (240 - me.x), 1, 1 - m.out * m.out, FLOOR - Math.sin(m.out * Math.PI / 2) * 40);
      },
    },
  },

  // 두 길의 끝: 괴물이 장작더미에 올라 스스로를 태움
  pyre: {
    name: '지구의 최북단', w: 320, fx: '', last: true, max: 300,
    things: [{ x: 0, q: 'pyre', who: '괴물', auto: true }, { x: 0, q: 'ashes', who: '괴물', auto: true }],
    far(g, w) { ART.arctic.far(g, w); },
    bg(g, w) { ART.arctic.near(g, w, { iceEnd: w }); },
    mech: {
      hint: m => m.up ? '' : route === 'creature' ? '장작더미에 오르세요 →' : '',
      init(m) { m.k = 0; m.fire = 0; m.bx = 24; m.hideMe = route === 'victor'; },
      tick(m) {
        if (!m.up) {
          if (route === 'victor') { m.lock = true; m.bx += 0.8 * PACE; me.x = m.bx; me.step += PACE; } else m.bx = me.x;   // 빅토르의 길에서는 지켜보기만 함
          if (m.bx >= 154) { m.up = 1; m.lock = true; m.hideMe = true; }
          return;
        }
        m.k++;
        if (m.k === 50) say('pyre', '괴물');
        if (m.k > 60 && m.k < 260) m.fire = Math.min(1, m.fire + 0.008);
        if (m.k === 230) say('ashes', '괴물');
        if (m.k > 235) m.fire = Math.max(0, m.fire - 0.005);
        if (m.k === 400) { ending = 4; raftX = 0; }
      },
      draw(m) {
        if (m.fire) { const r = 96, g = ctx.createRadialGradient(166, 96, 6, 166, 96, r); g.addColorStop(0, `rgba(242,140,50,${0.42 * m.fire})`); g.addColorStop(1, 'rgba(242,140,50,0)'); ctx.fillStyle = g; ctx.fillRect(166 - r, 96 - r, r * 2, r * 2); }
        const burnt = Math.max(0, Math.min(1, (m.k - 150) / 80));                                                          // 불길 속에서 사라짐
        if (!m.up) { if (route === 'victor') npc(ME[walk()], m.bx, 1); } else if (burnt < 1) npc(ME[0], 160, 1, 1 - burnt, 101);
        for (let i = 0; i < 5; i++) { const w = 46 - i * 5; R(ctx, 166 - w / 2, 115 - i * 3.4, w, 3, burnt > 0.4 ? '#2a2422' : i % 2 ? '#5a4030' : '#6e5038'); R(ctx, 166 - w / 2, 115 - i * 3.4, 3, 3, '#2a1f18'); }
        for (let x = -22; x <= 22 && m.fire; x += 4) {                                                                     // 불길
          const h = Math.round(m.fire * (54 - Math.abs(x) * 1.6 + ((t >> 4) % 2) * 6)) + 3;                                     // 다 같이 위로만, 두 박자
          R(ctx, 166 + x, 116 - h, 4, h, '#b5533d'); R(ctx, 166 + x, 116 - h * 0.7, 3, h * 0.7, '#f2a541'); R(ctx, 167 + x, 116 - h * 0.4, 2, h * 0.4, '#ffe08a');
        }
        if (m.k > 90) for (let i = 0; i < 12; i++) { const a = (t * 0.5 + i * 31) % 90; R(ctx, 146 + (i * 17) % 40, 96 - Math.floor(a / 3) * 3, 1, 1, i % 3 ? '#8a8790' : '#f2a541'); }   // 곧게 올라가는 재와 불티
      },
    },
  },
};
const VICTOR_FRIEND = dressed(['...kkkk...', '..kCCCCk..', '.kCCCCCCk.', '..kwkwkk..', '..kwwwwk..', '..kbbbbk..', '..krrrrk..', '.krryyrrk.', '.krryyrrk.',
  'wkrrrrrrkw', '..rrrrrr..', '..rrrrrr..', '..pp..pp..', '..pp..pp..', '..kk..kk..'], 'c');   // 월턴
