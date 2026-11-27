(() => {
  'use strict';
  const stores = [
    { id:'centro', coords:[-8.7669359,-63.887536], name:'Centro', address:'Rua Rafael Vaz e Silva, 974', area:'Roque · Porto Velho', phone:'5569992214505', display:'(69) 99221-4505', query:'Amazônia Tintas Rua Rafael Vaz e Silva 974 Porto Velho RO' },
    { id:'sul', coords:[-8.7814474,-63.874195], name:'Zona Sul · Jatuarana', address:'Av. Jatuarana, 6387', area:'Floresta · Porto Velho', phone:'5569992364367', display:'(69) 99236-4367', query:'Amazônia Tintas Avenida Jatuarana 6387 Porto Velho RO' },
    { id:'leste', coords:[-8.7555682,-63.8427664], name:'Zona Leste · Amazonas', address:'Av. Amazonas, 7777', area:'Escola de Polícia · Porto Velho', phone:'5569984280005', display:'(69) 98428-0005', query:'Amazônia Tintas Avenida Amazonas 7777 Porto Velho RO' }
  ];
  const palettes = {
    natureza:[['Verde floresta','#64876a'],['Folha de oliveira','#8b9371'],['Sálvia suave','#adb9a4'],['Brisa do rio','#81a5a2'],['Azul profundo','#547789'],['Verde vitória','#2d6554'],['Névoa da manhã','#d0d8cb'],['Areia de rio','#d8c9ac'],['Pedra natural','#b4b2a3'],['Jardim secreto','#57694d']],
    aconchego:[['Terracota','#bd7e63'],['Rosa do entardecer','#c8a095'],['Linho natural','#dacdb7'],['Mel da Amazônia','#c8aa70'],['Cacau','#94715c'],['Argila suave','#d3ae98'],['Pétala seca','#c99d9c'],['Madeira quente','#a1876b'],['Algodão','#e6dfd1'],['Café com leite','#bca68e']],
    fortes:[['Vermelho intenso','#D52530'],['Amarelo vibrante','#FFD21C'],['Azul royal','#1853D7'],['Verde esmeralda','#00875F'],['Laranja vivo','#FF6B16'],['Rosa vibrante','#DB2585'],['Roxo intenso','#6C30B7'],['Turquesa vivo','#00AAB0'],['Azul petróleo','#075268'],['Vinho profundo','#822D4B']],
    energia:[['Amarelo solar','#e4bb45'],['Laranja tropical','#d68c4c'],['Azul encontro','#6385ae'],['Verde vivo','#73a164'],['Coral alegria','#d88076'],['Turquesa','#4c9b9c'],['Roxo açaí','#89718f'],['Amarelo manteiga','#dfcf89'],['Rosa pitaya','#bd6a89'],['Azul céu','#9cb9cd']]
  };
  let currentColor={name:'Verde floresta',hex:'#64876a'};
  let currentFamily='natureza';
  const icon=name=>{const el=document.createElementNS('http://www.w3.org/2000/svg','svg');const use=document.createElementNS('http://www.w3.org/2000/svg','use');use.setAttribute('href','#'+name);el.append(use);return el;};
  const wa=(store,message)=>'https://wa.me/'+store.phone+'?text='+encodeURIComponent(message);
  const menu=document.getElementById('navigation');const toggle=document.querySelector('.menu-toggle');
  function setMenu(open){menu.classList.toggle('is-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');}
  toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!toggle.contains(e.target))setMenu(false);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){setMenu(false);toggle.focus();}});
  window.matchMedia('(min-width:851px)').addEventListener('change',e=>{if(e.matches)setMenu(false);});
  const swatches=document.getElementById('swatches');
  const compare=document.getElementById('compare');
  function selectColor(name,hex){
    currentColor={name,hex};updateColorContact();document.documentElement.style.setProperty('--wall-color',hex);
    document.getElementById('color-name').textContent=name;document.getElementById('color-hex').textContent=hex.toUpperCase();document.getElementById('room-color').textContent=name;document.getElementById('custom-color').value=hex;
    document.getElementById('wall-tint').style.opacity='';compare.setAttribute('aria-pressed','false');compare.textContent='Ver original';
    swatches.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.hex===hex)));
  }
  function renderPalette(family){currentFamily=family;swatches.replaceChildren();palettes[family].forEach(([name,hex])=>{const b=document.createElement('button');b.type='button';b.className='swatch';b.style.background=hex;b.dataset.hex=hex;b.setAttribute('aria-label',name+' '+hex);b.setAttribute('title',name);b.setAttribute('aria-pressed',String(hex===currentColor.hex));b.addEventListener('click',()=>selectColor(name,hex));swatches.append(b);});document.querySelectorAll('[data-family]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.family===family)));}
  document.querySelectorAll('[data-family]').forEach(b=>b.addEventListener('click',()=>{renderPalette(b.dataset.family);selectColor(...palettes[currentFamily][0]);}));
  document.getElementById('custom-color').addEventListener('input',e=>selectColor('Sua cor personalizada',e.target.value));
  compare.addEventListener('click',()=>{const original=compare.getAttribute('aria-pressed')!=='true';compare.setAttribute('aria-pressed',String(original));compare.textContent=original?'Ver minha cor':'Ver original';document.getElementById('wall-tint').style.opacity=original?'0':'';document.getElementById('room-color').textContent=original?'Ambiente original':currentColor.name;});
  renderPalette(currentFamily);selectColor(currentColor.name,currentColor.hex);

  const environments={sala:{src:'assets/sala.jpg',name:'Sala contemporânea',alt:'Sala contemporânea com uma parede para experimentar cores'},clara:{src:'assets/quarto.jpg',name:'Sala natural',alt:'Sala clara com fibras naturais e parede ao fundo para experimentar cores'}};
  document.querySelectorAll('[data-room]').forEach(button=>button.addEventListener('click',()=>{const env=environments[button.dataset.room];const room=document.querySelector('.room');room.dataset.environment=button.dataset.room;const photo=document.getElementById('room-photo');photo.src=env.src;photo.alt=env.alt;document.getElementById('room-name').textContent=env.name;document.querySelectorAll('[data-room]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));selectColor(currentColor.name,currentColor.hex);}));
  const list=document.getElementById('store-list');
  stores.forEach(store=>{const b=document.createElement('button');b.type='button';b.className='store-card';b.dataset.store=store.id;b.setAttribute('aria-pressed',String(store.id==='centro'));b.setAttribute('aria-label','Selecionar loja '+store.name);const mark=document.createElement('span');mark.className='store-icon';mark.append(icon('pin'));const copy=document.createElement('div');const title=document.createElement('strong');title.textContent=store.name;const p=document.createElement('p');p.append(document.createTextNode(store.address),document.createElement('br'),document.createTextNode(store.area));const phone=document.createElement('span');phone.className='store-phone';phone.textContent=store.display;copy.append(title,p,phone);const check=icon('check');check.classList.add('store-selected');b.append(mark,copy,check);b.addEventListener('click',()=>selectStore(store));list.append(b);});
  const map=L.map('store-map',{scrollWheelZoom:false,attributionControl:true}).fitBounds(stores.map(s=>s.coords),{padding:[55,55]});
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
  const markers=new Map();
  stores.forEach((store,index)=>{const marker=L.marker(store.coords,{icon:L.divIcon({className:'store-marker',html:'<span><b>'+(index+1)+'</b></span>',iconSize:[36,44],iconAnchor:[18,42]}),title:'Amazônia Tintas '+store.name,keyboard:true}).addTo(map);marker.bindPopup('<strong>Amazônia Tintas '+store.name+'</strong><br>'+store.address);marker.on('click',()=>selectStore(store,false));markers.set(store.id,marker);});
  function selectStore(store,showPopup=true){
    list.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.store===store.id)));
    document.getElementById('map-store-name').textContent=store.name;
    document.getElementById('map-address').textContent=store.address+' · '+store.area;
    document.getElementById('store-whatsapp').href=wa(store,'Olá! Vim pelo site e gostaria de falar com a unidade '+store.name+'.');
    document.getElementById('store-directions').href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(store.query);
    if(showPopup)markers.get(store.id)?.openPopup();
  }
  document.getElementById('map-overview').addEventListener('click',()=>{map.closePopup();map.fitBounds(stores.map(s=>s.coords),{padding:[55,55]});});
  new ResizeObserver(()=>{map.invalidateSize();map.fitBounds(stores.map(s=>s.coords),{padding:[55,55]});}).observe(document.getElementById('store-map'));
  selectStore(stores[0],false);
  function updateColorContact(){document.getElementById('color-contact').href='https://wa.me/556984150010?text='+encodeURIComponent('Olá! Experimentei a cor de inspiração '+currentColor.name+' ('+currentColor.hex.toUpperCase()+') no simulador do site. Gostaria de encontrar um tom equivalente e pedir um orçamento.');}
  updateColorContact();
  const calculator=document.getElementById('paint-calculator');
  function calculatePaint(){
    if(!calculator.checkValidity()){document.getElementById('paint-liters').textContent='Confira os valores';document.getElementById('paint-area').textContent='Use valores positivos nos quatro campos.';document.getElementById('paint-contact').href='https://wa.me/556984150010';return;}
    const value=id=>Number(document.getElementById(id).value);
    const area=value('paint-width')*value('paint-height'),coats=value('paint-coats'),liters=area*coats/value('paint-coverage');
    const format=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:1});
    const amount=format(Math.ceil(liters*10)/10);
    document.getElementById('paint-liters').replaceChildren(document.createTextNode(amount+' '));const unit=document.createElement('small');unit.textContent='litros';document.getElementById('paint-liters').append(unit);
    document.getElementById('paint-area').textContent=format(area)+' m² · '+coats+' demão'+(coats>1?'s':'');
    document.getElementById('paint-contact').href='https://wa.me/556984150010?text='+encodeURIComponent('Olá! Usei a calculadora do site: '+format(area)+' m², '+coats+' demãos e rendimento de '+format(value('paint-coverage'))+' m²/L por demão. A estimativa foi de '+amount+' litros. Podem me ajudar a escolher a tinta e confirmar a quantidade?');
  }
  calculator.addEventListener('input',calculatePaint);calculator.addEventListener('submit',e=>e.preventDefault());calculatePaint();
  document.getElementById('year').textContent=new Date().getFullYear();
})();
