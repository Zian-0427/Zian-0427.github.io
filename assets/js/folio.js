(() => {
  const root = document.documentElement;
  const theme = document.querySelector('.theme');
  const mode = () => root.dataset.theme === 'dark';
  theme.hidden = false;
  theme.setAttribute('aria-pressed', String(mode()));
  theme.onclick = () => {
    root.dataset.theme = mode() ? 'light' : 'dark';
    theme.setAttribute('aria-pressed', String(mode()));
    try { localStorage.setItem('zian-theme', root.dataset.theme) } catch (_) {}
  };

  const nav = [...document.querySelectorAll('nav a[href*="#"]')].map(link =>
    [link, document.getElementById(link.hash.slice(1))]).filter(pair => pair[1]);
  let scheduled = false;
  function syncNavigation() {
    const end = root.scrollHeight - innerHeight;
    const progress = end > 0 ? Math.max(0, Math.min(1, scrollY / end)) : 0;
    root.style.setProperty('--progress', progress);
    const active = end > 0 && scrollY >= end - 2
      ? nav[nav.length - 1]
      : nav.filter(([, section]) => section.getBoundingClientRect().top <= 135).pop() || nav[0];
    nav.forEach(pair => {
      if (pair === active) pair[0].setAttribute('aria-current', 'location');
      else pair[0].removeAttribute('aria-current');
    });
    scheduled = false;
  }
  function schedule() {
    if (!scheduled) requestAnimationFrame(syncNavigation);
    scheduled = true;
  }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  addEventListener('load', schedule);
  addEventListener('hashchange', syncNavigation);
  syncNavigation();

  const menu = document.querySelector('.menu-toggle');
  const links = document.getElementById(menu.getAttribute('aria-controls'));
  const isOpen = () => menu.getAttribute('aria-expanded') === 'true';
  const collapse = () => menu.setAttribute('aria-expanded', 'false');
  menu.hidden = false;
  menu.onclick = () => menu.setAttribute('aria-expanded', String(!isOpen()));
  document.addEventListener('click', e => {
    if (isOpen() && !menu.contains(e.target)) collapse();
  });
  document.addEventListener('focusin', e => {
    if (isOpen() && !menu.contains(e.target) && !links.contains(e.target)) collapse();
  });
  document.addEventListener('keydown', e => {
    if (isOpen() && e.key === 'Escape') { collapse(); menu.focus() }
  });
  matchMedia('(max-width:820px)').addEventListener('change', collapse);

  const copy = document.querySelector('.copy-email');
  if (copy && navigator.clipboard?.writeText) {
    const address = document.querySelector('.address a');
    const status = document.querySelector('.copied');
    let dismiss;
    copy.hidden = false;
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(address.textContent.trim());
        status.textContent = 'Email copied';
      } catch {
        window.getSelection().selectAllChildren(address);
        status.textContent = 'Email selected · Copy manually';
      }
      clearTimeout(dismiss);
      dismiss = setTimeout(() => { status.textContent = '' }, 2800);
    };
  }

  const wc = document.querySelector('#wechat');
  if (wc) {
    wc.hidden = false;
    const id = document.querySelector('#wechat-id');
    function reveal(visible) {
      id.hidden = !visible;
      wc.setAttribute('aria-expanded', String(visible));
    }
    wc.onclick = () => reveal(id.hidden);
    document.addEventListener('click', e => { if (!wc.parentElement.contains(e.target)) reveal(false) });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !id.hidden) { reveal(false); wc.focus() } });
  }

  const dialog = document.querySelector('.viewer');
  if (!dialog || !dialog.showModal) return;
  const get = s => dialog.querySelector(s);
  const image = get('img');
  const film = get('.film');
  const strip = get('.film-strip img');
  const seek = get('.film input');
  const play = get('.play');
  const switchView = get('.switch-view');
  const gallery = [...document.querySelectorAll('.paper .plate')];
  let index = 0, timer = null;
  function sample(value) {
    seek.value = value;
    strip.style.setProperty('--sample', value);
    get('output').textContent = 'Sample ' + (value + 1);
    seek.setAttribute('aria-valuetext', get('output').textContent);
  }
  function stop() {
    clearInterval(timer);
    timer = null;
    play.textContent = '▶';
    play.setAttribute('aria-label', 'Show samples');
  }
  function start() {
    stop();
    if (Number(seek.value) === 4) sample(0);
    play.textContent = 'Ⅱ';
    play.setAttribute('aria-label', 'Pause slideshow');
    timer = setInterval(() => {
      sample(Number(seek.value) + 1);
      if (Number(seek.value) === 4) stop();
    }, 1100);
  }
  function compare() {
    stop();
    film.hidden = true;
    get('.large-view').hidden = false;
    switchView.textContent = 'Show samples';
  }
  switchView.onclick = () => {
    if (!film.hidden) return compare();
    strip.src = gallery[index].querySelector('img').src;
    get('.large-view').hidden = true;
    film.hidden = false;
    switchView.textContent = 'Full figure';
    sample(0);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) start();
  };
  play.onclick = () => timer === null ? start() : stop();
  seek.oninput = () => { stop(); sample(Number(seek.value)) };
  dialog.addEventListener('close', stop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop() });
  function display(next) {
    index = (next + gallery.length) % gallery.length;
    const link = gallery[index];
    compare();
    switchView.hidden = !link.querySelector('.sequence');
    const paper = link.closest('.paper');
    const title = paper.querySelector('h3 a');
    get('.fig-index').textContent = 'Figure ' + link.dataset.figure + '   ·   Paper ' + (index+1) + ' of ' + gallery.length;
    get('#fig-title').textContent = title.textContent;
    get('#fig-description').textContent = paper.querySelector('.takeaway')?.textContent || '';
    get('.source').href = link.dataset.source;
    get('.large-view').href = link.href;
    image.alt = link.querySelector('img').alt;
    image.src = link.href;
    get('.prev').hidden = get('.next').hidden = gallery.length < 2;
    dialog.scrollTop = 0;
    if (dialog.open && (film.contains(document.activeElement) || document.activeElement === switchView)) get('.next').focus();
  }
  for (const link of gallery) {
    link.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      display(gallery.indexOf(link));
      dialog.showModal();
    });
  }
  get('.prev').onclick = () => display(index-1);
  get('.next').onclick = () => display(index+1);
  get('.close-view').onclick = () => dialog.close();
  dialog.onkeydown = e => {
    if (e.target === seek || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'ArrowLeft') display(index-1);
    if (e.key === 'ArrowRight') display(index+1);
  };
  const full = get('.large-view');
  let origin;
  full.addEventListener('touchstart', e => {
    origin = e.touches.length === 1 ? e.touches[0] : null;
  }, { passive:true });
  full.addEventListener('touchend', e => {
    if (!origin || e.touches.length || window.visualViewport?.scale > 1) return;
    const dx = e.changedTouches[0].clientX - origin.clientX;
    const dy = e.changedTouches[0].clientY - origin.clientY;
    origin = null;
    if (Math.abs(dx) > Math.max(55, 2 * Math.abs(dy))) {
      if (e.cancelable) e.preventDefault();
      display(index + (dx < 0 ? 1 : -1));
    }
  }, { passive:false });
  dialog.onclick = e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  };
})();

// Hover interactions complement the tap and keyboard controls.
(() => {
  const q = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const body = document.body;
  const track=document.createElement('span');
  track.className='track';
  q('nav').append(track);
  for (const a of all('nav a')){
    const follow=()=>{
      track.style.width=a.offsetWidth+'px';
      track.style.transform='translateX('+a.offsetLeft+'px)';
      track.classList.add('on');
    };
    a.onpointerenter=follow;
    a.onfocus=follow;
  }
  q('nav').onpointerleave=q('nav').onfocusout=()=>track.classList.remove('on');
  const interactive = e => e.pointerType !== 'touch';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  for (const row of all('.paper, .position, .topic, .story')){
    row.onpointermove=e=>{
      if(!interactive(e) || reduced.matches)return;
      const r=row.getBoundingClientRect();
      row.style.setProperty('--x',e.clientX-r.left+15+'px');
      row.style.setProperty('--y',e.clientY-r.top-4+'px');
    };
  }
  if (!q('.intro figure img')) return;
  const portrait=document.createElement('span');
  portrait.className='portrait';
  const img=q('.intro figure img');
  img.before(portrait);
  portrait.append(img);
  portrait.onpointermove=e=>{
    if(!interactive(e) || reduced.matches)return;
    const box=portrait.parentElement.getBoundingClientRect();
    const x=(e.clientX-box.left)/box.width, y=(e.clientY-box.top)/img.clientHeight;
    const st=portrait.style;
    st.setProperty('--rx',(0.5-y)*7+'deg');
    st.setProperty('--ry',(x-0.5)*9+'deg');
    st.setProperty('--px',x*100+'%');
    st.setProperty('--py',y*100+'%');
  };
  const duet=q('.plate-duet');
  const tag=duet?.querySelector('.sequence');
  if (tag) {
  const original=tag.textContent;
  duet.onpointermove=e=>{
    if(!interactive(e))return;
    const r=duet.getBoundingClientRect();
    const i=Math.max(0,Math.min(4,Math.floor(5*(e.clientX-r.left)/r.width)));
    duet.dataset.scrubbing = 'true';
    duet.style.setProperty('--sample',i);
    duet.style.setProperty('--head',20*(i+1)+'%');
    tag.textContent='Sample '+(i+1);
  };
  duet.onpointerleave=()=>{
    delete duet.dataset.scrubbing;
    duet.style.removeProperty('--sample');
    duet.style.removeProperty('--head');
    tag.textContent=original;
  };

  }

  const popup=cls=>{
    const el=document.createElement('div');
    el.className=cls; el.hidden=true; el.setAttribute('aria-hidden','true');
    body.append(el);
    return el;
  };
  const tip=popup('people-tip'),zoom=popup('zoom-tip');
  const names=new Map();
  for(const author of all('.authors')){
    for (const child of [...author.childNodes]){
      if(child.nodeType!==Node.TEXT_NODE)continue;
      const parts=child.data.split(/(,\s*)/);
      const nodes=parts.map(part=>{
        const name=part.trim();
        if(!name || name==='...' || name.startsWith(','))return document.createTextNode(part);
        const label=document.createElement('span');
        label.className='person';label.textContent=part;
        if(!names.has(name))names.set(name,[]);
        names.get(name).push(label);
        return label;
      });
      child.replaceWith(...nodes);
    }
  }
  const resetNames=()=>{
    tip.hidden=true;
    all('.joint').forEach(row=>row.classList.remove('joint'));
    all('.match').forEach(el=>el.classList.remove('match'));
  };
  for(const [name,nodes] of names){
    for(const label of nodes){
      label.onpointerenter=e=>{
        if(!interactive(e))return;
        resetNames();
        nodes.forEach(el=>{
          el.classList.add('match');
          el.closest('.paper').classList.add('joint');
        });
        tip.textContent=name+' · '+nodes.length+(nodes.length===1?' shared paper':' shared papers');
        tip.hidden=false;
        const r=label.getBoundingClientRect();
        tip.style.top=(r.top>130?r.top-tip.offsetHeight-7:r.bottom+8)+'px';
        tip.style.left=Math.max(7,Math.min(innerWidth-tip.offsetWidth-8,e.clientX-tip.offsetWidth/2))+'px';
      };
      label.onpointerleave=resetNames;
    }
  }
  const large=new Image(),text=document.createElement('small');
  zoom.append(large,text);
  let timer=null,active=null;
  const cancel=()=>{clearTimeout(timer);zoom.hidden=true;active=null};
  all('.plate:not(.plate-duet)').forEach(a=>{
    a.onpointerenter=e=>{
      if(!interactive(e)||innerWidth<800)return;
      cancel();active=a;
      timer=setTimeout(async()=>{
        large.src=a.href;
        try{await large.decode()}catch{return}
        if(active!==a)return;
        const r=a.getBoundingClientRect();
        text.textContent=a.querySelector('img').alt;
        text.hidden=!text.textContent;
        zoom.hidden=false;
        const above=r.top-zoom.offsetHeight-10;
        const below=r.bottom+10;
        const side=above<74 && below+zoom.offsetHeight>innerHeight-10;
        const top=side ? Math.max(12,Math.min(innerHeight-zoom.offsetHeight-12,r.top+r.height/2-zoom.offsetHeight/2)) : above>=74?above:below;
        zoom.style.top=top+'px';
        zoom.style.left=(side?r.right+15:Math.max(10,r.left-6))+'px';
      },300);
    };
    a.onpointerleave=cancel;
  });
  const clear=()=>{if(!tip.hidden) resetNames(); if(active) cancel()};
  addEventListener('scroll',clear,{passive:true});addEventListener('resize',clear);
  addEventListener('pointerdown',clear);addEventListener('blur',clear);
  addEventListener('keydown',e=>{if(e.key==='Escape') clear()});
})();
