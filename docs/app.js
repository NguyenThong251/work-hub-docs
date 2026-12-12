"use strict";
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const prose = s => esc(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*(.*?)\*/g,'<em>$1</em>');
const number = n => String(n).padStart(2,'0');
const glyphs = {
 map:'M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z',
 compass:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M16 8l-2.5 5.5L8 16l2.5-5.5z',
 copy:'M9 9h12v12H9zM5 15H3V3h12v2',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M16 16l5.5 5.5',
 menu:'M3 6h18M3 12h18M3 18h18', up:'M6 18 19 5M6 5h13v13', chev:'m9 5 7 7-7 7',
 right:'M3 12h18m-7-7 7 7-7 7', left:'M21 12H3m7 7-7-7 7-7',
 link:'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
 print:'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1',
 target:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l6-6m0 0V4l3-2v4z',
 split:'M4 3h6v6H4zM14 15h6v6h-6zM3 15h6v6H3zM7 9v3m-1 3v-3h11v3',
 code:'m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
 check:'M21 12a9 9 0 1 1-5-8m-8 7 4 4 9-10',
 merge:'M9 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M9 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0M6 8v8M21 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0M6 8c0 5 9 0 12 6',
 flag:'M5 22V3q4-2 8 0t7 0v11q-4 2-8 0t-7 0',
 handoff:'M3 7h17l-4-4m5 14H4l4 4',
 expand:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',
 list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
 file:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6',
 home:'m2 11 10-9 10 9M5 10v11h14V10M10 21v-7h4v7'
};
const ic = (name,w=19) => `<svg aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="${w}" height="${w}" viewBox="0 0 24 24"><path d="${glyphs[name]}"/></svg>`;
const categories = ["Điều phối công việc","Bàn giao giữa các phiên","Kiểm chứng và phát hành"];
const guides = [["tong-quan","Tổng quan","map"],["tinh-huong","Chọn quy trình","compass"],["mau","Mẫu thực hành","file"]];
const names = ["Stripe Minions","OpenAI Symphony","Mitchell Hashimoto","Jeremy Lewi · Runme","Anthropic · Agent dài hạn","GitHub Spec Kit","OpenAI · Harness","Simon Willison · Showboat","Kubernetes · KEP"];
const noteIx = key => notes.findIndex(x=>x.id===key);
const noteLink = key => `<a class="ref" href="#bai-${key}">${names[noteIx(key)]}${ic('up',14)}</a>`;
const menuLink = (key,name,prefix) => `<a href="#${key}" data-key="${key}">${prefix}<span>${name}</span></a>`;
$('#menu').innerHTML = guides.map(([key,title,icon])=>menuLink(key,title,ic(icon))).join('') + categories.map((g,i)=>
  `<h2>${g}</h2>`+notes.slice(i*3,i*3+3).map((n,j)=>menuLink('bai-'+n.id,names[i*3+j],`<small>${number(i*3+j+1)}</small>`)).join('')).join('');
$('#searchButton').innerHTML=ic('search',18)+'Tìm trong sổ tay<kbd>Ctrl K</kbd>';
$('#share').innerHTML=ic('link',17)+'<span>Sao chép liên kết</span>';
$('#print').innerHTML=ic('print');
$('#smallSearch').innerHTML=ic('search');
$('#hamburger').innerHTML=ic('menu',24);
$('.github').insertAdjacentHTML('beforeend',ic('up',15));
function header(kicker,title,lead,home=false){
  return `<div class="intro ${home?'hero':''}"><div><p class="eyebrow">${kicker}</p><h1>${title}</h1><p class="lead">${lead}</p></div>
  ${home?'<img class="house" src="house.svg" alt="">':''}</div>`;
}
const panel = (s,i) => `<section class="panel">
    <div class="panelTop"><div class="index">${number(i+1)}</div><div><div class="type">${s.title} · ${s.owner}</div><h3>${s.question}</h3></div></div>
    <div class="details"><div><h4>Cách làm</h4><p>${s.action}</p><h4>Điều kiện chuyển bước</h4><p>${s.output}</p></div><div class="example"><h4>Ví dụ · Xuất đơn hàng ra CSV</h4><p>${s.example}</p><a href="#mau-${s.template+1}">${forms[s.template][0]}${ic('right',16)}</a></div></div>
    <div class="refs"><strong>Đọc thêm</strong>${s.refs.map(noteLink).join('')}</div></section>`;
function home(step, list){
  const node = (s,i)=>`<button type="button" class="stage s${i}" data-step="${i}" aria-pressed="${i===step}"><span class="stageIcon">${ic(s.icon,23)}</span><span><small>${number(i+1)}</small><b>${s.title}</b><span>${s.owner}</span></span></button>`;
  return header("Sổ tay workflow","Điều phối công việc <br>cùng agent","Từ lúc nhận yêu cầu đến khi phát hành, mỗi bước cần ai phụ trách, bằng chứng gì và khi nào nên dừng?",true)+
  `<div class="sectionBar"><h2>Quy trình 6 bước</h2><div class="switch"><a href="#buoc-${step+1}" ${list?'':'aria-current="page"'}>${ic('split',16)}Sơ đồ</a><a href="#danh-sach" ${list?'aria-current="page"':''}>${ic('list',16)}Danh sách</a></div></div>
  ${list ? '' : `<div class="map">
  <div class="diagram">${stages.map(node).join('')}
  <i class="connector c1"></i><i class="connector c2"></i><i class="connector c3"></i><i class="connector c4"></i><i class="connector c5"></i>
  <i class="loop"><span>Cần sửa</span></i></div>
  <div class="mapHint"><span></span>Chọn một bước để xem cách làm và ví dụ.</div></div>`}
  <div id="panels">${list?stages.map(panel).join(''):panel(stages[step],step)}</div>
  <p class="footnote">Quy trình gợi ý được tổng hợp từ 9 bài tham khảo. Hãy đối chiếu với yêu cầu kiểm duyệt và phát hành của từng dự án.</p>
  <div class="next"><a href="#tinh-huong">Chọn quy trình theo tình huống ${ic("right")}</a></div>`;
}
function cases(selected){
  return header('Hướng dẫn thực hành','Chọn quy trình','Chọn tình huống gần với việc đang làm để xem các bước xử lý, điều kiện dừng và mẫu phù hợp.')+
  `<div class="cases">${situations.map(([title,action,stop,links,k],i)=>`<section class="case ${i===selected?'opened':''}">
    <button data-case="${i}" aria-expanded="${i===selected}"><small>${number(i+1)}</small>${title}${ic("chev",19)}</button>
    <div class="caseBody" ${i===selected?'':'hidden'}><h4>Bắt đầu từ đâu?</h4><p>${action}</p><h4>Khi nào nên dừng?</h4><p>${stop}</p>
    <a class="cta" href="#mau-${k+1}">Mở mẫu · ${forms[k][0]} ${ic('right',17)}</a><div class="refs">${links.map(noteLink).join('')}</div></div></section>`).join('')}</div>`;
}
function samples(selected){
  const [title,icon,lead,lines]=forms[selected];
  return header('Hướng dẫn thực hành','Mẫu thực hành','Chọn mẫu, sao chép vào phiếu công việc hoặc tài liệu dự án rồi điền bằng chứng thực tế.')+
  `<div class="tabs">${forms.map(([title,icon],i)=>`<a href="#mau-${i+1}" ${i===selected?'aria-current="page"':''}>${ic(icon,17)}${title}</a>`).join('')}</div>
  <section class="sample"><div class="sectionBar"><h2>${title}</h2><button class="cta" id="copyForm">${ic("copy",16)} Sao chép mẫu</button></div>
  <p>${lead}</p><pre id="template"># ${title}\n\n${lines.map(l=>`## ${l}\n[Điền nội dung]`).join('\n\n')}</pre></section>`;
}
function article(i){
  const n=notes[i], [tip,step]=applyTo[n.id];
  const neighbor=(i,d)=>i<0?'':i===notes.length?`<a href="#tong-quan">Tổng quan ${ic("home",17)}</a>`:`<a href="#bai-${notes[i].id}">${d<0?ic("left",17):''}${names[i]}${d>0?ic("right",17):''}</a>`;
  return `<article>${header(number(i+1)+' / '+n.title,esc(n.topic),prose(n.lead))}
    <div class="byline">${ic('book',17)}${n.author}</div>
    <figure><button id="chart" aria-label="Phóng to sơ đồ"><img src="${n.chart}" alt="${esc(n.caption)}"><span>${ic('expand',17)}</span></button>
    <figcaption>${esc(n.caption)}</figcaption></figure>
    <div class="textColumn">${n.parts.map(([title,text])=>`<section><h2>${esc(title)}</h2><p>${prose(text)}</p></section>`).join('')}
    <section class="advice"><h2>Gợi ý áp dụng</h2><p>${tip}</p><div class="refs"><a href="#buoc-${step+1}">Bước ${step+1} · ${stages[step].title} ${ic('right',15)}</a><a href="#mau-${stages[step].template+1}">Xem mẫu ${ic('right',15)}</a></div></section>
    <section class="sources"><h2>Nguồn đối chiếu</h2>${n.links.map(([name,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)}${ic('up',16)}</a>`).join('')}</section></div>
    <div class="next">${neighbor(i-1,-1)}${neighbor(i+1,1)}</div></article>`;
}

let lastPage, timer, currentStep=0;
function navigate(){
  const h=location.hash.slice(1);
  if(h==='content'){ $('#content').focus(); return; }
  $$('dialog[open]').forEach(d=>d.close());
  side(false);
  const m=h.match(/^(mau|tinh-huong|buoc)-(\d+)$/);
  const i=m?Number(m[2])-1:0;
  const index=noteIx(h.replace(/^bai-/,''));
  let key='tong-quan', title='Tổng quan', parent='Sổ tay', page;
  if(h.startsWith('bai-') && index>=0){
    key=h; title=names[index]; parent=categories[Math.floor(index/3)];page=article(index);
  }else if(h==='tinh-huong'||m?.[1]==='tinh-huong'){
    key='tinh-huong'; title='Chọn quy trình';page=cases(i===-1?-1:situations[i]?i:0);
  }else if(h==='mau'||m?.[1]==='mau'){
    key='mau';title='Mẫu thực hành';page=samples(forms[i]?i:0);
  }else{
    if(m?.[1]==='buoc'&&stages[i])currentStep=i;
    else if(h!=='danh-sach')currentStep=0;
    page=home(currentStep,h==='danh-sach');
  }
  $('#content').innerHTML=page;
  $('#crumb').innerHTML=`<a href="#tong-quan">${parent}</a>${ic("chev",13)}<span>${title}</span>`;
  document.title=`${key==='tong-quan'?'Điều phối công việc cùng agent':title} · Ngôi nhà chung`;
  $$('#menu a').forEach(a=>a.dataset.key===key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(lastPage!==key||h==='tong-quan'||h==='danh-sach')window.scrollTo(0,0);
  if(m?.[1]==='buoc'&&stages[i]){
    const box=$('#panels');
    if(innerWidth<740||lastPage!=='tong-quan')box.scrollIntoView({block:'start'});
    else if(box.getBoundingClientRect().bottom>innerHeight+75) $('.sectionBar').scrollIntoView({block:'start'});
    $('.stage[aria-pressed="true"]').focus({preventScroll:true});
  }
  if(m?.[1]==='tinh-huong'&&situations[i])$('.opened').scrollIntoView({block:'nearest'});
  if(m?.[1]==='mau' && innerWidth<660) $('.sample').scrollIntoView({block:'start'});
  lastPage=key;
}
function side(show){
  document.body.classList.toggle('showSide',show);
  $('#shade').hidden=!show;
  $('#hamburger').setAttribute('aria-expanded',String(show));
  $('#side').inert=!show&&innerWidth<=940;
  if(show) $('#searchButton').focus();
}
function toast(message){
  clearTimeout(timer);$('#notice').textContent=message;
  timer=setTimeout(()=>$('#notice').textContent='',2200);
}
async function copy(s){
  try{await navigator.clipboard.writeText(s);toast("Đã sao chép");}
  catch{
    $('#manual textarea').value=s;
    $('#manual').showModal();$('#manual textarea').select();
  }
}
$('#share').onclick=()=>copy(location.href);
$('#print').onclick=()=>window.print();
$('#hamburger').onclick=()=>side(true);
$('#shade').onclick=()=>side(false);
$('#side').addEventListener('click',e=>{if(e.target.closest('a'))side(false)});
window.addEventListener('resize',()=>{if(innerWidth>940||!document.body.classList.contains("showSide"))side(false)});
const normalize=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("đ","d");
const options= [
  ...notes.map((n,i)=>['bai-'+n.id,names[i],n.topic,JSON.stringify([n.parts,n.lead,n.author,applyTo[n.id]])]),
  ...stages.map((s,i)=>['buoc-'+(i+1),'Bước '+(i+1)+' · '+s.title,s.question,JSON.stringify(s)]),
  ...situations.map(([t,a,b],i)=>['tinh-huong-'+(i+1),t,'Tình huống thực hành',a+' '+b]),
  ...forms.map(([t,_,desc,lines],i)=>['mau-'+(i+1),'Mẫu · '+t,desc,lines.join(' ')])
];
function search(){
  const words=normalize($('#query').value.trim()).split(/\s+/);
  const hits=options.filter(row=>words.every(w=>normalize(row.join(' ')).includes(w)));
  $('#results').innerHTML=hits.map(([k,t,desc])=>`<a href="#${k}"><b>${t}</b><span>${desc}</span></a>`).join('')||'<p>Không có kết quả. Thử “bàn giao”, “CI” hoặc “phát hành”.</p>';
  $('#results').scrollTop=0;
}
function find(){
  side(false);$('#query').value='';search();$('#search').showModal();$('#query').focus();
}
$('#searchButton').onclick=$('#smallSearch').onclick=find;
$('#query').oninput=search;
$('#query').onkeydown=e=>{
  if(e.key==='Enter') $('#results a')?.click();
  if(e.key==='ArrowDown'){e.preventDefault();$('#results a')?.focus()}
};
$('#results').onclick=e=>{if(e.target.closest('a')) $('#search').close()};
$('#results').onkeydown=e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();
    const next=e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling||$('#query');
    next?.focus();
  }
};
document.addEventListener("keydown",e=>{
  if(e.key==='Escape')side(false);
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!$('dialog[open]')){e.preventDefault();find()}
});
let scale;
function zoom(k){
  scale=Math.min(5,Math.max(1,k));
  $('#zoom img').style.width=(scale*100)+'%';
  $('#level').textContent=Math.round(scale*100)+'%';
  $('#less').disabled=scale===1;$('#more').disabled=scale===5;
}
$('#more').onclick=()=>zoom(scale+.5);
$('#less').onclick=()=>zoom(scale-.5);
$('#level').onclick=()=>zoom(1);
$$('dialog').forEach(d=>{
  d.querySelector('.close').onclick=()=>d.close();
  d.onclick=e=>{if(e.target===d)d.close()};
});
$('#content').onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.matches('[data-step]')){
    const step='buoc-'+(+b.dataset.step+1);
    if(location.hash==='#'+step)$('#panels').scrollIntoView();else location.hash=step;
  }
  if(b.matches('[data-case]'))location.hash='tinh-huong-'+(b.getAttribute('aria-expanded')==='true'?0:+b.dataset.case+1);
  if(b.id==='copyForm')copy($('#template').textContent);
  if(b.id==='chart'){
    $('#zoom strong').textContent=$('#crumb span').textContent;
    $('#zoom img').src=$('#chart img').src;$('#zoom img').alt=$('#chart img').alt;
    $('#zoom').showModal(); zoom(1);$('.viewport').scrollTo(0,0);
  }
};
let printContent;
window.addEventListener("beforeprint",()=>{
  if(lastPage==="tong-quan"){
    printContent=$('#panels').innerHTML;$('#panels').innerHTML=stages.map(panel).join('');
  }
});
window.addEventListener("afterprint",()=>{if(printContent){$('#panels').innerHTML=printContent;printContent=null}});
window.addEventListener('hashchange',navigate);
navigate();
