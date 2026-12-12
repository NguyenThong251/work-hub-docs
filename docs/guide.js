// Reference commands assume a trusted installation and a Git checkout.
const profile = {
  version: 1,
  rules: ["Tổng tiền sau giảm giá phải lớn hơn hoặc bằng 0."],
  checks: {unit:["python3","-m","unittest","-q"]},
  approvals: 1
};
const delivery = {
  goal: "Giới hạn tổng tiền sau giảm giá ở mức tối thiểu bằng 0.",
  done: [{criterion:"Đơn 100 giảm 120 trả về 0, đơn 100 giảm 20 trả về 80.",check:"unit"}]
};
const stages = [
  {
    title:"Tiếp nhận repo",owner:"Work Hub CLI",role:"cli",icon:"split",cmd:"project adopt",
    question:"Gắn repo vào Work Hub",
    action:"Agent xác nhận checkout và quyền thao tác với kỹ sư. Với repo đang có, chạy \`project adopt\` ở gốc clone chính. Dùng \`project new OWNER/REPO\` để tạo repo local hoặc \`project open OWNER/REPO\` để mở hay clone từ GitHub. Agent đọc hướng dẫn riêng để xác định phạm vi thay đổi.",
    engine:"CLI bổ sung \`AGENTS.md\` và \`.workhub/profile.json\` còn thiếu. Nó ghi vị trí CLI vào Git config cục bộ nếu chưa có và cài hook ở vị trí trống. Repo mới chưa có lệnh kiểm tra.",
    input:"Clone chính hoặc OWNER/REPO",output:"AGENTS.md · profile.json · workhub.cli · pre-push",
    stop:"Nếu có \`onboarding.attention\`, kiểm tra hướng dẫn đang được ưu tiên. Với \`hook=external\`, tích hợp vào hook có sẵn. \`status=ready\` chỉ xác nhận checkout đã mở.",
    code:'cd /path/to/work-hub\npython3 -B workhub.py project adopt --path /path/to/project\npython3 -B workhub.py rules --path /path/to/project',
    source:"community/projects.py · prepare, inspect / community/harness.py · adopt, describe, hook_status",
    example:"Repo thử nghiệm được tạo bằng \`project new demo/discount\`. Kết quả là \`ready\` và \`hook=installed\`. Sau đó người thực hiện đăng ký check \`unit\` trong profile.",
    refs:["speckit"],template:5
  },
  {
    title:"Nạp ngữ cảnh",owner:"Agent",role:"agent",icon:"book",cmd:"onboard",
    question:"Xác nhận trạng thái đầu phiên",
    action:"Agent đọc \`AGENTS.md\` tại gốc dự án. Kiểm tra đường dẫn \`workhub.cli\` thuộc bản cài đặt tin cậy. Đối chiếu yêu cầu với luật chung, hướng dẫn trong repo, mục tiêu trước đó, nhánh đích và phần đang sửa.",
    engine:"Lệnh \`onboard\` chỉ đọc. Kết quả gồm đường dẫn repo, branch, HEAD, rules, workflow, profile và delivery trên đĩa. Agent tự xem trạng thái Git, diff, tài liệu và quyết định của phiên trước.",
    input:"Yêu cầu hiện tại · AGENTS.md · checkout",output:"Phạm vi làm việc · nhánh · HEAD · việc còn dở",
    stop:"Nếu chưa có commit thì \`head=null\`. Nếu \`delivery=null\`, cần xác định mục tiêu mới. Khi mục tiêu cũ mâu thuẫn với yêu cầu hiện tại, làm rõ trước khi sửa.",
    code:'git config --local --get workhub.cli\n# Sau khi kiểm tra đường dẫn\ncli="$(git config --local --get workhub.cli)"\npython3 -B "$cli" onboard --path .\ngit status --short --branch\ngit diff\ngit diff --cached',
    source:"AGENTS.md / community/AGENTS.md / community/harness.py · onboard, profile_at",
    example:"Trên nhánh \`fix/discount\`, agent thấy HEAD bằng B và chưa có delivery. Agent đọc hàm tính giá, xác định phép trừ có thể tạo số âm và chọn kiểm thử đơn vị.",
    refs:["anthropic","lewi"],template:2
  },
  {
    title:"Lập kế hoạch",owner:"Agent",role:"agent",icon:"target",cmd:"delivery.json",
    question:"Chuyển yêu cầu thành tiêu chí kiểm tra được",
    action:"Agent khảo sát đường đi của dữ liệu, xác định module bị ảnh hưởng và chia việc theo đầu ra. Chốt phần ngoài phạm vi, thứ tự phụ thuộc, người tích hợp và tiêu chí chấp nhận. Ghi mục tiêu vào \`goal\`, nối từng \`done[].criterion\` với tên check đã đăng ký.",
    engine:"Work Hub đọc yêu cầu khi chạy \`review\` và \`verify\`. Mỗi thay đổi cần delivery mới so với base và ít nhất một check. Agent và người duyệt đánh giá check có thực sự chứng minh tiêu chí hay không.",
    input:"Yêu cầu · quy tắc repo · profile.checks",output:".workhub/delivery.json · kế hoạch theo phụ thuộc",
    stop:"Thiếu check, dùng tên chưa đăng ký hoặc giữ nguyên delivery so với base sẽ khiến \`verify\` thiếu bằng chứng. Cập nhật đúng file rồi commit.",
    code:JSON.stringify(delivery,null,2), file:".workhub/delivery.json",
    source:"community/policy.py · validate_delivery / community/evidence.py · requirements",
    example:"Tách việc thành hai phần. Viết test cho mức giảm vượt giá gốc và cho trường hợp giảm thông thường. Sau đó chỉnh hàm tính giá, giữ nguyên hợp đồng của hàm.",
    refs:["speckit","symphony"],template:6
  },
  {
    title:"Triển khai",owner:"Agent",role:"agent",icon:"code",cmd:"code + test",
    question:"Tái hiện lỗi, sửa mã và tạo commit",
    action:"Agent đọc mã, viết hoặc cập nhật test, tái hiện hành vi sai, thay đổi phần nhỏ nhất cần thiết và chạy test mục tiêu. Xem lại diff đã stage, giữ thay đổi ngoài phạm vi ở nguyên trạng. Viết tiêu đề và nội dung commit bằng tiếng Anh.",
    engine:"Đây là công việc của agent trong checkout bằng editor, Git và công cụ dự án. Lệnh \`onboard\` cung cấp ngữ cảnh. Không có lệnh CLI tự phân công phiên hoặc sinh mã thay agent.",
    input:"Kế hoạch · tiêu chí · mã hiện tại",output:"Mã thực thi · test hồi quy · commit ứng viên",
    stop:"Nếu chỉ chạy test trên file chưa commit, chưa có bằng chứng cho SHA gửi lên. Nếu dừng giữa chừng, ghi quyết định, đường dẫn file dở và bước tái hiện cho phiên kế tiếp.",
    code:'python3 -m unittest -q\ngit diff --check\ngit add -- discount.py test_discount.py .workhub/delivery.json\ngit diff --cached\ngit commit -m "fix: clamp discounted totals at zero"',
    source:"community/AGENTS.md · quy trình của agent / Git và test runner của repo",
    example:"Trong repo thử nghiệm, H1 ghi test thất bại để tái hiện lỗi. H2 đổi phép tính sang \`max(0, price - discount)\`. Hai lần chạy riêng giúp quan sát cách hook xử lý từng SHA.",
    refs:["hashimoto","willison"],template:1
  },
  {
    title:"Rà soát diff",owner:"Agent",role:"agent",icon:"search",cmd:"review",
    question:"Đọc toàn bộ thay đổi giữa base và head",
    action:"Agent xác định nhánh đích, xác nhận ref đã được cập nhật và đọc diff gồm file xóa, cấu hình, quyền và test. Đối chiếu từng tiêu chí với thay đổi. Ghi phát hiện kèm vị trí và cách tái hiện.",
    engine:"CLI tính merge-base duy nhất, liệt kê file thay đổi, chạy \`git diff --check\`, kết hợp profile hai đầu và tìm bằng chứng còn hiệu lực. \`review\` không chạy lệnh dự án. Với commit đầu tiên, \`--base EMPTY\` so với cây Git rỗng.",
    input:"Nhánh đích hoặc commit · HEAD",output:"base · head · changed_files · diff_check · missing",
    stop:"\`needs_review\` cho biết có diff để đọc. Xem cả \`missing\` và \`tests\`. Nếu \`changes_requested\`, xử lý lỗi rồi tạo commit mới. \`no_changes\` cần kiểm lại mốc so sánh.",
    code:'python3 -B "$cli" review --path . --base main --head HEAD\ngit diff --no-renames main...HEAD',
    source:"community/review.py · inspect / community/harness.py · combine / community/evidence.py · restore",
    example:"Với B → H1, CLI báo \`needs_review\`, \`tests=not_run\`. Khi chuyển sang H2, kết quả của H1 không áp dụng cho H2.",
    refs:["willison","lewi"],template:3
  },
  {
    title:"Chạy kiểm tra",owner:"Work Hub CLI",role:"cli",icon:"check",cmd:"verify",
    question:"Chạy bộ kiểm tra trên đúng commit",
    action:"Agent đọc lệnh và mã sẽ chạy, chuẩn bị môi trường phù hợp rồi gọi \`verify\`. Đọc kết quả của từng check, tái hiện nguyên nhân, sửa mã hoặc test và quay lại bước rà soát khi có thay đổi.",
    engine:"CLI xóa bằng chứng cũ của head trước lần thử. Khi đủ điều kiện, nó clone tạm repo, checkout chính xác SHA và chạy tuần tự các mảng lệnh. Mỗi lệnh tối đa 900 giây, lưu mã thoát và tối đa 4096 byte cuối của log.",
    input:"Commit ứng viên · profile đã kết hợp · delivery",output:"results · tests · workhub-evidence/<head>.json",
    stop:"\`changes_requested\` nếu kiểm tra thất bại. \`insufficient_evidence\` nếu thiếu điều kiện. \`ready_for_review\` cho phép chuẩn bị gửi nhánh theo quyền được giao. Clone tạm vẫn dùng quyền người chạy, mã chưa tin cậy cần môi trường cô lập.",
    code:'python3 -B "$cli" verify --path . --base main --head HEAD\ngit rev-parse --path-format=absolute --git-common-dir',
    source:"community/evidence.py · verify, run_check, fingerprint, evidence_path",
    example:"H1 có \`unit.exit_code=1\`. Agent dùng đầu ra để sửa hàm. H2 có \`unit.exit_code=0\`, trả về \`ready_for_review\` và có bằng chứng riêng cho H2.",
    refs:["harness","stripe"],template:3
  },
  {
    title:"Gửi nhánh",owner:"Git hook",role:"git",icon:"handoff",cmd:"pre-push",
    question:"Kiểm tra đúng SHA trước khi gửi nhánh",
    action:"Khi được giao quyền push, agent xác nhận remote, nhánh đích và commit. Git gọi hook trong quá trình push. Nếu được yêu cầu tạo PR, agent ghi phạm vi, rủi ro, bằng chứng và phần còn thiếu.",
    engine:"Hook dự án đọc từng ref qua stdin và kiểm bằng chứng local cho SHA đầu nhánh hoặc tag thực sự gửi. Hook bỏ qua ref bị xóa. Hook kiểm tra kết quả test, còn lượt duyệt độc lập do \`gate\` kiểm riêng.",
    input:"Ref Git · SHA sắp gửi · bằng chứng local",output:"Nhánh trên remote hoặc lỗi chặn từ hook",
    stop:"Thiếu kết quả đạt hoặc bằng chứng cũ thì dừng push, chạy lại \`verify\` trên đúng commit. Nếu hook là \`external\`, kiểm tra hook đó có gọi Work Hub hay chưa.",
    code:'git remote -v\ngit status --short --branch\ngit rev-parse HEAD\n# Chỉ thực hiện khi đã được giao quyền gửi nhánh\ngit push origin HEAD:refs/heads/fix/discount',
    source:"community/harness.py · hook_status / community/evidence.py · pre_push, read_record",
    example:"Demo dùng remote Git tạm trên máy. Push H1 bị hook chặn, remote vẫn trống. Push H2 thành công và ref trên remote trỏ đúng H2.",
    refs:["stripe","symphony"],template:3
  },
  {
    title:"Duyệt & tích hợp",owner:"Reviewer",role:"git",icon:"merge",cmd:"gate",
    question:"Đối chiếu lượt duyệt, CI và điều kiện tích hợp",
    action:"Reviewer độc lập đọc diff, test và bằng chứng. Agent xử lý phản hồi và đối chiếu lại hai SHA. Chỉ merge khi có quyền, đủ điều kiện và đã kiểm tra đúng commit trên máy chủ. Sau merge, kiểm tra lại nhánh đích. Deploy cần yêu cầu riêng.",
    engine:"\`gate\` đọc lại bằng chứng và có thể nhận file review đáng tin cậy ngoài checkout. Lượt duyệt trùng email hoặc từ tác giả commit không được tính. \`request_changes\` chặn duyệt. File local không xác thực danh tính GitHub.",
    input:"base · head · tests · reviews thực tế",output:"passed / insufficient_evidence / changes_requested",
    stop:"Khi thiếu người duyệt, giữ yêu cầu ở trạng thái chờ. Khi đổi SHA, kiểm tra và duyệt lại. \`passed\` là kết luận cục bộ. Chính sách trên máy chủ, thao tác merge và deploy là các bước riêng.",
    code:'python3 -B "$cli" gate --path . --base main --head HEAD\n# Khi đã có bằng chứng duyệt thật ngoài checkout\npython3 -B "$cli" gate --path . --base main --head HEAD --reviews /path/outside/reviews.json',
    source:"community/evidence.py · gate / community/GITHUB-APP.md · tích hợp tùy chọn",
    example:"H2 đã push được nhưng \`gate\` trả \`insufficient_evidence\` vì có 0/1 lượt duyệt độc lập. Kịch bản dừng ở đây, chưa gộp hay phát hành.",
    refs:["kubernetes","willison"],template:3
  }
];
const forms = [
  ["Phạm vi tác vụ","target","Làm rõ đầu ra trước khi chọn cách triển khai.",[
    "Người dùng và nhu cầu","Hành vi mong đợi","Dữ liệu đầu vào và kết quả mẫu","Trường hợp biên","Ngoài phạm vi","Người chịu trách nhiệm","Tiêu chí chấp nhận và cách kiểm tra"
  ]],
  ["Kế hoạch điều phối","split","Tách việc độc lập và làm rõ thứ tự phụ thuộc.",[
    "Mục tiêu chung","Giao diện hoặc dữ liệu phải chốt trước","Việc A · người làm / nhánh / phạm vi / đầu ra","Việc B · người làm / nhánh / phạm vi / đầu ra","Việc nào có thể làm song song","Điều kiện mở khóa việc đang chờ","Người tích hợp và thứ tự gộp","Cách xử lý khi hai nhánh xung đột"
  ]],
  ["Bàn giao cuối phiên","handoff","Giúp phiên sau kiểm tra lại trạng thái thực tế.",[
    "Mục tiêu còn hiệu lực","Repo / nhánh / commit đã kiểm tra","Thay đổi chưa commit và vị trí lưu","Phần đã xong và bằng chứng","Cách khởi động và lệnh kiểm tra nhanh","Quyết định đã chọn và lý do","Hướng đã thử nhưng không đạt","Điểm đang chờ và người xử lý","Hành động đầu tiên ở phiên sau"
  ]],
  ["Bằng chứng kiểm duyệt","check","Để người khác tái hiện kết quả và quyết định duyệt.",[
    "Yêu cầu và tiêu chí","Nhánh đích / SHA gốc / SHA cần duyệt","Phạm vi thay đổi và rủi ro","Dữ liệu mẫu và môi trường","Lệnh tái hiện / mong đợi / kết quả trước và sau","CI và liên kết bằng chứng","Phát hiện cần sửa","Người duyệt và quyết định thực tế","Commit sau khi gộp và kết quả kiểm tra lại"
  ]],
  ["Kiểm tra sau merge","flag","Tách quyết định gộp mã khỏi quyết định đưa vào sử dụng.",[
    "SHA sau merge / môi trường / người phụ trách","Danh sách PR và trạng thái tích hợp","Điều kiện cho phép phát hành","Cách bật và nhóm người dùng thử","Tín hiệu cần theo dõi và giới hạn dừng","Cách tắt tính năng hoặc khôi phục","Ai quyết định tiếp tục hay dừng","Kết quả sau phát hành và việc cần theo dõi"
  ]]
];
