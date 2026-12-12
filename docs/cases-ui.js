// Practical guides reuse the source articles and the workflow navigation.
function caseCard(id) {
  const item=practice[id],idx=noteIx(id);
  return `<a href="#case-${id}" class="caseCard">
    <span class="tagline">${names[idx]}${ic('right',16)}</span>
    <strong>${item.title}</strong>
    <span>${item.method}</span></a>`;
}
function showcase(){
  return `<section class="showcase"><div class="sectionBar"><h2>Tình huống áp dụng</h2>
    <a class="deep" href="#ap-dung">Xem cả 9 tình huống ${ic('right',16)}</a></div>
    <div class="cards">${['hashimoto','anthropic','stripe'].map(caseCard).join('')}</div></section>`;
}
function caseLibrary(){
  return header('Work Hub / Thực hành','9 tình huống áp dụng',
    'Chọn việc bạn cần làm, sao chép yêu cầu cho agent và thay dữ liệu mẫu bằng thông tin của dự án. Mỗi ví dụ chỉ rõ phần Work Hub xử lý và quyết định dành cho kỹ sư.')+
    categories.map((title,i)=>`<section class="caseGroup"><h2>${title}</h2>
    <div class="cards">${notes.slice(3*i,3*i+3).map(n=>caseCard(n.id)).join('')}</div></section>`).join('');
}
function caseContent(id){
  const c=practice[id];
  return `<div class="worked">
    <div class="practiceAction"><h2>Giao việc cho agent</h2>
    ${snippet(c.prompt,'Yêu cầu mẫu')}</div>
    <h2>Cách thực hiện</h2>
    <ol class="steps">${c.steps.map(([num,title,desc],i)=>`<li><span class="index">${number(i+1)}</span><div>
      <h3>${title}</h3><p>${prose(desc)}</p>
      ${num?`<a href="#buoc-${num}">${stages[num-1].title} · <code>${esc(stages[num-1].cmd)}</code> ${ic('right',15)}</a>`:''}</div></li>`).join('')}</ol>
    <h2>Đầu ra mẫu</h2>${snippet(c.sample,c.artifact)}
    <div class="warning"><b>Điểm dừng và quyết định</b><p>${prose(c.stop)}</p></div>
    <div class="advice"><h3>Work Hub hỗ trợ phần nào?</h3><p>${prose(applyTo[id][0])}</p>
     <div class="refs"><a href="#mau-${c.template}">${ic('file',16)} ${forms[c.template-1][0]}</a>
     ${['stripe','willison','kubernetes','harness'].includes(id)?'<a href="#ci-gate">CI gate trên GitHub →</a>':''}</div>
    </div></div>`;
}
function casePage(id){
  const i=noteIx(id), c=practice[id], n=notes[i];
  return `<article class="lesson">${header('Tình huống áp dụng / '+names[i],c.title,c.brief)}
    <div class="method"><b>Nguyên tắc áp dụng</b><p>${c.method}</p>
      <a href="#bai-${id}">${ic('book',16)} Đọc bài và xem sơ đồ · ${names[i]} ${ic('right',16)}</a></div>
    ${caseContent(id)}
    <section class="sources"><h2>Nguồn và phạm vi áp dụng</h2>
    <p>Ví dụ trên là cách áp dụng vào một dự án giả định. Các tài liệu dưới đây mô tả kinh nghiệm gốc của tác giả.</p>
    ${n.links.map(([name,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)}${ic('up',16)}</a>`).join('')}</section>
    <div class="next"><a href="#ap-dung">${ic('left',16)}Tất cả tình huống</a><a href="#case-${notes[(i+1)%notes.length].id}">${names[(i+1)%notes.length]} ${ic('right',16)}</a></div></article>`;
}
function inArticle(id){
  const c=practice[id];
  return `<section class="inlineCase"><div class="tagline">Áp dụng vào Work Hub</div><h2>${c.title}</h2>
    <p>${c.brief}</p><div class="refs"><a class="cta" href="#case-${id}">Xem các bước và đầu ra ${ic('right',16)}</a>
    <button class="promptCopy" data-prompt="${id}">${ic('copy',15)} Sao chép yêu cầu cho agent</button></div></section>`;
}
function gatePage(){
  const rows=[
    ['01','verify','CLI trên máy','Chạy check đã đăng ký trên commit trong clone tạm. Lệnh lỗi trả kết quả cần sửa.'],
    ['02','pre-push','Hook của repo dự án','Đọc bằng chứng của SHA gửi đi. Khi hook được cài đúng, thiếu kết quả đạt sẽ chặn push từ clone này.'],
    ['03','CI trên PR','CI của dự án','Chạy lại kiểm tra ở phía máy chủ, gắn kết quả với commit của PR. Cần có workflow hoặc dịch vụ CI do repo thiết lập.'],
    ['04','gate','Work Hub trên máy','Đối chiếu bằng chứng kiểm tra và lượt duyệt độc lập cho đúng cặp SHA. Kết quả passed có phạm vi cục bộ.'],
    ['05','Required checks','GitHub','Quy tắc trên nhánh đích xác định check bắt buộc, lượt duyệt và trường hợp được miễn. GitHub thực thi điều kiện merge đã cấu hình.']
  ];
  return header('Work Hub / Tích hợp liên tục','CI gate trước khi merge',
    'Một workflow chạy được và một quy tắc chặn merge là hai cấu hình riêng. Hãy kiểm tra nơi chạy từng bước và ai có quyền cho phép merge.')+
   `<div class="method"><b>Phạm vi của harness</b><p>CLI cung cấp verify, pre-push và gate. Người quản trị từng repo cần kết nối CI và cấu hình nhánh đích. Cài Work Hub trên máy không tự bật quy tắc GitHub.</p></div>
    <div class="ciMatrix">${rows.map(([i,tag,owner,body])=>`<section><small>${i}</small><div><h3>${tag}</h3><b>${owner}</b></div><p>${body}</p></section>`).join('')}</div>
    <section class="chapter"><h2>Đối chiếu với repo tài liệu này</h2>
      <p>Trong <code>work-hub-docs</code>, mỗi tiêu chí trong <code>delivery.json</code> trỏ tới một lệnh trong <code>profile.json</code>. Chẳng hạn, <code>handbook</code> kiểm tra sơ đồ SVG và <code>workflow</code> đối chiếu 9 tình huống với bài gốc. Khi chạy <code>verify</code>, Work Hub thực hiện các lệnh đó trên máy. Bạn có thể mở Actions để xem GitHub thực sự đã chạy những gì trên từng commit.</p>
      <div class="refs">${[['Tiêu chí','blob/main/.workhub/delivery.json'],['Lệnh kiểm tra','blob/main/.workhub/profile.json'],['GitHub Actions','actions']].map(([label,path])=>`<a href="https://github.com/NguyenThong251/work-hub-docs/${path}" target="_blank" rel="noopener noreferrer">${label} ${ic('up',15)}</a>`).join('')}</div>
    </section>
    <section class="chapter"><h2>Ví dụ cấu hình CI khi PR làm hỏng một sơ đồ</h2>
      <p>Giả sử một PR xóa nhầm tệp SVG. Để phát hiện lỗi trước khi merge, bạn có thể tạo check <code>docs-check</code> chạy các lệnh dưới đây trên PR. Máy chạy CI cần Python, Node.js và Git. Tên check này chỉ dùng trong ví dụ.</p>
      ${snippet('python3 -B tools/build.py --check\nnode --check docs/app.js\nnode --check docs/guide.js\nnode tools/check.js','Lệnh kiểm tra tài liệu')}
      <p>Khi CI trả lỗi, agent sửa đường dẫn, commit lại và chờ check trên SHA mới. Nếu nhánh đích yêu cầu <code>docs-check</code>, người không có quyền miễn trừ phải chờ điều kiện được đáp ứng. Một lần xuất bản Pages thành công không chứng minh rằng PR đã qua cổng này.</p></section>
    <section class="chapter"><h2>Cách xác nhận CI gate thực sự hoạt động</h2>
    <ol class="guideList"><li>Trong PR, xác nhận check chạy trên đúng commit và đúng nguồn CI. Đối chiếu lệnh với những tiêu chí cần bảo vệ.</li>
    <li>Kiểm tra ruleset hoặc branch protection áp dụng cho nhánh đích. Tên check, nguồn phát hành và quyền miễn trừ cần phù hợp.</li>
    <li>Trong môi trường thử, dùng một PR có check lỗi để xác nhận merge bị chặn. Sửa lỗi, đợi check mới và xác nhận đủ lượt duyệt trước khi gộp.</li></ol>
    <div class="refs"><a href="#github">GitHub App tùy chọn →</a><a href="#case-stripe">Tình huống CI lỗi →</a>
    <a href="https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches" target="_blank" rel="noopener">Tài liệu GitHub ${ic('up',15)}</a></div></section>`;
}
