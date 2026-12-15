
/* Entre Nos — organización privada */
(() => {
  'use strict';
  if(typeof renderCouple!=='function') return;
  const css=document.createElement('style');
  css.textContent=`
.org-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}
.org-tabs button{border:1px solid var(--line);background:var(--white);padding:10px 14px;border-radius:8px;color:var(--ink)}
.org-tabs button.active{background:var(--pink)}
.org-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,155px),1fr));gap:10px;margin:16px 0}
.org-stat{padding:15px;border:1px solid var(--line);border-radius:12px;background:var(--white)}
.org-stat strong{display:block;color:var(--rose);font:26px Georgia;overflow-wrap:anywhere}
.org-list{display:grid;gap:10px;margin:16px 0}
.org-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;border-bottom:1px solid var(--line);padding:10px 0;overflow-wrap:anywhere}
.org-row input[type=checkbox]{width:auto;accent-color:var(--rose)}
.org-row label{display:flex;align-items:center;gap:8px;margin:0}
.org-row select{width:auto;max-width:100%}
.org-meter{height:9px;background:var(--pink);border-radius:20px;overflow:hidden;margin:12px 0}
.org-meter i{display:block;height:100%;background:var(--rose)}
.org-table{text-align:center}
.org-circle{width:90px;height:90px;border-radius:50%;border:2px solid var(--rose);background:var(--pink);display:grid;place-content:center;margin:0 auto 12px;color:var(--rose)}
.org-status{min-height:24px;color:var(--green)}
.org-form{margin:14px 0}
.org-done{text-decoration:line-through;color:var(--muted)}
`;
  document.head.append(css);
  const money=n=>new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',maximumFractionDigits:2}).format(n);
  const id=()=>crypto.randomUUID();
  const blank=()=>({limit:0,expenses:[],tasks:[],tables:[],assign:{}});
  const arr=v=>Array.isArray(v)?v:[];
  const val=v=>Math.round(Number(v)*100)/100;
  const total=(a,k)=>a.reduce((s,i)=>s+Number(i[k]||0),0);
  const fieldOrg=(l,n,t='text',v='',more='')=>`<div><label for="org-${n}">${l}</label><input id="org-${n}" name="${n}" type="${t}" value="${esc(v)}" ${more}></div>`;
  const button=(l,a,k='')=>`<button type="button" class="ghost" data-org-act="${a}" data-org-id="${esc(k)}">${l}</button>`;
  const card=(n,l)=>`<div class="org-stat"><strong>${esc(n)}</strong><span class="muted">${l}</span></div>`;
  
  async function organizer(el,x){
    let p=blank(), tab='budget', busy=false, edit='';
    el.innerHTML='<div class="card">Cargando organización...</div>';
    try{
      const {data,error}=await withTimeout(sb.from('wedding_plans').select('plan').eq('wedding_id',x.id).maybeSingle());
      if(error)throw error;
      if(data?.plan) p={...blank(),...data.plan};
      p.expenses=arr(p.expenses);
      p.tasks=arr(p.tasks);
      p.tables=arr(p.tables);
      p.assign=p.assign&&typeof p.assign==='object'?p.assign:{};
    }catch(e){
      el.textContent='No se pudo cargar organización: '+(e.message||e);
      return;
    }
    if(!el.isConnected)return;
    const guests=()=>state.guests.filter(g=>g.attendance!=='No');
    const members=t=>guests().filter(g=>p.assign[String(g.id)]===t);
    const q=s=>el.querySelector(s);

    async function change(fn){
      if(busy)return;
      const next=JSON.parse(JSON.stringify(p));
      try{
        fn(next);
      }catch(e){
        toast(e.message);
        return;
      }
      busy=true;
      el.querySelectorAll('button,input,select').forEach(n=>n.disabled=true);
      q('.org-status').textContent='Guardando...';
      try{
        const {error}=await withTimeout(sb.from('wedding_plans').upsert({
          wedding_id:x.id,
          plan:next
        },{onConflict:'wedding_id'}));
        if(error)throw error;
        p=next;
        edit='';
        draw('Cambios guardados.');
      }catch(e){
        draw('No se pudo guardar: '+(e.message||e));
      }finally{
        busy=false;
      }
    }

    function budget(){
      const e=p.expenses.find(i=>i.id===edit)||{};
      const cost=total(p.expenses,'cost'),paid=total(p.expenses,'paid');
      return `
      <div class="org-stats">
        ${card(money(p.limit),'Presupuesto')}
        ${card(money(cost),'Comprometido')}
        ${card(money(paid),'Pagado')}
        ${card(money(cost-paid),'Pendiente de pago')}
        ${card(money(p.limit-cost),'Disponible')}
      </div>
      <div class="card">
        <h3>Presupuesto de la boda</h3>
        <form id="org-limit" class="org-form">
          <div class="fields">
            ${fieldOrg('Presupuesto total (ARS)','limit','number',p.limit,'min="0" step="0.01" required')}
          </div>
          <div class="actions">
            <button class="btn secondary">Guardar presupuesto</button>
          </div>
        </form>
      </div>
      <div class="card section">
        <h3>${edit?'Editar gasto':'Registrar gasto'}</h3>
        <form id="org-expense">
          <div class="fields">
            ${fieldOrg('Concepto / proveedor','name','text',e.name||'','required maxlength="100"')}
            ${fieldOrg('Costo total (ARS)','cost','number',e.cost??'','required min="0" step="0.01"')}
            ${fieldOrg('Monto abonado (ARS)','paid','number',e.paid??0,'required min="0" step="0.01"')}
          </div>
          <div class="actions">
            <button class="btn">${edit?'Guardar cambios':'Agregar gasto'}</button>
            ${edit?button('Cancelar','cancel'):''}
          </div>
        </form>
        <div class="org-list">
          ${p.expenses.map(i=>`
            <div class="org-row">
              <div>
                <strong>${esc(i.name)}</strong><br>
                <small>Total: ${money(i.cost)} · Abonado: ${money(i.paid)}</small>
              </div>
              <div>
                ${button('Editar','edit',i.id)}
                ${button('Eliminar','delExpense',i.id)}
              </div>
            </div>`).join('')||'<p class="muted">Todavía no hay gastos.</p>'}
        </div>
      </div>`;
    }

    function tasks(){
      const done=p.tasks.filter(t=>t.done).length;
      const percent=p.tasks.length?Math.round(done/p.tasks.length*100):0;
      const t=p.tasks.find(i=>i.id===edit)||{};
      return `
      <div class="card">
        <h3>Tu checklist</h3>
        <p>${done} de ${p.tasks.length} tareas completadas · ${percent}%</p>
        <div class="org-meter">
          <i style="width:${percent}%"></i>
        </div>
        <form id="org-task">
          <div class="fields">
            ${fieldOrg('Tarea','name','text',t.name||'','required maxlength="150"')}
            ${fieldOrg('Fecha límite','due','date',t.due||'')}
          </div>
          <div class="actions">
            <button class="btn">${edit?'Guardar tarea':'Agregar tarea'}</button>
            ${edit?button('Cancelar','cancel'):''}
            ${!p.tasks.length?button('Cargar tareas sugeridas','seed'):''}
          </div>
        </form>
        <div class="org-list">
          ${p.tasks.map(i=>`
            <div class="org-row">
              <label>
                <input type="checkbox" data-org-task="${esc(i.id)}" ${i.done?'checked':''}>
                <span class="${i.done?'org-done':''}">
                  ${esc(i.name)}<br>
                  <small class="muted">${i.due?esc(dateText(i.due)):''}</small>
                </span>
              </label>
              <div>
                ${button('Editar','edit',i.id)}
                ${button('Eliminar','delTask',i.id)}
              </div>
            </div>`).join('')||'<p class="muted">Agregá tus primeras tareas.</p>'}
        </div>
      </div>`;
    }

    function tables(){
      const t=p.tables.find(i=>i.id===edit)||{};
      const active=guests();
      const assigned=active.filter(g=>p.tables.some(t=>t.id===p.assign[String(g.id)])).length;
      return `
      <div class="org-stats">
        ${card(active.length,'Invitados posibles')}
        ${card(assigned,'Con mesa')}
        ${card(active.length-assigned,'Sin mesa')}
        ${card(total(p.tables,'capacity'),'Lugares totales')}
      </div>
      <div class="card">
        <h3>${edit?'Editar mesa':'Crear mesa'}</h3>
        <form id="org-table">
          <div class="fields">
            ${fieldOrg('Nombre o número','name','text',t.name||'','required maxlength="60"')}
            ${fieldOrg('Capacidad','capacity','number',t.capacity||8,'required min="1" max="100" step="1"')}
          </div>
          <div class="actions">
            <button class="btn">${edit?'Guardar mesa':'Agregar mesa'}</button>
            ${edit?button('Cancelar','cancel'):''}
          </div>
        </form>
      </div>
      <div class="grid section">
        ${p.tables.map(i=>`
          <div class="card org-table">
            <div class="org-circle">
              <strong>${members(i.id).length}/${i.capacity}</strong>
              <small>lugares</small>
            </div>
            <h3>${esc(i.name)}</h3>
            <p>${members(i.id).map(g=>esc(g.name)).join('<br>')||'Sin invitados'}</p>
            ${button('Editar','edit',i.id)}
            ${button('Eliminar','delTable',i.id)}
          </div>`).join('')}
      </div>
      <div class="card">
        <h3>Asignar invitados</h3>
        <p class="muted">Confirmados y pendientes. Los que no asisten quedan fuera del plano.</p>
        ${active.map(g=>`
          <div class="org-row">
            <span>${esc(g.name)} <small class="muted">${esc(g.attendance)}</small></span>
            <select aria-label="Mesa de ${esc(g.name)}" data-org-guest="${esc(g.id)}">
              <option value="">Sin mesa</option>
              ${p.tables.map(i=>`
                <option value="${esc(i.id)}" ${p.assign[String(g.id)]===i.id?'selected':''}>
                  ${esc(i.name)} (${members(i.id).length}/${i.capacity})
                </option>`).join('')}
            </select>
          </div>`).join('')||'<p class="muted">Cargá invitados en la pestaña Invitados.</p>'}
      </div>`;
    }
    function draw(msg='Los cambios se guardan en tu cuenta.'){
      if(!el.isConnected)return;
      el.innerHTML=`
        <div class="eyebrow">Tu gran día, paso a paso</div>
        <h2>Organización de boda</h2>
        <div class="org-tabs">
          ${[['budget','Presupuesto'],['tasks','Checklist'],['tables','Mesas']].map(([k,l])=>`
            <button type="button" data-org-tab="${k}" class="${k===tab?'active':''}">${l}</button>`).join('')}
        </div>
        <p class="org-status" role="status">${esc(msg)}</p>
        ${tab==='budget'?budget():tab==='tasks'?tasks():tables()}`;
    }

    el.addEventListener('click',e=>{
      if(busy)return;
      const t=e.target.closest('[data-org-tab]');
      if(t){
        tab=t.dataset.orgTab;
        edit='';
        draw();
        return;
      }
      const b=e.target.closest('[data-org-act]');
      if(!b)return;
      const k=b.dataset.orgId,a=b.dataset.orgAct;
      if(a==='edit'||a==='cancel'){
        edit=a==='edit'?k:'';
        draw();
        return;
      }
      if(a==='seed')return change(n=>{
        if(!n.tasks.length)n.tasks=[
          'Definir presupuesto',
          'Reservar salón',
          'Armar lista de invitados',
          'Enviar invitaciones',
          'Elegir menú',
          'Contratar fotografía',
          'Confirmar asistencia',
          'Organizar mesas'
        ].map(name=>({id:id(),name,due:'',done:false}));
      });
      if(!confirm('¿Eliminar este elemento?'))return;
      change(n=>{
        if(a==='delExpense')n.expenses=n.expenses.filter(i=>i.id!==k);
        if(a==='delTask')n.tasks=n.tasks.filter(i=>i.id!==k);
        if(a==='delTable'){
          n.tables=n.tables.filter(i=>i.id!==k);
          for(const g of Object.keys(n.assign)){
            if(n.assign[g]===k)delete n.assign[g];
          }
        }
      });
    });

    el.addEventListener('submit',e=>{
      if(!e.target.id.startsWith('org-'))return;
      e.preventDefault();
      if(busy)return;
      const f=Object.fromEntries(new FormData(e.target)),type=e.target.id;
      if(type==='org-limit')return change(n=>{
        const v=val(f.limit);
        if(!Number.isFinite(v)||v<0)throw Error('Ingresá un monto válido.');
        n.limit=v;
      });
      if(!f.name?.trim())return toast('Ingresá un nombre.');
      change(n=>{
        const name=f.name.trim(),k=edit||id();
        const put=(list,row)=>edit?list.map(i=>i.id===edit?row:i):[...list,row];
        if(type==='org-expense'){
          const cost=val(f.cost),paid=val(f.paid);
          if(!Number.isFinite(cost)||!Number.isFinite(paid)||cost<0||paid<0||paid>cost){
            throw Error('El monto abonado debe estar entre cero y el costo total.');
          }
          n.expenses=put(n.expenses,{id:k,name,cost,paid});
        }
        if(type==='org-task'){
          n.tasks=put(n.tasks,{
            id:k,
            name,
            due:f.due,
            done:n.tasks.find(i=>i.id===k)?.done||false
          });
        }
        if(type==='org-table'){
          const capacity=Number(f.capacity);
          if(!Number.isInteger(capacity)||capacity<1||capacity>100||capacity<members(k).length){
            throw Error('Capacidad inválida o menor a los invitados ya asignados.');
          }
          n.tables=put(n.tables,{id:k,name,capacity});
        }
      });
    });
    
    el.addEventListener('change',e=>{
      if(busy)return;
      const n=e.target;
      if(n.matches('[data-org-task]'))return change(p=>{
        const t=p.tasks.find(i=>i.id===n.dataset.orgTask);
        if(t)t.done=n.checked;
      });
      if(n.matches('[data-org-guest]')){
        const k=n.dataset.orgGuest,t=n.value,m=p.tables.find(i=>i.id===t);
        if(t&&(!m||(p.assign[k]!==t&&members(t).length>=m.capacity))){
          toast('Esa mesa está completa.');
          draw();
          return;
        }
        change(p=>{
          if(t)p.assign[k]=t;
          else delete p.assign[k];
        });
      }
    });
    draw();
  }

  const previous=renderCouple;
  renderCouple=function(){
    previous();
    const tabs=document.querySelector('#app .tabs');
    const el=document.querySelector('#content');
    if(!tabs||!el||!state.user||!state.activeWedding)return;
    const b=document.createElement('button');
    b.type='button';
    b.textContent='Organización';
    b.className=state.tab==='organization'?'active':'';
    b.onclick=()=>{
      state.tab='organization';
      renderCouple();
    };
    tabs.append(b);
    if(state.tab==='organization')organizer(el,state.activeWedding);
  };
})();
