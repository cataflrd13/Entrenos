/* Entre Nos — colección editorial de seis invitaciones v2. Compatible con el index.html existente. */
(() => {
  'use strict';
  if (typeof renderCouple !== 'function' || typeof renderGuest !== 'function') return;
  const themes = {
    romantica: ['Romántica','#fff3ef','#a65d70','#493537','serif','❦'],
    botanica: ['Botánica','#edf1e6','#526d55','#344438','serif','❧'],
    luxury: ['Luxury','#211e21','#e4c48e','#f8efe0','serif','✧'],
    minimalista: ['Minimalista','#fbfaf6','#393633','#393633','sans','—'],
    bohemia: ['Bohemia','#f4e4d6','#a55e42','#654535','serif','☼'],
    vintage: ['Vintage','#f7edd9','#85654e','#4c3b32','classic','❦']
  };
  const fonts = {serif:'Georgia,serif', classic:'Palatino, "Book Antiqua", Georgia,serif', sans:'Arial,Helvetica,sans-serif', mono:'"Courier New",monospace'};
  const hex = (v,f) => typeof v==='string' && /^#[0-9a-f]{6}$/i.test(v) ? v : f;
  const photo = v => typeof v==='string' && v.length<=190000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(v) ? v : '';
  const string = (v,n) => typeof v==='string' ? v.slice(0,n) : '';
  const own = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
  function clean(raw){
    const r=raw && typeof raw==='object' ? raw : {};
    const theme=own(themes,r.theme)?r.theme:'romantica', t=themes[theme];
    return {theme,bg:hex(r.bg,t[1]),accent:hex(r.accent,t[2]),text:hex(r.text,t[3]),font:own(fonts,r.font)?r.font:t[4],headline:string(r.headline,100)||'¡Nos casamos!',dress:string(r.dress,200),schedule:string(r.schedule,1000),deadline:/^\d{4}-\d{2}-\d{2}$/.test(r.deadline||'')?r.deadline:'',cover:photo(r.cover),gallery:Array.isArray(r.gallery)?Array.from({length:3},(_,i)=>photo(r.gallery[i])):['','','']};
  }
  const style=document.createElement('style');
  style.textContent=`
.en-editor{display:grid;grid-template-columns:minmax(0,1fr) minmax(0, .9fr);gap:22px;align-items:start}.en-editor .card{min-width:0}.en-editor h3{margin-bottom:12px}.en-choices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0 20px}.en-choice{border:1px solid var(--line);border-radius:10px;background:white;padding:6px;color:var(--ink);font-size:12px;min-width:0}.en-choice[aria-pressed=true]{outline:2px solid var(--rose)}.en-swatch{display:grid;place-content:center;gap:4px;min-height:88px;border:1px solid currentColor;border-radius:36px 36px 4px 4px;font:21px Georgia;text-align:center}.en-swatch small{font:10px system-ui}.en-editor input[type=color]{height:44px;padding:4px}.en-uploads{display:grid;grid-template-columns:1fr 1fr;gap:10px}.en-upload{border:1px dashed var(--line);border-radius:10px;padding:10px;min-width:0}.en-upload img{width:100%;height:88px;object-fit:cover;border-radius:6px}.en-upload input{padding:5px;font-size:11px}.en-preview{border:1px solid var(--line);border-radius:16px;padding:10px;background:white;position:sticky;top:80px;min-width:0}.en-preview-label{padding:8px;text-align:center;font-size:11px;letter-spacing:2px;color:var(--muted)}
.en-invite{background:var(--en-bg);color:var(--en-text);font-family:var(--en-font);border-radius:14px;overflow:hidden;overflow-wrap:anywhere}.en-invite h1,.en-invite h2,.en-invite h3{font-family:var(--en-font);color:var(--en-accent)}.en-invite .eyebrow,.en-invite .symbol,.en-invite a,.en-invite .muted{color:var(--en-accent)}.en-invite .card{background:transparent;border-color:var(--en-accent);color:var(--en-text)}.en-invite .card .muted{color:var(--en-text)}.en-invite .hero{background:none;border:1px solid var(--en-accent);min-height:0;margin:0 auto 26px;padding:35px 20px;border-radius:140px 140px 12px 12px;display:block}.en-invite .hero:before,.en-invite .hero:after{display:none}.en-invite .hero h1{font-size:clamp(38px,7vw,78px);letter-spacing:-.045em}.en-invite .hero p{white-space:pre-line}.en-invite .en-ornament{color:var(--en-accent);font:40px Georgia;margin:0 0 10px}.en-invite .en-cover{display:block;width:min(100%,640px);max-height:420px;aspect-ratio:4/3;object-fit:cover;border-radius:100px 100px 6px 6px;margin:0 auto 22px}.en-invite .btn{background:var(--en-accent);border-color:var(--en-accent);color:var(--en-button-text);font-family:system-ui}.en-invite .count div{color:var(--en-text);border-color:var(--en-accent)}.en-invite .count strong{color:var(--en-text)}.en-invite .en-gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:10px}.en-invite .en-gallery img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:8px}.en-invite .en-extra{white-space:pre-line}.en-invite[data-en-theme=luxury] .hero{border:4px double var(--en-accent);border-radius:4px}.en-invite[data-en-theme=minimalista] .hero{border-width:0 0 1px;border-radius:0}.en-invite[data-en-theme=bohemia] .hero{border-radius:45% 45% 8px 8px}.en-invite[data-en-theme=vintage] .hero{border:5px double var(--en-accent);border-radius:18px}.en-invite[data-en-theme=botanica] .hero{border-radius:12px 100px 12px 100px}.en-demo{padding:12px}.en-demo .hero{padding:24px 12px;margin-bottom:12px}.en-demo .hero h1{font-size:clamp(24px,4vw,40px)}.en-demo .en-cover{max-height:220px}.en-demo .section{margin:16px 0}.en-demo .card{padding:12px}.en-demo .section-title{margin:0 0 12px}.en-demo .section-title h2{font-size:22px}.en-demo .en-ornament{font-size:28px}.en-demo .en-gallery img{aspect-ratio:1}.en-public{padding:24px!important}.en-public .section{margin:32px 0}.en-public label{color:var(--en-text)}.en-public .section-title .muted{color:var(--en-text)}
@media(max-width:750px){.en-editor{grid-template-columns:1fr}.en-preview{position:static}.en-public{padding:14px!important}.en-invite .hero{padding:24px 14px}.en-choices{grid-template-columns:repeat(3,minmax(0,1fr))}}`;
  style.textContent += `
/* Colección editorial: seis composiciones, no solo seis paletas. */
.en-invite{--en-line:color-mix(in srgb,var(--en-accent) 42%,transparent);border-radius:0;line-height:1.6}
.en-invite .hero.en-hero{padding:0;display:block;border:0;border-radius:0;overflow:hidden;margin:0 0 28px;min-height:0;text-align:center;isolation:isolate}
.en-invite .en-hero .en-composition{display:grid;position:relative;align-items:center;min-height:440px;padding:42px 30px;gap:24px;overflow:hidden;isolation:isolate}
.en-invite .en-copy{position:relative;z-index:2;min-width:0;padding:28px 12px;display:flex;flex-direction:column;align-items:center;gap:12px}
.en-invite .en-copy h1{font-weight:400;line-height:1.03;font-size:clamp(42px,6.5vw,88px);letter-spacing:-.05em;margin:0;text-wrap:balance;overflow-wrap:anywhere}
.en-invite .en-copy .eyebrow{font:600 10px/1.5 system-ui;letter-spacing:3px;text-transform:uppercase}
.en-invite .en-copy .date{font:500 12px/1.5 system-ui;letter-spacing:2px}
.en-invite .en-copy p{max-width:500px;margin:0;white-space:pre-line;font-size:16px;line-height:1.65}
.en-invite .en-copy .count{margin:6px 0;flex-wrap:wrap}
.en-invite .en-copy .count div{min-width:52px}
.en-invite .en-copy .btn{margin-top:8px;padding:12px 24px;border-radius:2px;letter-spacing:.4px;font-size:13px}
.en-invite .en-copy .en-rule{width:52px;border-top:1px solid var(--en-accent);opacity:.7}
.en-invite .en-photo{position:relative;z-index:1;margin:0;min-width:0;overflow:hidden;align-self:stretch;display:grid;place-items:center}
.en-invite .en-photo img{display:block;width:100%;height:100%;max-height:640px;object-fit:cover;min-height:280px}
.en-invite .en-deco{position:absolute;pointer-events:none;z-index:0;color:var(--en-accent);width:200px;height:260px;opacity:.55;overflow:visible}
.en-invite .en-deco.a{top:-20px;left:-35px;transform:rotate(-8deg)}
.en-invite .en-deco.b{bottom:-20px;right:-35px;transform:rotate(180deg)}
.en-invite .en-seal{display:grid;place-items:center;width:50px;height:50px;border:1px solid var(--en-accent);border-radius:50%;color:var(--en-accent);font:italic 22px Georgia;letter-spacing:-1px;margin:0 auto 5px}
.en-invite .en-hero .en-kicker{font:10px/1.4 system-ui;letter-spacing:2.5px;text-transform:uppercase;color:var(--en-accent)}
.en-invite .en-hero .en-sub{font:italic 18px Georgia;color:var(--en-accent)}
.en-invite .section-title h2{font-size:clamp(26px,4vw,42px)}
.en-invite .section-title:after{content:'';display:block;width:40px;border-top:1px solid var(--en-accent);margin:18px auto 0;opacity:.6}
.en-invite .card{border-color:var(--en-line);border-radius:0;padding:24px}.en-invite .section{padding:0 12px}.en-invite .form input,.en-invite .form select,.en-invite .form textarea{border-radius:4px;color:#342c2c;background:#fff}
.en-invite .en-gallery img{border-radius:0}.en-invite .en-ornament{display:none}
/* Romántica: portada editorial dividida, flores y arco fino. */
.en-invite[data-en-theme=romantica] .en-composition{background:radial-gradient(ellipse at 10% 10%,#e9b0bd35,transparent 55%),radial-gradient(ellipse at 100% 100%,#d9a69e30,transparent 60%);border:1px solid var(--en-line)}
.en-invite[data-en-theme=romantica] .en-composition.has-photo{grid-template-columns:1fr .95fr;padding:36px 34px}
.en-invite[data-en-theme=romantica] .en-photo{order:2;border-radius:48% 48% 3px 3px;border:1px solid var(--en-accent);padding:7px}.en-invite[data-en-theme=romantica] .en-photo img{border-radius:inherit}
.en-invite[data-en-theme=romantica] .en-copy h1{font-style:italic}.en-invite[data-en-theme=romantica] .en-copy .btn{border-radius:7px}
/* Botánica: marco de ramas, fotografía horizontal y composición centrada. */
.en-invite[data-en-theme=botanica] .en-composition{border:1px solid var(--en-line);margin:8px;padding:24px 38px 34px;gap:0}
.en-invite[data-en-theme=botanica] .en-deco{width:240px;height:330px;opacity:.64}.en-invite[data-en-theme=botanica] .en-photo{max-width:680px;width:100%;justify-self:center;order:-1;border-radius:50% 50% 0 0;max-height:330px;margin-top:10px}.en-invite[data-en-theme=botanica] .en-photo img{min-height:220px;max-height:330px}.en-invite[data-en-theme=botanica] .en-copy{padding:22px 10px}.en-invite[data-en-theme=botanica] .en-copy .btn{border-radius:30px}
/* Luxury: editorial nocturna, geometría art déco y borde doble. */
.en-invite[data-en-theme=luxury] .en-composition{border:4px double var(--en-accent);margin:10px;padding:40px 28px;box-shadow:inset 0 0 70px #0003;background:radial-gradient(ellipse at center,#ffffff09,transparent 75%)}
.en-invite[data-en-theme=luxury] .en-composition.has-photo{grid-template-columns:.85fr 1fr}.en-invite[data-en-theme=luxury] .en-photo{order:-1;border:1px solid var(--en-accent);padding:6px}.en-invite[data-en-theme=luxury] .en-photo img{filter:saturate(.8)}.en-invite[data-en-theme=luxury] .en-copy h1{letter-spacing:.035em;text-transform:uppercase;font-size:clamp(34px,5.5vw,65px)}.en-invite[data-en-theme=luxury] .en-seal{border-radius:0;transform:rotate(45deg);width:38px;height:38px}.en-invite[data-en-theme=luxury] .en-seal span{transform:rotate(-45deg)}.en-invite[data-en-theme=luxury] .en-deco{opacity:.8;width:145px;height:145px}
/* Minimalista: portada de revista, tipografía grande y línea editorial. */
.en-invite[data-en-theme=minimalista] .en-composition{border-top:1px solid var(--en-accent);border-bottom:1px solid var(--en-accent);padding:28px 0;gap:28px}.en-invite[data-en-theme=minimalista] .en-composition.has-photo{grid-template-columns:1fr 1fr}.en-invite[data-en-theme=minimalista] .en-copy{align-items:flex-start;text-align:left;padding:20px 24px}.en-invite[data-en-theme=minimalista] .en-copy h1{font-weight:400;font-size:clamp(44px,7vw,92px);letter-spacing:-.08em}.en-invite[data-en-theme=minimalista] .en-photo{order:-1}.en-invite[data-en-theme=minimalista] .en-photo img{filter:grayscale(100%)}.en-invite[data-en-theme=minimalista] .en-seal,.en-invite[data-en-theme=minimalista] .en-deco{display:none}.en-invite[data-en-theme=minimalista] .en-copy .count{justify-content:flex-start}
/* Bohemia: sol, arcos de terracota y textura cálida. */
.en-invite[data-en-theme=bohemia] .en-composition{background:radial-gradient(ellipse at 20% 0%,#c98e583b,transparent 56%),radial-gradient(ellipse at 100% 100%,#a55e421a,transparent 60%);border-radius:48% 48% 0 0;border:1px solid var(--en-line);padding:46px 22px 30px;margin:0 6px}.en-invite[data-en-theme=bohemia] .en-photo{max-width:430px;width:72%;justify-self:center;border-radius:50% 50% 0 0;order:-1;max-height:300px;border:1px solid var(--en-accent);padding:5px;margin-top:10px}.en-invite[data-en-theme=bohemia] .en-photo img{border-radius:inherit;min-height:190px;max-height:300px}.en-invite[data-en-theme=bohemia] .en-deco{opacity:.48}.en-invite[data-en-theme=bohemia] .en-copy .btn{border-radius:30px}
/* Vintage: papel antiguo, marco ornamental y retrato tipo álbum. */
.en-invite[data-en-theme=vintage] .en-composition{border:5px double var(--en-accent);margin:10px;padding:34px 30px;background:repeating-linear-gradient(90deg,#a17c4f05 0 1px,transparent 1px 4px),radial-gradient(ellipse at center,transparent 30%,#a17c4f13)}.en-invite[data-en-theme=vintage] .en-composition.has-photo{grid-template-columns:1fr .85fr}.en-invite[data-en-theme=vintage] .en-photo{order:2;margin:12px;align-self:center;border:1px solid var(--en-accent);padding:10px;box-shadow:4px 6px 0 #85654e22;transform:rotate(2deg);max-height:450px}.en-invite[data-en-theme=vintage] .en-photo img{filter:sepia(.18);min-height:240px}.en-invite[data-en-theme=vintage] .en-copy h1{font-style:italic}.en-invite[data-en-theme=vintage] .en-deco{width:150px;height:180px;opacity:.75}
.en-preview .en-invite .en-composition,.en-demo.en-invite .en-composition{grid-template-columns:1fr!important;min-height:0;padding:22px 15px!important;gap:4px}.en-demo .en-copy{padding:18px 8px!important;gap:8px}.en-demo .en-copy h1{font-size:clamp(32px,5vw,52px)!important}.en-demo .en-copy p{font-size:13px}.en-demo .en-photo{order:-1!important;max-height:230px;width:100%;margin:0;transform:none!important}.en-demo .en-photo img{max-height:220px;min-height:130px}.en-demo .en-deco{width:100px;height:130px}.en-demo .en-copy .btn{font-size:11px;padding:10px 15px}.en-demo .en-seal{width:34px;height:34px;font-size:15px}.en-demo .en-copy .date{font-size:10px}.en-demo .en-copy .count{display:none}.en-demo .en-kicker{font-size:9px}.en-demo .en-sub{font-size:14px}
.en-choice .en-swatch{height:115px;position:relative;overflow:hidden;border-radius:2px;gap:5px;isolation:isolate;padding:8px}.en-choice .en-swatch .en-deco{position:absolute;width:50px;height:65px;pointer-events:none;opacity:.5;z-index:-1}.en-choice .en-swatch .a{top:-5px;left:-8px}.en-choice .en-swatch .b{right:-8px;bottom:-5px;transform:rotate(180deg)}.en-choice[data-en-theme-choice=romantica] .en-swatch{border-radius:45px 45px 2px 2px}.en-choice[data-en-theme-choice=luxury] .en-swatch,.en-choice[data-en-theme-choice=vintage] .en-swatch{border:3px double currentColor}.en-choice[data-en-theme-choice=bohemia] .en-swatch{border-radius:50% 50% 0 0}.en-choice[data-en-theme-choice=minimalista] .en-swatch{border-width:1px 0}.en-swatch .en-mini-names{font:italic 23px Georgia;line-height:1.05}.en-swatch small{font-size:8px;letter-spacing:1px}.en-choices{grid-template-columns:repeat(3,minmax(0,1fr))}
@media(max-width:750px){.en-invite .en-hero .en-composition{grid-template-columns:1fr!important;padding:24px 18px;min-height:0;gap:8px}.en-invite .en-copy{padding:22px 5px}.en-invite .en-copy h1{font-size:clamp(40px,11vw,72px)}.en-invite .en-photo{order:-1!important;max-height:360px;max-width:100%;width:100%;transform:none!important;margin:0}.en-invite .en-photo img{min-height:220px;max-height:350px}.en-invite .en-deco{width:130px;height:180px}.en-invite[data-en-theme=bohemia] .en-composition{border-radius:140px 140px 0 0}.en-invite[data-en-theme=bohemia] .en-photo{width:80%}.en-invite[data-en-theme=minimalista] .en-copy{padding:18px 5px}.en-invite .card{padding:18px}.en-choice .en-swatch{height:90px}.en-choice .en-swatch .en-mini-names{font-size:19px}}
`;
  document.head.append(style);
  function contrast(h){const a=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2]>.179?'#211d20':'#ffffff';}
  function decorate(root,p){root.classList.add('en-invite');root.dataset.enTheme=p.theme;for(const [k,v] of Object.entries({bg:p.bg,accent:p.accent,text:p.text,font:fonts[p.font],'button-text':contrast(p.accent)}))root.style.setProperty('--en-'+k,v);}
  function ornament(theme,side){
    const leaf=`<path d="M18 190 Q65 96 120 20 M43 148 Q24 91 51 66 M63 115 Q112 116 137 75 M82 84 Q55 55 75 28" fill="none" stroke="currentColor" stroke-width="1.5"/><g fill="currentColor" opacity=".48"><path d="M45 145 Q5 128 21 93 Q48 111 45 145Z"/><path d="M53 130 Q105 133 112 102 Q72 99 53 130Z"/><path d="M70 103 Q31 85 42 53 Q70 70 70 103Z"/><path d="M85 81 Q125 84 139 50 Q101 52 85 81Z"/><path d="M103 51 Q83 20 108 5 Q125 24 103 51Z"/><path d="M30 169 Q74 165 84 140 Q49 137 30 169Z"/></g>`;
    const bloom=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="currentColor"><g opacity=".22">${[0,60,120,180,240,300].map(a=>`<ellipse cy="-15" rx="11" ry="19" transform="rotate(${a})"/>`).join('')}</g><circle r="7" opacity=".6"/><circle r="2" fill="#fff" opacity=".8"/></g>`;
    const art=`<g fill="none" stroke="currentColor" stroke-width="1.2"><path d="M12 150V12H150 M20 125V20H125 M30 100V30H100 M44 75V44H75"/><path d="M12 12L84 84 M20 12L100 92 M12 20L92 100"/><path d="M70 70l14-14 14 14-14 14z"/></g>`;
    const sun=`<g fill="none" stroke="currentColor" stroke-width="1.2"><path d="M18 138 Q80 16 142 138 M26 138 Q80 32 134 138 M35 138 Q80 48 125 138"/><path d="M18 138H142"/>${Array.from({length:11},(_,i)=>`<path transform="rotate(${i*18-90} 80 84)" d="M80 24V12"/>`).join('')}</g>`;
    const flourish=`<g fill="none" stroke="currentColor" stroke-width="1.4"><path d="M10 165V10H145 M18 150V18H130 M24 100 Q55 54 103 24 M24 115 Q70 62 118 24"/><path d="M30 50Q65 30 50 18Q35 13 32 29Q32 43 49 39Q65 36 82 23 M50 30Q32 65 18 50Q13 35 29 32Q43 32 39 49Q36 65 23 82"/></g>${bloom(48,48,.62)}`;
    const design=theme==='romantica'?leaf+bloom(54,85,1.05)+bloom(93,48,.85)+bloom(22,139,.6):theme==='botanica'?leaf+`<g transform="translate(20 35) scale(.75)">${leaf}</g>`:theme==='luxury'?art:theme==='bohemia'?sun+`<g transform="translate(-10 80) scale(.65)">${leaf}</g>`:theme==='vintage'?flourish:'';
    return `<svg class="en-deco ${side}" viewBox="0 0 160 200" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${design}</svg>`;
  }
  function addHero(hero,p){
    const inner=hero.firstElementChild;if(!inner)return;
    const head=inner.querySelector('.eyebrow');if(head)head.textContent=p.headline;
    hero.classList.add('en-hero');
    const composition=document.createElement('div');composition.className='en-composition'+(p.cover?' has-photo':'');
    composition.innerHTML=ornament(p.theme,'a')+ornament(p.theme,'b');
    if(p.cover){const fig=document.createElement('figure');fig.className='en-photo';const img=document.createElement('img');img.alt='Foto de la pareja';img.src=p.cover;fig.append(img);composition.append(fig);}
    const copy=document.createElement('div');copy.className='en-copy';
    const seal=document.createElement('div');seal.className='en-seal';seal.setAttribute('aria-hidden','true');const s=document.createElement('span');s.textContent=themes[p.theme][5];seal.append(s);copy.append(seal);
    const kicker=document.createElement('div');kicker.className='en-kicker';kicker.textContent=({romantica:'Una historia de amor',botanica:'Juntos florecemos',luxury:'Una noche inolvidable',minimalista:'La celebración',bohemia:'El comienzo de algo hermoso',vintage:'Con todo nuestro amor'})[p.theme];copy.append(kicker);
    while(inner.firstChild){const node=inner.firstChild;copy.append(node);if(node.nodeType===1&&node.classList.contains('date')){const rule=document.createElement('div');rule.className='en-rule';copy.append(rule);}}
    composition.append(copy);hero.replaceChildren(composition);
  }
  
  function extras(p){
    const gallery=p.gallery.filter(Boolean);
    return `${gallery.length?`<section class="section"><div class="section-title"><div class="eyebrow">Nuestros momentos</div><h2>Nuestra historia en imágenes</h2></div><div class="en-gallery">${gallery.map((v,i)=>`<img src="${v}" loading="lazy" alt="Foto de la pareja ${i+1}">`).join('')}</div></section>`:''}${p.dress||p.schedule||p.deadline?`<section class="section"><div class="section-title"><h2>Para tener en cuenta</h2></div><div class="grid">${p.dress?`<article class="card"><h3>Dress code</h3><p class="en-extra">${esc(p.dress)}</p></article>`:''}${p.schedule?`<article class="card"><h3>Cronograma</h3><p class="en-extra">${esc(p.schedule)}</p></article>`:''}${p.deadline?`<article class="card"><h3>Confirmá antes del</h3><p>${esc(dateText(p.deadline))}</p></article>`:''}</div></section>`:''}`;
  }
  async function compress(file){
    if(!file || !/^image\/(jpeg|png|webp|avif|gif)$/.test(file.type) || file.size>20*1024*1024)throw Error('Elegí una foto JPG, PNG o WebP de hasta 20 MB.');
    const url=URL.createObjectURL(file);
    try{
      const img=new Image();
      img.src=url;
      await img.decode();
      const canvas=document.createElement('canvas');
      for(const size of [1400,1050,800,600]){
        const scale=Math.min(1,size/Math.max(img.naturalWidth,img.naturalHeight));
        canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));
        canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
        const ctx=canvas.getContext('2d');
        ctx.fillStyle='#fff';
        ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.drawImage(img,0,0,canvas.width,canvas.height);
        for(const quality of [.82,.68,.5,.35]){
          const result=canvas.toDataURL('image/jpeg',quality);
          if(photo(result))return result;
        }
      }
      throw Error('No se pudo reducir la foto. Probá con otra.');
    }finally{
      URL.revokeObjectURL(url);
    }
  }
  function editor(el,x){
    let p=clean(x.invite_design);
    let busy=0;
    let saving=false;
    const input=(k,label,type='text',n=200)=>`<div><label for="en-${k}">${label}</label><input id="en-${k}" data-en-field="${k}" type="${type}" maxlength="${n}" value="${esc(p[k])}"></div>`;
    const upload=(k,label)=>`<div class="en-upload"><label for="en-img-${k}">${label}</label><img data-en-thumb="${k}" alt="Vista previa" hidden><input id="en-img-${k}" data-en-photo="${k}" type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif"><button type="button" data-en-remove="${k}" class="ghost">Quitar foto</button></div>`;
    el.innerHTML=`
    <div class="heading">
      <div>
        <div class="eyebrow">Tu estilo, tu historia</div>
        <h3>Diseñá tu invitación digital</h3>
        <p class="muted">Seis colecciones editoriales. Elegí una, agregá tus fotos y hacela tuya.</p>
      </div>
    </div>
    <div class="en-editor">
      <div class="card">
        <label>1. Elegí una plantilla</label>
        <div class="en-choices">
          ${Object.entries(themes).map(([k,t])=>`
            <button type="button" class="en-choice" data-en-theme-choice="${k}" aria-pressed="${k===p.theme}">
              <span class="en-swatch" style="background:${t[1]};color:${t[2]}">
                ${ornament(k,'a')}${ornament(k,'b')}
                <small>NOS CASAMOS</small>
                <span class="en-mini-names">A &amp; B</span>
                <small>${t[5]} · 2028</small>
              </span>
              ${t[0]}
            </button>`).join('')}
        </div>
        <label>2. Personalizá la estética</label>
        <div class="fields">
          ${input('bg','Fondo','color')}
          ${input('accent','Títulos y detalles','color')}
          ${input('text','Texto','color')}
          <div>
            <label for="en-font">Tipografía</label>
            <select id="en-font" data-en-field="font">
              ${Object.entries({
                serif:'Elegante · Georgia',
                classic:'Clásica · Palatino',
                sans:'Moderna · Arial',
                mono:'Vintage · Courier'
              }).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}
            </select>
          </div>
          ${input('headline','Encabezado','text',100)}
        </div>
        <hr>
        <label>3. Fotos de la pareja</label>
        <p class="muted">Una portada y hasta tres fotos. Serán visibles para quienes tengan el enlace.</p>
        <div class="en-uploads">
          ${upload('cover','Portada')}
          ${upload('0','Galería 1')}
          ${upload('1','Galería 2')}
          ${upload('2','Galería 3')}
        </div>
        <hr>
        <label>4. Detalles de la celebración</label>
        <div class="fields">
          ${input('dress','Dress code')}
          ${input('deadline','Fecha sugerida de confirmación','date')}
          <div class="full">
            <label for="en-schedule">Cronograma (una actividad por línea)</label>
            <textarea id="en-schedule" data-en-field="schedule" maxlength="1000">${esc(p.schedule)}</textarea>
          </div>
        </div>
        <div class="actions">
          <button class="btn" type="button" id="en-save">Guardar y publicar diseño</button>
          <button type="button" class="btn secondary" id="en-reset">Restaurar estilo</button>
          <a class="btn secondary" href="${esc(getPublicUrl(x.slug))}" target="_blank" rel="noopener">Ver web pública</a>
        </div>
        <p id="en-status" role="status" class="muted">Los cambios se publican al guardar.</p>
      </div>
      <div class="en-preview">
        <div class="en-preview-label">VISTA PREVIA DE TU INVITACIÓN</div>
        <div class="en-demo" id="en-preview"></div>
      </div>
    </div>`;

    const q=s=>el.querySelector(s);
    const status=q('#en-status');
    const save=q('#en-save');
    const getPhoto=k=>k==='cover'?p.cover:p.gallery[Number(k)];
    const setPhoto=(k,v)=>{
      if(k==='cover')p.cover=v;
      else p.gallery[Number(k)]=v;
    };
    function lock(){
      save.disabled=busy>0||saving;
      q('#en-reset').disabled=busy>0||saving;
      el.querySelectorAll('[data-en-photo],[data-en-remove],[data-en-field],[data-en-theme-choice]').forEach(n=>n.disabled=busy>0||saving);
    }
    function sync(){
      el.querySelectorAll('[data-en-field]').forEach(n=>n.value=p[n.dataset.enField]);
      el.querySelectorAll('[data-en-theme-choice]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.enThemeChoice===p.theme)));
      el.querySelectorAll('[data-en-thumb]').forEach(n=>{
        const v=getPhoto(n.dataset.enThumb);
        n.hidden=!v;
        if(v)n.src=v;
        else n.removeAttribute('src');
      });
    }
    function draw(){
      const root=q('#en-preview');
      decorate(root,p);
      root.innerHTML=`
        <div class="hero">
          <div>
            <div class="eyebrow"></div>
            <h1>${esc(x.names)}</h1>
            <div class="date">${esc(dateText(x.date))}</div>
            <p>${esc(x.story||'')}</p>
            <span class="btn">Confirmar asistencia</span>
          </div>
        </div>
        <section class="section">
          <div class="section-title">
            <h2>La celebración</h2>
          </div>
          <div class="grid">
            <div class="card">
              <h3>Cuándo y dónde</h3>
              <p>${esc(dateText(x.date))} ${esc(String(x.time||'').slice(0,5))} h<br>${esc(x.venue||'Lugar a confirmar')}<br>${esc(x.address||'')}</p>
            </div>
            <div class="card">
              <h3>El menú</h3>
              <p>${esc(x.menu||'A confirmar')}</p>
            </div>
            <div class="card">
              <h3>Mesa de regalos</h3>
              <p>${esc(x.gift||'')}</p>
            </div>
          </div>
        </section>
        ${extras(p)}
        <section class="section">
          <div class="section-title">
            <h2>¿Nos acompañás?</h2>
            <p class="muted">El formulario real se mantiene en la web pública.</p>
          </div>
        </section>`;
      addHero(root.querySelector('.hero'),p);
    }
    function changed(){
      status.textContent='Tenés cambios sin publicar.';
      draw();
    }
    el.querySelectorAll('[data-en-theme-choice]').forEach(b=>b.onclick=()=>{
      const t=themes[b.dataset.enThemeChoice];
      p={
        ...p,
        theme:b.dataset.enThemeChoice,
        bg:t[1],
        accent:t[2],
        text:t[3],
        font:t[4]
      };
      sync();
      changed();
    });
    el.querySelectorAll('[data-en-field]').forEach(n=>n.oninput=()=>{
      p=clean({...p,[n.dataset.enField]:n.value});
      changed();
    });
    el.querySelectorAll('[data-en-photo]').forEach(n=>n.onchange=async()=>{
      if(!n.files[0])return;
      busy++;
      lock();
      status.textContent='Preparando foto…';
      try{
        setPhoto(n.dataset.enPhoto,await compress(n.files[0]));
        sync();
        changed();
      }catch(e){
        status.textContent=e.message;
      }finally{
        n.value='';
        busy--;
        lock();
      }
    });
    el.querySelectorAll('[data-en-remove]').forEach(n=>n.onclick=()=>{
      setPhoto(n.dataset.enRemove,'');
      sync();
      changed();
    });
    q('#en-reset').onclick=()=>{
      p=clean({
        cover:p.cover,
        gallery:p.gallery,
        dress:p.dress,
        schedule:p.schedule,
        deadline:p.deadline,
        headline:p.headline
      });
      sync();
      changed();
    };

    save.onclick=async()=>{
      if(saving||busy)return;
      const snapshot=clean(p);
      const user=state.user;
      if(!user)return toast('Volvé a iniciar sesión.');
      saving=true;
      lock();
      status.textContent='Guardando…';
      try{
        const {data,error}=await withTimeout(
          sb.from('weddings')
          .update({invite_design:snapshot})
          .eq('id',x.id)
          .eq('owner_id',user.id)
          .select('invite_design')
          .single()
        );
        if(error)throw error;
        x.invite_design=data.invite_design;
        status.textContent='¡Diseño publicado! Ya se ve en el enlace público.';
        toast('Diseño guardado');
      }catch(e){
        status.textContent='No se pudo guardar: '+(e.message||String(e));
      }finally{
        saving=false;
        lock();
      }
    };
    sync();
    draw();
  }

  const oldCouple=renderCouple;
  const oldGuest=renderGuest;

  renderCouple=function(){
    oldCouple();
    const tabs=document.querySelector('#app .tabs');
    const el=document.querySelector('#content');
    if(!tabs||!el||!state.activeWedding)return;
    const b=document.createElement('button');
    b.type='button';
    b.textContent='Diseño de invitación';
    b.className=state.tab==='design'?'active':'';
    b.onclick=()=>{
      state.tab='design';
      renderCouple();
    };
    tabs.append(b);
    if(state.tab==='design')editor(el,state.activeWedding);
  };

  renderGuest=function(){
    oldGuest();
    const x=state.activeWedding;
    if(!x||!x.invite_design||!x.invite_design.theme)return;
    const p=clean(x.invite_design);
    const root=document.querySelector('#app');
    const hero=root.querySelector('.hero');
    if(!hero)return;
    root.classList.add('en-public');
    decorate(root,p);
    addHero(hero,p);
    const rsvp=root.querySelector('#rsvp');
    if(rsvp)rsvp.insertAdjacentHTML('beforebegin',extras(p));
  };
})();
