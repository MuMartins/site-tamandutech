const cur = document.getElementById('cur'), curR = document.getElementById('cur-r');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => { 
  mx = e.clientX; 
  my = e.clientY; 
  cur.style.left = (mx - 5) + 'px'; 
  cur.style.top = (my - 5) + 'px' 
});

setInterval(() => { 
  tx += (mx - tx) * .14; 
  ty += (my - ty) * .14; 
  curR.style.left = (tx - 14) + 'px'; 
  curR.style.top = (ty - 14) + 'px' 
}, 16);

document.querySelectorAll('a,button,.cat-card').forEach(el => {
  el.addEventListener('mouseenter', () => cur.style.transform = 'scale(2)');
  el.addEventListener('mouseleave', () => cur.style.transform = 'scale(1)');
});

const rv = document.querySelectorAll('.rv');
const io = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('v'), i * 65);
      io.unobserve(e.target);
    }
  });
}, { threshold: .07 });
rv.forEach(el => io.observe(el));

const cats = {
  combate: {
    emoji: '⚔️', name: 'COMBATE', tag: '// ROBÔS DE BATALHA · ENGENHARIA DE GUERRA',
    desc: 'A categoria Combate é onde engenharia e adrenalina se encontram. Nossos robôs são projetados para durar e para vencer — com chassis robustos, sistemas de ataque e defesa customizados.',
    robots: [
      { name: 'ROBÔ 01', tag: 'PESO LEVE', desc: 'Robô de combate com sistema de ataque dianteiro e chassis em alumínio usinado.' }, 
      { name: 'ROBÔ 02', tag: 'EM DESENVOLVIMENTO', desc: 'Novo projeto com drivetrain melhorado e armamento customizado.' }
    ],
    members: [
      { e: '⚔️', n: 'MEMBRO A', r: 'CAPITÃO', y: 'Engenharia' }, 
      { e: '⚙️', n: 'MEMBRO B', r: 'HARDWARE', y: 'Engenharia' }, 
      { e: '💻', n: 'MEMBRO C', r: 'SOFTWARE', y: 'Comp. Science' }, 
      { e: '🔩', n: 'MEMBRO D', r: 'MECÂNICA', y: 'Engenharia' }
    ]
  },
  hockey: {
    emoji: '🏒', name: 'HOCKEY', tag: '// ROBÔ HOCKEY · VELOCIDADE E PRECISÃO',
    desc: 'Robôs que jogam hockey — velocidade, controle de bola e estratégia em tempo real. Uma das categorias mais dinâmicas, unindo eletrônica, mecânica e programação de alto nível.',
    robots: [
      { name: 'PUCK 01', tag: 'EM DESENVOLVIMENTO', desc: 'Primeiro robô hockey da TT. Foco em velocidade de reação e precisão de chute.' }
    ],
    members: [
      { e: '🏒', n: 'MEMBRO A', r: 'CAPITÃO', y: 'Engenharia' }, 
      { e: '⚡', n: 'MEMBRO B', r: 'ELETRÔNICA', y: 'Eng. Elétrica' }, 
      { e: '💡', n: 'MEMBRO C', r: 'FIRMWARE', y: 'Comp. Science' }
    ]
  },
  'sumo-mini': {
    emoji: '🤼', name: 'SUMÔ MINI', tag: '// MINI-SUMÔ AUTÔNOMO E RC · RING BATTLE',
    desc: 'Robôs que empurram, dominam e vencem. O mini-sumô exige robôs pequenos e poderosos que detectam o adversário e reagem em milissegundos.',
    robots: [
      { name: 'RESSACA', tag: '🏆 CAMPEÃO RC', desc: 'Nosso campeão invicto na categoria Rádio Controlado.' }, 
      { name: 'TSUNAMI', tag: '5º LUGAR (RC & AUTO)', desc: 'Competidor de elite, conquistando o quinto lugar tanto na categoria RC quanto no modo Autônomo.' }
    ],
    members: [
      { e: '🤼', n: 'MEMBRO A', r: 'CAPITÃO', y: 'Engenharia' }, 
      { e: '⚙️', n: 'MEMBRO B', r: 'MECÂNICA', y: 'Eng. Mecânica' }, 
      { e: '💻', n: 'MEMBRO C', r: 'CONTROLE', y: 'Engenharia' }, 
      { e: '📡', n: 'MEMBRO D', r: 'SENSORES', y: 'Comp. Science' }
    ]
  },
  'sumo-lego': {
    emoji: '🧱', name: 'SUMÔ LEGO', tag: '// SUMÔ COM LEGO · CRIATIVIDADE EM BLOCOS',
    desc: 'Mesmas regras do sumô, mas com peças LEGO. A categoria exige criatividade máxima dentro de limites definidos — tornando a engenharia ainda mais desafiadora.',
    robots: [
      { name: 'LEGO BOT', tag: 'EM DESENVOLVIMENTO', desc: 'Robô sumô com peças LEGO, programado via Mindstorms/Spike.' }
    ],
    members: [
      { e: '🧱', n: 'MEMBRO A', r: 'CAPITÃO', y: 'Engenharia' }, 
      { e: '🔧', n: 'MEMBRO B', r: 'HARDWARE', y: 'Engenharia' }, 
      { e: '📝', n: 'MEMBRO C', r: 'PROGRAMAÇÃO', y: 'Comp. Science' }
    ]
  },
  'segue-linha': {
    emoji: '➰', name: 'SEGUE LINHA', tag: '// LINE FOLLOWER · NOSSA CATEGORIA CAMPEÃ 🏆',
    desc: 'Velocidade extrema e precisão milimétrica. PCBs customizadas, sensores IR de alta resolução e controle PID refinado. É aqui que a TT brilha mais — já conquistamos o 1º lugar em competições nacionais.',
    robots: [
      { name: 'SEMREH V2', tag: '🏆 CAMPEÃO NACIONAL', desc: 'Nossa joia. PCB desenvolvida internamente, PID otimizado, chassis em 3D. O robô mais rápido da TT.' }, 
      { name: 'BRAIA', tag: 'LINE FOLLOWER', desc: 'Companheiro do Semreh. Veloz e confiável.' }, 
      { name: 'VESPA', tag: 'LINE FOLLOWER', desc: 'Ágil, com controle via Bluetooth.' }, 
      { name: 'GADÃO', tag: 'DESENVOLVIMENTO', desc: 'Robô de testes para validar novas estratégias de controle.' }
    ],
    members: [
      { e: '➰', n: 'MEMBRO A', r: 'CAPITÃO', y: 'Engenharia' }, 
      { e: '🔌', n: 'MEMBRO B', r: 'PCB / HW', y: 'Eng. Elétrica' }, 
      { e: '💻', n: 'MEMBRO C', r: 'FIRMWARE', y: 'Comp. Science' }, 
      { e: '🖨️', n: 'MEMBRO D', r: 'IMPRESSÃO 3D', y: 'Engenharia' }, 
      { e: '📊', n: 'MEMBRO E', r: 'TESTES', y: 'Engenharia' }
    ]
  },
  adm: {
    emoji: '📋', name: 'ADM', tag: '// FINANCEIRO · MARKETING · RECURSOS HUMANOS',
    desc: 'A TamanduTech não existe só de robôs. Nossa área ADM é a engrenagem que mantém tudo funcionando — gerenciando recursos, construindo a marca e cuidando das pessoas do time.',
    robots: null,
    members: [
      { e: '💰', n: 'MEMBRO A', r: 'FINANCEIRO', y: 'Administração' }, 
      { e: '📢', n: 'MEMBRO B', r: 'MARKETING', y: 'Comunicação' }, 
      { e: '📸', n: 'MEMBRO C', r: 'CONTEÚDO', y: 'Comunicação' }, 
      { e: '🤝', n: 'MEMBRO D', r: 'RH', y: 'Administração' }, 
      { e: '🎨', n: 'MEMBRO E', r: 'DESIGN', y: 'Design' }
    ]
  }
};

function openCat(id) {
  const c = cats[id]; 
  if (!c) return;
  document.getElementById('main-page').style.display = 'none';
  document.getElementById('cat-page').style.display = 'block';
  window.scrollTo(0, 0);
  document.getElementById('cp-emoji').textContent = c.emoji;
  document.getElementById('cp-title').textContent = c.name;
  document.getElementById('cp-tag').textContent = c.tag;
  document.getElementById('cp-desc').textContent = c.desc;
  
  const rs = document.getElementById('cp-robots-section');
  if (c.robots && c.robots.length) {
    rs.style.display = 'block';
    document.getElementById('cp-robots').innerHTML = c.robots.map(r => 
      `<div class="robot-card"><span class="r-tag">${r.tag}</span><h3 class="r-name">${r.name}</h3><p class="r-desc">${r.desc}</p></div>`
    ).join('');
  } else { 
    rs.style.display = 'none'; 
  }
  
  document.getElementById('cp-members').innerHTML = c.members.map(m => 
    `<div class="member-card"><div class="m-av">${m.e}</div><h4 class="m-name">${m.n}</h4><span class="m-role">${m.r}</span><p class="m-year">${m.y}</p></div>`
  ).join('');
}

function showMain() {
  document.getElementById('cat-page').style.display = 'none';
  document.getElementById('main-page').style.display = 'block';
  window.scrollTo(0, 0);
}