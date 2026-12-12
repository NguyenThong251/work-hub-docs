const situations = [
  ["Agent mở repo nhưng thiếu ngữ cảnh","Đọc \`AGENTS.md\`, kiểm tra \`git config --local --get workhub.cli\` và chạy \`onboard\` từ gốc repo. Đọc \`onboarding.attention\` trong kết quả của \`project adopt\` hoặc \`project open\`. Nếu có hướng dẫn riêng, ghép đoạn hướng dẫn chung vào đúng file được nạp.","Đối chiếu branch, HEAD, diff chưa commit và mục tiêu. Nếu khác ghi chú cũ, khôi phục phạm vi trước khi sửa.",["anthropic","lewi"],2],
  ["Nhiều agent chạm cùng phạm vi","Người điều phối chốt hợp đồng dùng chung, giao một người sở hữu mỗi đầu ra và chọn nhánh tích hợp. Tách checkout cho từng luồng độc lập. Cùng sửa một file delivery thì thống nhất ai tổng hợp tiêu chí khi tích hợp.","Dừng nhánh phụ thuộc tới khi hợp đồng được chốt. Work Hub chưa có bộ lập lịch hay khóa file giữa các phiên.",["symphony","hashimoto"],1],
  ["review báo thiếu delivery hoặc check","Xem \`missing\` trong JSON. So sánh \`git show HEAD:.workhub/delivery.json\` với bản trên đĩa. Kiểm tra mọi \`done[].check\` có trong profile và delivery đã khác base.","Commit mục tiêu, tiêu chí và lệnh kiểm cần thiết. Chạy lại \`review\` trước \`verify\`. Chỉ dùng \`--base EMPTY\` cho commit đầu tiên.",["speckit"],6],
  ["verify trả changes_requested","Xem \`diff_check\`, \`results\` và mã thoát từng lệnh. Phân biệt lỗi ứng dụng, công cụ chưa cài và sai môi trường. Mã 124 có thể báo quá hạn, 127 có thể báo không khởi chạy được lệnh.","Tái hiện, sửa và tạo commit mới rồi chạy lại review và verify. Nếu nguyên nhân chưa rõ, giữ log và mô tả giả thuyết đã thử.",["harness","willison"],3],
  ["pre-push chặn dù vừa chạy test","So sánh SHA thật sắp gửi với head đã verify. Kiểm tra đúng clone, phiên bản quy tắc và trạng thái hook. Chạy test tay không tạo hồ sơ trong thư mục Git dùng chung.","Chạy \`verify\` cho đúng base và head. Nếu \`hook=external\`, xác nhận đường truyền stdin của hook hiện có. Hook Docker của chính Work Hub có quy trình khác.",["stripe"],3],
  ["Đã push nhưng gate báo 0/1","Chạy \`gate\` rồi đọc \`missing\`. Kiểm tra file duyệt nằm ngoài checkout, đúng hai SHA, email không trùng tác giả và quyết định có ghi chú. Kiểm tra các yêu cầu sửa còn mở.","Giữ PR mở để lấy duyệt độc lập. Không tự tạo phê duyệt. Nếu có commit mới, kiểm chứng lại rồi xin duyệt lại phạm vi mới.",["kubernetes"],3]
];
forms.push(
  ["profile.json","code","Ví dụ cho repo Python có bộ kiểm thử unittest. Chỉnh lệnh cho đúng dự án trước khi sử dụng.",JSON.stringify(profile,null,2)],
  ["delivery.json","target","Một tiêu chí phải dẫn tới tên check có thật. Mỗi thay đổi cần mục tiêu và tiêu chí tương ứng.",JSON.stringify(delivery,null,2)]
);
const applyTo = {
 stripe:["Work Hub có hai điểm kiểm riêng là \`verify\` và \`pre-push\`. Agent đọc lỗi và quyết định bước sửa tiếp theo. Giới hạn hai vòng CI của Stripe chưa được áp đặt trong CLI.",6],
 symphony:["Có thể tách checkout và ghi phụ thuộc vào kế hoạch. Người điều phối quyết định việc nào được khởi động. Không có scheduler hoặc hàng đợi phiên trong Work Hub CLI.",2],
 hashimoto:["Giao cho agent một đầu ra cụ thể, giới hạn quyền sửa và hẹn mốc xem kết quả. Đây là cách tổ chức công việc của kỹ sư.",3],
 lewi:["Ghi dữ kiện và lý do quyết định trong tài liệu của repo. \`onboard\` không tự khôi phục hội thoại hay lấy nội dung notebook từ dịch vụ ngoài.",1],
 anthropic:["Đầu phiên, chạy \`onboard\`, đối chiếu Git và thử lại luồng cơ bản. Ghi mục tiêu vào delivery và lưu quyết định trong tài liệu dự án. Work Hub không yêu cầu file tiến độ theo tên riêng của nhà cung cấp.",1],
 speckit:["Work Hub dùng \`goal\` và \`done\` để nối yêu cầu với check. Agent tự chọn cách lưu kế hoạch và danh sách công việc chi tiết trong repo.",2],
 harness:["Đăng ký kiểm thử phù hợp trong profile. Work Hub chạy các lệnh đó theo SHA. Các phép đo trên trình duyệt hay dịch vụ cần được dự án chuẩn bị.",5],
 willison:["Agent viết ca tái hiện trước khi sửa. \`verify\` lưu mã thoát và phần cuối log. Bản demo dài hoặc dữ liệu tái hiện cần được lưu riêng khi cần.",3],
 kubernetes:["Agent có thể theo dõi các PR phụ thuộc và việc sau merge. \`gate\` xét một phạm vi Git tại một thời điểm. Người vận hành quản lý phát hành.",7]
};
const chapters = {
 "kien-truc":{
   title:"Kiến trúc harness", icon:"split", group:"Hệ thống",
   lead:"Work Hub là CLI dùng chung cho nhiều repo. Agent giữ trách nhiệm triển khai. Git lưu thay đổi, còn harness đọc ngữ cảnh, chạy lệnh dự án và đối chiếu bằng chứng.",
   sections:[
    ["01  /  Quy trình dùng chung","Repo Work Hub cung cấp \`community/RULES.md\` và \`community/AGENTS.md\`. Agent đọc luật và hướng dẫn khi bắt đầu phiên. Cấu hình cục bộ \`workhub.cli\` giúp tìm bản Work Hub đã cài. Mỗi máy xác nhận đường dẫn tin cậy trước khi chạy.","workhub.py → community/workhub.py\n             ├─ projects.py   nhận và mở checkout\n             ├─ harness.py    onboarding, profile và hook\n             ├─ review.py     phạm vi Git\n             ├─ evidence.py   kiểm tra, lưu kết quả và gate\n             └─ policy.py     cấu trúc và điều kiện hợp lệ","buoc-1"],
    ["02  /  Hợp đồng của repo","Repo lưu hướng dẫn riêng, quy ước, tên check, danh sách đối số và số lượt duyệt. Khi kết hợp hai profile, CLI giữ luật và lệnh của cả hai, áp dụng số lượt duyệt lớn hơn. Nếu đổi lệnh trùng tên, lệnh cũ chạy thêm dưới tên \`workhub/base/<tên>\`.","repo/\n├─ AGENTS.md\n└─ .workhub/\n   ├─ profile.json     version · rules · checks · approvals\n   └─ delivery.json    goal · done[{criterion, check}]","mau-6"],
    ["03  /  Dữ liệu theo commit","Bằng chứng nằm dưới thư mục Git chung của clone. \`review\` và \`gate\` chỉ khôi phục kết quả phù hợp base, head và danh sách check. Digest giúp nhận ra thay đổi nội dung hoặc phiên bản luật, không phải chữ ký xác nhận danh tính.","git rev-parse --path-format=absolute --git-common-dir\n# Bên trong thư mục trả về\nworkhub-evidence/<head>.json\n  base · head · tests · results · digest","buoc-6"],
    ["04  /  Trách nhiệm của agent","Agent tự đọc mã nguồn, chia việc, thử giả thuyết, viết test, sửa mã và cập nhật tài liệu. CLI kiểm cấu trúc và trạng thái kiểm tra. Việc đánh giá nội dung và rủi ro thuộc về kỹ sư và người duyệt.","","dieu-phoi"]
   ]},
 "dieu-phoi":{
   title:"Điều phối & nối phiên",icon:"handoff",group:"Vận hành",
   lead:"Mỗi phiên làm việc trên một checkout và một mục tiêu đã xác định. Agent dùng Git và tài liệu dự án để tiếp tục, kể cả khi đổi công cụ.",
   sections:[
    ["Tiếp quản một phiên","Mở đúng repo, đọc \`AGENTS.md\` và chạy \`onboard\`. Đối chiếu branch và HEAD với ghi chú cuối phiên. Xem diff staged, unstaged, file mới và tình trạng PR. Nếu đã biết nhánh đích, đọc thêm \`review\` để xem thay đổi đã commit.","git status --short --branch\ngit log -3 --oneline\ngit diff --stat\ngit diff --cached --stat\npython3 -B \"$cli\" onboard --path .","buoc-2"],
    ["Chia việc theo phụ thuộc","Ví dụ kế hoạch cho lỗi tính giá. Agent A tái hiện lỗi bằng test, agent B khảo sát nơi gọi hàm. Hai phiên có thể đọc độc lập. Khi đã chốt giao diện hàm, một người chịu trách nhiệm tích hợp, cập nhật delivery và chạy lại trên commit hợp nhất.","A · Test hồi quy ──┐\n                   ├─→ Tích hợp → review → verify\nB · Rà nơi gọi ────┘","mau-2"],
    ["Khi hai agent cùng sửa mã","Dùng checkout hoặc worktree riêng, chỉ định nhánh và file mỗi người phụ trách. Tạo hook bằng \`adopt\` trên clone chính. Worktree liên kết dùng chung hook và thư mục Git chung. Không dựa vào bằng chứng của nhánh khác khi head đã đổi.","git worktree list\ngit branch --show-current\ngit rev-parse HEAD","tinh-huong-2"],
    ["Kết thúc một phiên","Agent ghi quyết định, hướng đã thử, việc còn dở, commit và lệnh tái hiện trong tài liệu của repo. Ghi rõ việc nào chưa commit và vị trí của nó. Phiên tiếp theo đọc ghi chú rồi đối chiếu thực tế. Chưa có tính năng tự đồng bộ hội thoại hoặc tự khởi động agent phụ thuộc.","","mau-3"]
   ]},
 "github":{
   title:"Git hooks & GitHub",icon:"merge",group:"Vận hành",
   lead:"Có ba cơ chế khác nhau. Chọn đúng cơ chế theo repo đang làm và nơi cần thực thi quy tắc.",
   sections:[
    ["Repo dự án · pre-push","Khi còn trống, Work Hub cài hook gọi CLI trên máy. Nếu đã có hook riêng hoặc \`core.hooksPath\`, Work Hub giữ nguyên và báo \`external\`. Bên tích hợp cần chuyển cùng dữ liệu ref qua stdin và dừng nếu lệnh lỗi.","git config --get core.hooksPath\ngit rev-parse --git-path hooks/pre-push\ngit config --local --get workhub.cli","buoc-7"],
    ["Chính Work Hub · Docker","Repo phát triển harness có hook riêng, ghim phiên bản kiểm tra ở commit khi cài. Nó kiểm SHA sắp gửi, diff, quy tắc push, bộ test harness và lệnh CHECK trong \`NOW.md\`. Nó dựng image runtime, thử \`project list\` và chạy thêm bộ hồi quy cũ khi phạm vi yêu cầu. Repo nhận qua adopt không tự có gate Docker này.","# Trong checkout Work Hub có hook Docker đã cài\nbash community/check-docker.sh HEAD","kien-truc"],
    ["GitHub App · tùy chọn","Khi được cài và cấu hình, App đọc delivery và kết quả CI từ nguồn đã đăng ký cho đúng SHA. App có thể công bố check trên PR. Repo phải cấu hình bảo vệ nhánh nếu cần GitHub chặn merge. Trạng thái cài đặt của từng repo không được theo dõi trực tiếp trên trang này.","# Xem kế hoạch cấu hình, chưa áp dụng lên GitHub\npython3 -B workhub.py plan --config /path/to/config.json","buoc-8"],
    ["Sau khi tích hợp","Đối chiếu SHA và nội dung trên nhánh đích. Với squash merge, SHA sau merge có thể khác head của PR nên kiểm lại commit thực tế. Phát hành sản phẩm cần có quyền và quyết định riêng cho môi trường đích.","git fetch origin main\ngit log -1 --oneline origin/main","mau-5"]
   ]},
 "cli":{
   title:"CLI & trạng thái",icon:"code",group:"Vận hành",
   lead:"Bảng tra cứu dành cho người chạy Work Hub trên máy. Các lệnh bên dưới dùng Python 3.10+ và Git. Thay đường dẫn và nhánh bằng giá trị thực tế.",
   sections:[
    ["Kết nối checkout","Từ gốc Work Hub, chọn một lệnh thích hợp. \`new\` tạo repo local. \`open\` mở hoặc clone từ GitHub. \`adopt\` nhận clone chính có sẵn. \`list\` chỉ đọc kho checkout do Work Hub quản lý.","python3 -B workhub.py project new team/demo\npython3 -B workhub.py project open OWNER/REPO\npython3 -B workhub.py project adopt --path /path/to/project\npython3 -B workhub.py project list","buoc-1"],
    ["Đọc trạng thái và kiểm chứng","Từ gốc repo dự án, kiểm tra đường dẫn CLI trước khi gán biến \`cli\`. Xem profile và mã nguồn trước khi chạy verify. Với repo chưa có main trên remote, dùng một ref đích hợp lệ trong repo. EMPTY chỉ dành cho commit đầu tiên.","git config --local --get workhub.cli\ncli=\"$(git config --local --get workhub.cli)\"\npython3 -B \"$cli\" onboard --path .\npython3 -B \"$cli\" rules --path .\npython3 -B \"$cli\" review --path . --base main --head HEAD\npython3 -B \"$cli\" verify --path . --base main --head HEAD\npython3 -B \"$cli\" gate --path . --base main --head HEAD","nhat-ky"],
    ["Đọc kết luận","Luôn đọc cả \`status\`, \`tests\`, \`missing\` và \`review\`. Lệnh review có thể trả mã 0 dù thiếu bằng chứng. Với review, verify và gate, mã 1 báo điều kiện chưa đạt và mã 2 báo lỗi lệnh, dữ liệu hoặc môi trường.","no_changes             Không có diff để duyệt\nneeds_review           Có thay đổi cần đọc\nchanges_requested      Cần sửa lỗi hoặc xử lý phản hồi\ninsufficient_evidence  Thiếu tiêu chí, test hoặc lượt duyệt\nready_for_review       Verify đã đạt, có thể gửi duyệt\npassed                 Gate local đã đủ điều kiện","tinh-huong"]
   ]}
};
const eventNotes = [
 "CLI tạo repo local, sinh hướng dẫn và profile, cài hook. Người thực hiện đăng ký check unit và commit mã ban đầu.",
 "Agent xác nhận nhánh fix/discount tại B và chưa có delivery. Ca cần sửa là đơn giá 100 giảm 120 phải trả về 0.",
 "H1 thêm delivery và test. Review thấy diff, chưa có bằng chứng chạy test.",
 "Bộ test phát hiện hàm trả về −20. CLI lưu kết quả không đạt cho H1.",
 "Hook chặn gửi H1. Script kiểm tra remote tạm vẫn chưa có ref.",
 "Agent sửa thành max(0, price - discount) và tạo H2. Kết quả kiểm thử H1 không được dùng lại.",
 "H2 đạt cả hai trường hợp giảm vượt giá và giảm thông thường. Check unit trả mã 0.",
 "Hook chấp nhận bằng chứng H2. Script xác nhận nhánh fix/discount trên remote local trỏ đúng H2.",
 "Chưa có người duyệt độc lập. Gate dừng ở 0/1 dù kiểm thử đã đạt và nhánh đã được gửi."
];
