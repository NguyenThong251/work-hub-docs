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
const names = ["Stripe Minions","OpenAI Symphony","Mitchell Hashimoto","Jeremy Lewi · Runme","Anthropic · Agent dài hạn","GitHub Spec Kit","OpenAI · Harness","Simon Willison · Showboat","Kubernetes · KEP"];
const noteIx = key => notes.findIndex(x=>x.id===key);
const noteLink = key => `<a class="ref" href="#bai-${key}">${names[noteIx(key)]}${ic('up',14)}</a>`;
const menuLink = (key,name,prefix) => `<a href="#${key}" data-key="${key}">${prefix}<span>${name}</span></a>`;

const entries=[
  ['tong-quan','Agent workflow','map'],['kien-truc','Kiến trúc harness','split'],
  ['nhat-ky','Nhật ký chạy thử','code'],['dieu-phoi','Điều phối & nối phiên','handoff'],
  ['cli','CLI & trạng thái','code'],['github','Git hooks & GitHub','merge'],
  ['tinh-huong','Xử lý lỗi','compass'],['mau','Mẫu & cấu hình','file']
];
const entryName=key=>entries.find(it=>it[0]===key)?.[1];
const sectionLinks=(a,b)=>entries.slice(a,b).map(([key,title,icon])=>menuLink(key,title,ic(icon,18))).join('');
$('#menu').innerHTML = '<h2>Hệ thống</h2>'+sectionLinks(0,3)+'<h2>Vòng đời tác vụ</h2>'+
  stages.map((s,i)=>menuLink('buoc-'+(i+1),s.title,`<small>${number(i+1)}</small>`)).join('')+
  '<h2>Vận hành</h2>'+sectionLinks(3)+
  `<details id="references"><summary>${ic('book',17)}Bài tham khảo <small>09</small>${ic('chev',13)}</summary>${categories.map((g,i)=>
    `<h2>${g}</h2>`+notes.slice(i*3,i*3+3).map((n,j)=>menuLink('bai-'+n.id,names[i*3+j],`<small>${number(i*3+j+1)}</small>`)).join('')).join('')}</details>`;
$('#searchButton').innerHTML=ic('search',18)+'Tìm trong tài liệu<kbd>Ctrl K</kbd>';
$('#share').innerHTML=ic('link',17)+'<span>Sao chép liên kết</span>';
$('#print').innerHTML=ic('print');
$('#smallSearch').innerHTML=ic('search');
$('#hamburger').innerHTML=ic('menu',24);
$('.github').insertAdjacentHTML('beforeend',ic('up',15));
function header(kicker,title,lead){
  return `<div class="intro"><p class="eyebrow">${kicker}</p><h1>${title}</h1><p class="lead">${lead}</p></div>`;
}
function snippet(code,file='Shell'){
  return `<div class="snippet"><div><span>${file}</span><button data-copy aria-label="Sao chép đoạn mã">${ic('copy',15)} Sao chép</button></div><pre>${esc(code)}</pre></div>`;
}
function panel(s,i){
  return `<section class="panel">
   <div class="panelTop"><div class="index">${number(i+1)}</div><div><div class="type">${s.owner} &nbsp; / &nbsp; ${s.title}</div><h2>${s.question}</h2></div></div>
   <div class="io"><div><b>Đầu vào</b>${s.input}</div><div><b>Đầu ra</b>${s.output}</div></div>
   <div class="details"><div><h4>Agent thực hiện</h4><p>${prose(s.action)}</p><h4>Work Hub xử lý</h4><p>${prose(s.engine)}</p></div>
   <div><h4>${s.file?'Cấu hình mẫu':'Thao tác kỹ thuật'}</h4>${snippet(s.code,s.file)}
   <p class="context">${s.file?'Nội dung mẫu trong repo dự án.':i===0?'Chạy từ thư mục Work Hub. Thay đường dẫn bằng checkout thực tế.':i>=4?'Chạy từ gốc dự án. Biến <code>cli</code> được thiết lập tại <a href="#buoc-2">bước 02</a>.':'Chạy từ gốc repo dự án.'}</p></div></div>
   <div class="warning"><b>Điểm dừng</b><p>${prose(s.stop)}</p></div>
   <div class="applied"><h4><a href="#nhat-ky">Ví dụ chạy thực tế ${ic('up',14)}</a></h4><p>${prose(s.example)}</p></div>
   <div class="sourcefile"><strong>Đối chiếu mã nguồn</strong> ${s.source}</div>
   <div class="refs"><a href="#mau-${s.template+1}">${ic('file',16)}${forms[s.template][0]}</a>${s.refs.map(noteLink).join('')}</div></section>`;
}
function home(step,list){
  const node = (s,i)=>`<button class="stage s${i} ${s.role}" data-step="${i}" aria-pressed="${i===step}">
    <span class="nodeTop">${ic(s.icon,17)}${s.owner}<small>${number(i+1)}</small></span>
    <b>${s.title}</b><code>${s.cmd}</code></button>`;
  return header('Work Hub &nbsp; / &nbsp; Tài liệu kỹ thuật','Agent Harness',
   'Agent tiếp nhận repo, khôi phục ngữ cảnh, lập kế hoạch và triển khai thay đổi. Work Hub kết nối các bước đó với quy tắc dự án, bằng chứng theo commit và quyết định của người duyệt.')+
   `<div class="sectionBar"><h2>Vòng đời một tác vụ</h2><div class="switch"><a href="#buoc-${step+1}" ${list?'':'aria-current="page"'}>${ic('split',16)}Sơ đồ</a><a href="#danh-sach" ${list?'aria-current="page"':''}>${ic('list',16)}Chi tiết</a></div></div>
   ${list?'':`<div class="map">
   <div class="diagram">${stages.map(node).join('')}
   ${[1,2,3,4,5,6,7].map(n=>`<i class="connector c${n}"></i>`).join('')}
   <div class="feedback">${ic('left',14)} Lỗi kiểm tra · quay lại 04</div></div>
   <div class="mapInfo"><span>Chọn bước để xem lệnh, đầu ra và điểm dừng.</span><a href="#nhat-ky">Xem lần chạy thử ${ic('right',15)}</a></div></div>`}
   <div id="panels">${list?stages.map(panel).join(''):panel(stages[step],step)}</div>
   <div class="next">${step>0&&!list?`<a href="#buoc-${step}">${ic("left",17)}${stages[step-1].title}</a>`:''}
   ${step<7&&!list?`<a href="#buoc-${step+2}">${stages[step+1].title} ${ic('right',17)}</a>`:'<a href="#dieu-phoi">Điều phối & nối phiên →</a>'}</div>`;
}
function chapterPage(c){
  const layers=[
   ['Agent','AGENTS.md','Đọc yêu cầu · chia việc · sửa mã','buoc-2'],
   ['Repo','.workhub/','Profile · mục tiêu · tiêu chí','mau-6'],
   ['Work Hub','workhub.py','Đọc phạm vi · chạy kiểm tra','cli'],
   ['Git & review','pre-push / gate','SHA · bằng chứng · lượt duyệt','github']
  ];
  return header(c.group,c.title,c.lead)+
    (c===chapters['kien-truc']?`<div class="layers">${layers.map(([name,path,desc,to])=>`<a href="#${to}"><b>${name}</b><code>${path}</code><span>${desc}</span>${ic('right',17)}</a>`).join('')}</div>`:'')+
    c.sections.map(([label,desc,example,to])=>`<section class="chapter"><h2>${label}</h2><p>${prose(desc)}</p>
    ${example?snippet(example,example.startsWith('git')||example.startsWith('python3')||example.startsWith('# ')?'Shell':'Cấu trúc'):''}
    <a class="deep" href="#${to}">${entryName(to)||(to.startsWith('buoc-')?stages[+to.slice(5)-1].title:to.startsWith('mau-')?forms[+to.slice(4)-1][0]:'Xử lý tình huống')} ${ic("right",16)}</a></section>`).join('');
}
function logPage(){
  return header("Harness / Repo thử nghiệm","Nhật ký chạy thử","Một lỗi giảm giá đi qua Work Hub từ lúc tạo repo đến lúc chờ duyệt. Kết quả dưới đây ghi lại từ CLI và Git trên repo tạm với remote local. Đây là bản ghi tĩnh.")+
   `<div class="chain"><b>B · Mã ban đầu</b>${ic("right",17)}<b>H1 · Test thất bại</b>${ic("right",17)}<b>H2 · Đã sửa</b></div>
   <p class="context">B, H1, H2 là bí danh của ba commit. Chọn từng sự kiện để xem các trường kết quả được lưu lại.</p>
   <div class="timeline">${trace.map(({rev,action,status,...rest},i)=>`<details class="event">
    <summary><span class="rev">${rev}</span><code>${action}</code><span class="result ${[3,4].includes(i)?'bad':i===8?'wait':''}">${status}</span>${ic('chev',15)}</summary>
    <div><p>${eventNotes[i]}</p><pre>${esc(JSON.stringify({rev,action,status,...rest},null,2))}</pre></div></details>`).join('')}</div>
   <div class="warning"><b>Điểm dừng · 0/1</b><p>H2 qua test và được phép push. Gate vẫn thiếu một lượt duyệt độc lập. Không có lượt duyệt giả lập, merge hay triển khai trong lần chạy này.</p></div>
   <section class="chapter"><h2>Chạy lại kịch bản</h2><p>Dùng bản cài đặt Work Hub tin cậy và chạy từ repo tài liệu. Script tạo repo, hai commit thay đổi và remote tạm, so sánh 9 sự kiện với bản ghi rồi dọn thư mục tạm. Hai trạng thái <code>blocked</code> và <code>pushed</code> do script tổng hợp từ kết quả Git.</p>
   ${snippet('python3 -B tools/run_example.py /path/to/work-hub/workhub.py')}
   <a class="deep" href="https://github.com/NguyenThong251/work-hub-docs/blob/main/tools/run_example.py" target="_blank" rel="noopener">Mã chạy thử ${ic('up',16)}</a></section>`;
}
function cases(selected){
  return header('Vận hành','Xử lý lỗi','Chọn trạng thái đang gặp để biết agent cần kiểm tra gì, khi nào dừng và cần lưu bằng chứng nào.')+
  `<div class="cases">${situations.map(([title,action,stop,links,k],i)=>`<section class="case ${i===selected?'opened':''}">
    <button data-case="${i}" aria-expanded="${i===selected}"><small>${number(i+1)}</small>${title}${ic("chev",19)}</button>
    <div class="caseBody" ${i===selected?'':'hidden'}><h4>Chẩn đoán</h4><p>${prose(action)}</p><h4>Cách xử lý</h4><p>${prose(stop)}</p>
    <a class="cta" href="#mau-${k+1}">Mở mẫu · ${forms[k][0]} ${ic('right',17)}</a><div class="refs">${links.map(noteLink).join('')}</div></div></section>`).join('')}</div>`;
}
function samples(selected){
  const [title,icon,lead,lines]=forms[selected];
  return header('Hướng dẫn thực hành','Mẫu & cấu hình','Chọn mẫu, sao chép vào phiếu công việc hoặc tài liệu dự án rồi điền bằng chứng thực tế.')+
  `<div class="tabs">${forms.map(([title,icon],i)=>`<a href="#mau-${i+1}" ${i===selected?'aria-current="page"':''}>${ic(icon,17)}${title}</a>`).join('')}</div>
  <section class="sample"><div class="sectionBar"><h2>${title}</h2><button class="cta" id="copyForm">${ic("copy",16)} Sao chép mẫu</button></div>
  <p>${lead}</p><pre id="template">${typeof lines==="string"?esc(lines):`# ${title}\n\n${lines.map(l=>`## ${l}\n[Điền nội dung]`).join('\n\n')}`}</pre></section>`;
}
function article(i){
  const n=notes[i], [tip,step]=applyTo[n.id];
  const neighbor=(i,d)=>i<0?'':i===notes.length?`<a href="#tong-quan">Tổng quan ${ic("map",17)}</a>`:`<a href="#bai-${notes[i].id}">${d<0?ic("left",17):''}${names[i]}${d>0?ic("right",17):''}</a>`;
  return `<article>${header(number(i+1)+' / '+n.title,esc(n.topic),prose(n.lead))}
    <div class="byline">${ic('book',17)}${n.author}</div>
    <figure><button id="chart" aria-label="Phóng to sơ đồ"><img src="${n.chart}" alt="${esc(n.caption)}"><span>${ic('expand',17)}</span></button>
    <figcaption>${esc(n.caption)}</figcaption></figure>
    <div class="textColumn">${n.parts.map(([title,text])=>`<section><h2>${esc(title)}</h2><p>${prose(text)}</p></section>`).join('')}
    <section class="advice"><h2>Đối chiếu với Work Hub</h2><p>${prose(tip)}</p><div class="refs"><a href="#buoc-${step+1}">Bước ${step+1} · ${stages[step].title} ${ic('right',15)}</a><a href="#mau-${stages[step].template+1}">Xem mẫu ${ic('right',15)}</a></div></section>
    <section class="sources"><h2>Nguồn đối chiếu</h2>${n.links.map(([name,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)}${ic('up',16)}</a>`).join('')}</section></div>
    <div class="next">${neighbor(i-1,-1)}${neighbor(i+1,1)}</div></article>`;
}


let lastPage, timer, currentStep=0;
function navigate(){
  const h=location.hash.slice(1);
  if(h==='content'){ $('#content').focus();return; }
  $$('dialog[open]').forEach(d=>d.close());
  side(false);
  const m=h.match(/^(mau|tinh-huong|buoc)-(\d+)$/);
  const i=m?Number(m[2])-1:0;
  const index=noteIx(h.replace(/^bai-/,''));
  let key='tong-quan',parent='Work Hub',page,title;
  if(h.startsWith('bai-')&&index>=0){
    key=h;title=names[index];parent='Tham khảo';page=article(index);
    $('#references').open=true;
  }else if(Object.hasOwn(chapters,h)){
    key=h;parent=chapters[h].group;page=chapterPage(chapters[h]);
  }else if(h==='nhat-ky'){
    key=h;page=logPage();
  }else if(h==='tinh-huong'||m?.[1]==='tinh-huong'){
    key='tinh-huong';page=cases(i===-1?-1:situations[i]?i:0);
  }else if(h==='mau'||m?.[1]==='mau'){
    key='mau';page=samples(forms[i]?i:0);
  }else{
    if(m?.[1]==='buoc'&&stages[i]){
      currentStep=i;key=h;title=stages[i].title;parent='Agent workflow';
    }else if(h!=='danh-sach')currentStep=0;
    page=home(currentStep,h==='danh-sach');
  }
  title=title||entryName(key);
  $('#content').innerHTML=page;
  $('#crumb').innerHTML=`<a href="#tong-quan">${parent}</a>${ic("chev",13)}<span>${title}</span>`;
  document.title=`${key==='tong-quan'?'Agent Harness':title} · Work Hub`;
  $$('#menu a').forEach(a=>a.dataset.key===key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  const active=$('#menu a[aria-current]');
  if(active&&innerWidth>940){
    const r=active.getBoundingClientRect();
    if(r.top<0||r.bottom>innerHeight)active.scrollIntoView({block:'nearest'});
  }
  if(key.startsWith('buoc-')){
    const fromFlow=lastPage==='tong-quan'||lastPage?.startsWith('buoc-');
    if(innerWidth<=760||!fromFlow)$('#panels').scrollIntoView({block:'start'});
    else $('.sectionBar').scrollIntoView({block:'start'});
  }else if(lastPage!==key||key==='tong-quan'){window.scrollTo(0,0)}
  if(m?.[1]==='tinh-huong'&&situations[i])$('.opened').scrollIntoView({block:'nearest'});
  if(m?.[1]==='mau'&&innerWidth<660) $('.sample').scrollIntoView({block:'start'});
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
  ...Object.entries(chapters).map(([k,c])=>[k,c.title,c.lead,JSON.stringify(c.sections)]),
  ["nhat-ky","Nhật ký chạy thử","Từ test lỗi đến khi chờ duyệt",JSON.stringify(trace)],
  ...notes.map((n,i)=>['bai-'+n.id,names[i],n.topic,JSON.stringify([n.parts,n.lead,n.author,applyTo[n.id]])]),
  ...stages.map((s,i)=>['buoc-'+(i+1),'Bước '+(i+1)+' · '+s.title,s.question,JSON.stringify(s)]),
  ...situations.map(([t,a,b],i)=>['tinh-huong-'+(i+1),t,'Tình huống thực hành',a+' '+b]),
  ...forms.map(([t,_,desc,lines],i)=>['mau-'+(i+1),'Mẫu · '+t,desc,Array.isArray(lines)?lines.join(" "):lines])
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
  if(b.hasAttribute("data-copy"))copy(b.closest(".snippet").querySelector("pre").textContent);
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
let hiddenDetails=[];
window.addEventListener("beforeprint",()=>{
  hiddenDetails=$$("main details:not([open])");hiddenDetails.forEach(d=>d.open=true);
  if(lastPage==="tong-quan"||lastPage.startsWith("buoc-")){
    printContent=$('#panels').innerHTML;$('#panels').innerHTML=stages.map(panel).join('');
  }
});
window.addEventListener("afterprint",()=>{hiddenDetails.forEach(d=>d.open=false);if(printContent){$('#panels').innerHTML=printContent;printContent=null}});
window.addEventListener('hashchange',navigate);
navigate();
