/* Entre Nos — acceso gratuito y estadísticas privadas */
(() => {
  'use strict';
  const plans=document.querySelector('#planes');
  if(plans){
    document.querySelectorAll('a[href="#planes"]').forEach(a=>a.textContent='Acceso gratuito');
    plans.innerHTML=`<div class="container">
      <div class="section-heading">
        <div class="eyebrow">100% gratuito · Proyecto personal</div>
        <h2>Tu boda soñada, <em>sin costo.</em></h2>
        <p>Creá una cuenta y disfrutá todas las herramientas, sin planes pagos ni tarjetas.</p>
      </div>
      <div class="plans">
        <article class="plan"><h3>Diseñá</h3><p>Una invitación tan única como tu historia.</p><ul><li>Seis estilos de invitación web</li><li>Fotos, colores y tipografías</li><li>Papelería personalizada</li></ul></article>
        <article class="plan featured"><h3>Organizá</h3><p>Todo lo importante, en un solo lugar.</p><ul><li>Invitados y confirmaciones</li><li>Presupuesto y gastos</li><li>Mesas y checklist</li></ul><a class="btn" href="./?panel=1">Creá tu boda gratis</a></article>
        <article class="plan"><h3>Disfrutá</h3><p>Seguí cada detalle de tu celebración.</p><ul><li>Estadísticas de asistencia</li><li>Preferencias de menú</li><li>Progreso de organización</li></ul></article>
      </div><p class="note">Entre Nos es un proyecto personal y educativo desarrollado por Catalina Flores. Acceso gratuito, sujeto a disponibilidad del servicio.</p>
    </div>`;
    return;
  }
  if(typeof renderCouple!=='function')return;
  const css=document.createElement('style');
  css.textContent=`
.en-dash .grid{margin:16px 0}.en-dash .card{min-width:0}
.en-dash .en-kpi strong{display:block;font:30px Georgia;color:var(--rose);overflow-wrap:anywhere}
.en-dash .en-chart{height:150px;width:150px;border-radius:50%;display:grid;place-items:center;margin:18px auto}
.en-dash .en-chart span{width:108px;height:108px;border-radius:50%;background:var(--white);display:grid;place-content:center;text-align:center;font:27px Georgia;color:var(--ink)}
.en-dash .en-chart small{font:11px system-ui;color:var(--muted)}
.en-dash .en-bar{height:10px;border-radius:12px;background:#eee5e1;overflow:hidden;margin:6px 0 12px}
.en-dash .en-bar i{height:100%;display:block;border-radius:12px}
.en-dash .en-legend{display:flex;justify-content:space-between;gap:10px;font-size:13px;overflow-wrap:anywhere}
.en-dash .en-legend b{flex:none}.en-dash .en-alert{color:#a33c4a}
.en-dash .en-dash-head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
`;
  document.head.append(css);
  const money=n=>new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',maximumFractionDigits:2}).format(n);
  const num=n=>Math.max(0,Number.isFinite(Number(n))?Number(n):0);
  const list=v=>Array.isArray(v)?v:[];
  const pct=(n,d)=>d?Math.round(n/d*100):0;
  const cap=n=>Math.max(0,Math.min(100,n));
  const kpi=(v,l)=>`<div class="card en-kpi"><strong>${esc(v)}</strong><span class="muted">${esc(l)}</span></div>`;
  const bar=(label,n,d,value,color='#a65d70')=>`<div class="en-legend"><span>${esc(label)}</span><b>${esc(value)}</b></div><div class="en-bar"><i style="width:${cap(d?n/d*100:0)}%;background:${color}"></i></div>`;
  function dashboard(el,x){
    const user=state.user;
    if(!user)return;
    el.innerHTML=`<div class="en-dash"><div class="en-dash-head"><div><div class="eyebrow">Entre Nos · Datos de tu boda</div><h2>Estadísticas</h2></div><button type="button" class="btn secondary" id="en-refresh">Actualizar</button></div><p class="muted" role="status" id="en-report">Cargando datos...</p><div id="en-metrics"></div></div>`;
    const status=el.querySelector('#en-report'),out=el.querySelector('#en-metrics'),refresh=el.querySelector('#en-refresh');
    const alive=()=>el.isConnected&&String(state.activeWedding?.id)===String(x.id)&&state.user?.id===user.id;
    async function load(){
      refresh.disabled=true;status.textContent='Actualizando datos...';out.innerHTML='';
      try{
        const results=await Promise.allSettled([
          withTimeout(sb.from('guests').select('id,attendance,meal').eq('wedding_id',x.id)),
          withTimeout(sb.from('wedding_plans').select('plan').eq('wedding_id',x.id).maybeSingle())
        ]);
        if(!alive())return;
        const read=r=>r.status==='fulfilled'&&!r.value.error;
        const gOK=read(results[0]),pOK=read(results[1]);
        const guests=gOK?list(results[0].value.data):[];
        const p=pOK?(results[1].value.data?.plan||{}):{};
        const errors=[];
        if(!gOK)errors.push('No se pudieron cargar los invitados.');
        if(!pOK)errors.push('No se pudo cargar la organización.');
        status.textContent=errors.length?errors.join(' '):'Datos actualizados · '+new Date().toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit'});
        status.classList.toggle('en-alert',errors.length>0);
        let html='';
        if(gOK){
          const total=guests.length,yes=guests.filter(g=>g.attendance==='Sí').length,no=guests.filter(g=>g.attendance==='No').length,pending=total-yes-no;
          const a=total?yes/total*100:0,b=total?(yes+pending)/total*100:0;
          const fill=total?`conic-gradient(#64816b 0% ${a}%,#d8b6be ${a}% ${b}%,#b2aaa5 ${b}% 100%)`:'#eee5e1';
          const meals=new Map();
          guests.filter(g=>g.attendance==='Sí').forEach(g=>{const m=g.meal||'A confirmar';meals.set(m,(meals.get(m)||0)+1);});
          html+=`<div class="grid">${kpi(total,'Invitados')}${kpi(yes,'Confirmados')}${kpi(pending,'Pendientes')}${kpi(no,'No asistirán')}</div><div class="grid"><div class="card"><h3>Asistencia</h3><div class="en-chart" style="background:${fill}"><span>${total?pct(yes,total)+'%':'—'}<small>confirmados</small></span></div>${bar('Confirmados',yes,total,yes,'#64816b')}${bar('Pendientes',pending,total,pending,'#d8b6be')}${bar('No asistirán',no,total,no,'#b2aaa5')}<small class="muted">Sobre todos los registros de invitados.</small></div><div class="card"><h3>Preferencias de menú</h3><p class="muted">Solo invitados confirmados.</p>${[...meals.entries()].sort((a,b)=>b[1]-a[1]).map(([m,n])=>bar(m,n,yes,n+' · '+pct(n,yes)+'%')).join('')||'<p class="muted">Todavía no hay confirmaciones.</p>'}</div></div>`;
        }
        if(pOK){
          const limit=num(p.limit),expenses=list(p.expenses),cost=expenses.reduce((s,e)=>s+num(e.cost),0),paid=expenses.reduce((s,e)=>s+num(e.paid),0);
          const tasks=list(p.tasks),done=tasks.filter(t=>t.done===true).length;
          const tables=list(p.tables),seats=tables.reduce((s,t)=>s+num(t.capacity),0);
          const active=guests.filter(g=>g.attendance!=='No');
          const assigned=active.filter(g=>tables.some(t=>t.id===p.assign?.[String(g.id)])).length;
          html+=`<div class="grid"><div class="card"><h3>Presupuesto</h3><p>Presupuesto: <strong>${money(limit)}</strong></p>${bar('Comprometido',cost,limit,money(cost))}${bar('Abonado',paid,cost,money(paid),'#64816b')}<p>Pendiente de pago: <strong>${money(cost-paid)}</strong></p><p class="${limit&&cost>limit?'en-alert':'muted'}">${limit?'Disponible: '+money(limit-cost):'Todavía no definiste presupuesto.'}</p></div><div class="card"><h3>Checklist</h3>${kpi(tasks.length?pct(done,tasks.length)+'%':'—','Tareas completadas')}${bar('Progreso',done,tasks.length,done+' / '+tasks.length,'#64816b')}<p class="muted">${tasks.length-done} tareas pendientes.</p></div><div class="card"><h3>Organización de mesas</h3><p>${tables.length} mesas · ${seats} lugares</p>${gOK?bar('Lugares asignados',assigned,seats,assigned+' / '+seats):'<p class="muted">Ocupación no disponible.</p>'}${gOK?`<p class="muted">${active.length-assigned} invitados posibles sin mesa.</p>`:''}</div></div>`;
        }
        out.innerHTML=html||'<p class="muted">No hay datos disponibles. Probá actualizar.</p>';
      }catch(e){if(alive())status.textContent='No se pudo actualizar: '+(e.message||String(e));}
      finally{if(alive())refresh.disabled=false;}
    }
    refresh.onclick=load;
    load();
  }
  const previous=renderCouple;
  renderCouple=function(){
    previous();
    const tabs=document.querySelector('#app .tabs'),el=document.querySelector('#content');
    if(!tabs||!el||!state.user||!state.activeWedding)return;
    const b=document.createElement('button');b.type='button';b.textContent='Estadísticas';
    b.className=state.tab==='stats'?'active':'';
    b.onclick=()=>{state.tab='stats';renderCouple();};tabs.append(b);
    if(state.tab==='stats')dashboard(el,state.activeWedding);
  };
})();
