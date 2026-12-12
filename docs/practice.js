// Each example is an adaptation for a fictional project, not a report of an actual run.
const practice = {
  hashimoto: {
    title:"Giao cho agent phân loại issue khi kỹ sư cần tập trung",
    brief:"Bạn có hai giờ để sửa lỗi đồng bộ dữ liệu. Trong lúc đó, 12 issue mới về nhập tệp CSV đang chờ phân loại. Bạn muốn đọc một báo cáo vào cuối buổi và tự quyết định cách trả lời.",
    method:"Tách công việc nền có đầu ra rõ ràng khỏi công việc cần sự tập trung của kỹ sư.",
    prompt:"Đọc 12 issue về nhập CSV được giao và hướng dẫn repo. Chỉ phân tích. Nhóm theo triệu chứng, dẫn số issue và đề xuất cách tái hiện. Tách giả thuyết khỏi dữ kiện. Trả một báo cáo để tôi xem sau hai giờ. Không sửa mã, đóng issue hoặc trả lời người báo lỗi.",
    steps:[
      [2,"Chốt phạm vi đọc","Agent dùng onboard, xác nhận đúng repo và đọc danh sách issue có quyền truy cập. Nếu thiếu nội dung, đánh dấu phần chưa đọc."],
      [null,"Nhóm theo dấu hiệu","Đối chiếu định dạng tệp, dòng lỗi và phiên bản. Hai issue cùng báo lỗi nhập tệp vẫn có thể khác nguyên nhân."],
      [null,"Bàn giao kết quả","Kỹ sư xem từng nhóm vào cuối buổi, chọn ca cần tái hiện và quyết định có tạo tác vụ sửa mã riêng hay không."]
    ],
    artifact:"Báo cáo phân loại mẫu",
    sample:"12 issue · 3 nhóm\n8 lỗi đọc dấu phân cách · ví dụ #17, #23\n3 lỗi ký tự có dấu · ví dụ #34\n1 thiếu tệp mẫu · #38\n\nƯu tiên tái hiện #17 với cùng dữ liệu, thay dấu phẩy bằng dấu chấm phẩy.\nChưa đủ dữ kiện để kết luận #17 và #23 trùng lỗi.",
    stop:"Tác vụ chỉ đọc kết thúc ở báo cáo. Không cần tạo commit hay chạy gate cho báo cáo này. Việc trả lời người dùng, gán nhãn hoặc thay đổi code cần phạm vi riêng.",
    template:1
  },
  symphony: {
    title:"Chia việc nâng cấp giao diện cho ba agent",
    brief:"Nhóm cần chuyển công cụ build sang Vite rồi mới nâng React. Tài liệu cài đặt hiện tại có thể được kiểm kê ngay trong lúc chờ.",
    method:"Biến phụ thuộc giữa các phiếu thành điều kiện khởi động rõ ràng cho mỗi nhánh.",
    prompt:"Lập ba phiếu cho chuyển Vite, nâng React và kiểm kê tài liệu. Nêu chủ sở hữu, nhánh, phạm vi file, điều kiện bắt đầu và cách kiểm tra. Chỉ khởi động phần việc đã đủ đầu vào.",
    steps:[
      [1,"Tách vùng làm việc","Người điều phối chuẩn bị checkout chính rồi giao từng agent một nhánh. Đặt phần cấu hình build và lockfile dưới một chủ sở hữu tại mỗi thời điểm."],
      [3,"Khởi động hai việc độc lập","Agent A chuyển Vite. Agent C kiểm kê tài liệu ở chế độ chỉ đọc. Agent B chờ commit tích hợp của A."],
      [4,"Chuyển giao mốc tích hợp","Khi bản Vite đã vào nhánh đích và build đạt, B lấy commit đó làm mốc nâng React. C cập nhật tài liệu sau khi lệnh cài đặt ổn định."],
      [6,"Kiểm tra kết quả hợp nhất","Chạy lại build và test trên phiên bản đã tích hợp. Kết quả từng nhánh chỉ dùng cho đúng phạm vi của nhánh đó."]
    ],
    artifact:"Kế hoạch phụ thuộc mẫu",
    sample:"A · build/vite     → build + test đạt trên nhánh tích hợp\nB · deps/react     → chờ A → nâng React → chạy test giao diện\nC · docs/inventory → kiểm kê song song với A\nC · docs/update    → chờ A và B → cập nhật lệnh cài đặt",
    stop:"Nếu A chưa có mốc tích hợp hoặc B phải sửa lockfile cùng lúc với A, giữ B ở trạng thái chờ. Người điều phối mở khóa sau khi kiểm tra.",
    template:2
  },
  stripe: {
    title:"Giới hạn số lần agent tự sửa khi CI lỗi",
    brief:"Sau khi đẩy nhánh, ca kiểm thử thanh toán báo sai ngày ở múi giờ UTC. Nhóm chỉ dành thêm một lần chạy CI tự động cho việc sửa lỗi này.",
    method:"Giao việc lặp lại cho script, giao việc phân tích nguyên nhân cho agent và đặt giới hạn để kỹ sư tiếp quản.",
    prompt:"Kiểm tra SHA của lần chạy CI lỗi, tái hiện ca sai ngày tại UTC và ghi giả thuyết. Được thử một bản sửa nhỏ. Chạy lại kiểm tra trên máy và chỉ gửi nhánh khi được phép. Nếu CI vẫn lỗi, dừng và bàn giao.",
    steps:[
      [6,"Khoanh vùng lỗi","Agent đối chiếu phiên bản runtime và múi giờ của CI với máy phát triển. Chạy đúng ca lỗi tại UTC rồi bổ sung test cho thời điểm sát nửa đêm."],
      [7,"Gửi đúng bản sửa","Commit thay đổi, chạy review và verify trên SHA mới. Hook pre-push kiểm tra kết quả trước khi Git gửi nhánh."],
      [8,"Đọc lần CI kế tiếp","Nếu CI đạt, chuyển sang duyệt độc lập. Nếu vẫn lỗi, giao lại hai liên kết CI và giả thuyết cho kỹ sư."]
    ],
    artifact:"Phiếu chuyển lại cho kỹ sư",
    sample:"Ca lỗi · invoice_date_at_midnight\nĐiều kiện · timezone UTC, thời điểm 00:05\nLần 1 · ngày hóa đơn lệch một ngày\nHướng xử lý · truyền múi giờ tường minh vào hàm định dạng\nLần 2 · còn lệch ở bước ghi dữ liệu\nCần quyết định · lưu ngày địa phương hay thời điểm UTC?",
    stop:"Không gửi lại cùng một thay đổi chỉ để chờ CI xanh. Giới hạn lượt chạy trong ví dụ do nhóm chọn. Work Hub chưa tự đếm lượt CI.",
    template:4
  },
  anthropic: {
    title:"Tiếp quản tính năng còn dở sau khi đổi phiên",
    brief:"Phiên trước đã làm nút lưu bản nháp nhưng chưa thử mở lại trang. Phiên mới cần biết phần nào thực sự hoạt động và phần nào chỉ có trong ghi chú.",
    method:"Giữ một mốc có thể chạy lại, kiểm tra trạng thái ban đầu và hoàn thành từng hành vi nhỏ.",
    prompt:"Đọc AGENTS.md, chạy onboard và so sánh HEAD, diff với ghi chú cuối phiên. Khởi động ứng dụng theo tài liệu repo. Chỉ xử lý luồng lưu rồi tải lại bản nháp. Báo đúng phần đã thử và điều còn tồn đọng.",
    steps:[
      [2,"Kiểm tra thông tin bàn giao","Agent đối chiếu nhánh, commit, file chưa commit và cách chạy. Nếu ghi chú trỏ tới một checkout khác, tìm đúng trạng thái trước khi sửa."],
      [4,"Thử một hành vi","Tạo bản nháp, nhập nội dung, lưu rồi tải lại trang. Kiểm tra nội dung còn nguyên và không tạo thêm một bản ghi."],
      [6,"Cập nhật tiến độ","Lưu ca hồi quy trong repo, commit và chạy verify. Ghi lại luồng đã kiểm, giới hạn và việc tiếp theo."]
    ],
    artifact:"Ghi chú cuối phiên mẫu",
    sample:"Mục tiêu · Giữ nội dung bản nháp sau khi tải lại\nNhánh · fix/draft-reload\nMốc · [SHA đã kiểm]\nĐã thử · tạo → lưu → tải lại → đối chiếu nội dung\nChưa thử · hai tab cùng sửa một bản nháp\nPhiên sau · mở hai tab để kiểm tra xung đột ghi",
    stop:"Chưa đánh dấu hoàn tất nếu mới thấy thông báo lưu thành công mà chưa thử tải lại. Ghi riêng phần việc chưa commit để phiên sau tìm được.",
    template:3
  },
  lewi: {
    title:"Giữ lý do chọn cách xử lý dữ liệu giữa các phiên",
    brief:"Hai phương án đọc CSV cho kết quả giống nhau với tệp nhỏ. Một phương án vượt giới hạn bộ nhớ trên tệp lớn. Nhóm cần giữ lại căn cứ quyết định.",
    method:"Đặt mục tiêu, cách chạy, kết quả, diễn giải và quyết định trong cùng một tài liệu có phiên bản.",
    prompt:"So sánh đọc toàn tệp với đọc từng phần trên cùng tệp mẫu giả lập. Ghi phiên bản, lệnh, thời gian, bộ nhớ đỉnh và số dòng. Trình bày đánh đổi và phương án đã loại. Chưa thay đổi cấu hình sản xuất.",
    steps:[
      [2,"Đọc quyết định trước","Tìm trong tài liệu repo lý do của giới hạn bộ nhớ và cách tạo tệp mẫu. Xác nhận số dòng và môi trường trước khi đo."],
      [3,"Đặt tiêu chí","Ví dụ mỗi phương án phải đọc đủ 500.000 dòng trong giới hạn 256 MiB. Ghi lệnh và điều kiện giống nhau cho cả hai."],
      [5,"Lưu quyết định","Tách số đo khỏi phần diễn giải. Lưu đường dẫn tới dữ liệu mẫu có thể tạo lại, lý do loại phương án và thời điểm cần đo lại."]
    ],
    artifact:"Bản ghi quyết định minh họa",
    sample:"Cùng đầu vào · 500.000 dòng giả lập\nĐọc toàn tệp · 430 MiB · 6 giây\nĐọc theo phần · 96 MiB · 8 giây\nChọn đọc theo phần vì giới hạn là 256 MiB.\nĐo lại khi thay đổi kích thước lô hoặc thư viện đọc CSV.",
    stop:"Các số trên chỉ để minh họa cách ghi quyết định. Nếu thiếu tệp mẫu hoặc số dòng đầu ra khác nhau, chưa thể so sánh hiệu năng.",
    template:3
  },
  speckit: {
    title:"Từ yêu cầu giảm giá đến tiêu chí tự kiểm tra",
    brief:"Yêu cầu ban đầu là “sửa tổng tiền khi có mã giảm giá”. Chưa rõ phải làm gì khi khoản giảm lớn hơn giá gốc.",
    method:"Làm rõ hành vi trước, sau đó lập kế hoạch và tách thành việc có thể kiểm tra độc lập.",
    prompt:"Viết bảng đầu vào và đầu ra cho ba trường hợp giảm ít hơn, bằng và lớn hơn giá gốc. Xác nhận quy tắc với chủ sản phẩm. Khi đã rõ, tạo delivery gắn với check unit và viết test trước khi sửa hàm tính tiền.",
    steps:[
      [1,"Đăng ký check","Xác nhận repo có lệnh chạy unit test trong profile. Nếu thiếu, thêm lệnh có thật và kiểm tra test runner phát hiện đúng bộ test."],
      [3,"Chốt phạm vi","Quy ước minh họa là tổng tiền tối thiểu bằng 0. Tách hoàn tiền và cộng dồn nhiều voucher sang yêu cầu khác."],
      [4,"Triển khai theo tiêu chí","Agent viết test với ba cặp giá trị, tái hiện lỗi rồi sửa hàm tính. Chi tiết triển khai có thể đổi nhưng tiêu chí giữ nguyên."],
      [6,"Đối chiếu","Kiểm tra cả ba ca thực sự được chạy trong check unit trên đúng commit."]
    ],
    artifact:".workhub/delivery.json",
    sample:JSON.stringify({goal:"Không để tổng tiền âm sau một lần giảm giá.",done:[{criterion:"Giá 100 giảm 20 còn 80.",check:"unit"},{criterion:"Giá 100 giảm 100 hoặc 120 đều còn 0.",check:"unit"}]},null,2),
    stop:"Nếu chưa xác nhận được quy tắc nghiệp vụ hoặc profile không có check unit, dừng để xử lý điều kiện còn thiếu.",
    template:7
  },
  harness: {
    title:"Đo thời gian khởi động trên đúng bản ứng dụng",
    brief:"Nhóm đặt mục tiêu khởi động dịch vụ trong 800 ms ở môi trường kiểm thử. Hai nhánh đang chạy cùng lúc, rất dễ lấy nhầm log.",
    method:"Cho agent quan sát ứng dụng thật, gắn số đo với phiên bản và tái hiện được điều kiện đo.",
    prompt:"Khởi động đúng bản ở checkout hiện tại trên cổng riêng. Đo từ lúc tạo tiến trình đến khi endpoint sẵn sàng trả 200. Đo năm lần khởi động lạnh, báo trung vị và từng số đo. Ghi SHA, môi trường và điều kiện cache.",
    steps:[
      [2,"Tách môi trường","Agent xác nhận tiến trình phục vụ đúng phiên bản, dùng cổng và thư mục log riêng. Ghi CPU, runtime và cách xóa cache thử nghiệm."],
      [4,"Tạo phép đo","Viết script của dự án khởi động, đo, dừng tiến trình và trả mã lỗi nếu vượt ngưỡng. Phân biệt timeout với kết quả chậm."],
      [6,"Gắn vào profile","Đăng ký script với tên startup. Chạy lại trên commit đã sửa và đối chiếu cùng tiêu chuẩn với bản gốc."]
    ],
    artifact:"Một mục trong profile.checks",
    sample:JSON.stringify({startup:["python3","scripts/measure_startup.py","--runs","5","--median-limit-ms","800"]},null,2),
    stop:"Script trong ví dụ do dự án cung cấp. Không kết luận cải thiện nếu chạy nhầm phiên bản hoặc dùng hai điều kiện cache khác nhau.",
    template:6
  },
  willison: {
    title:"Chứng minh sửa lỗi ghi trùng bằng ví dụ chạy lại được",
    brief:"Khi lưu lại cùng một nội dung, bộ đếm phiên bản vẫn tăng. Người duyệt cần chứng minh cả việc lưu lặp lẫn việc thay đổi dữ liệu thực sự.",
    method:"Viết ca tái hiện trước, so sánh đầu ra trên hai phiên bản và giữ một ví dụ để reviewer tự chạy.",
    prompt:"Tạo dữ liệu giả, ghi một hàng rồi ghi lại cùng giá trị và sau đó đổi giá trị. Ghi số phiên bản sau mỗi bước trên bản cũ và bản mới. Viết test hồi quy, gửi lệnh tái hiện cùng kết quả thật cho reviewer.",
    steps:[
      [4,"Tái hiện trước khi sửa","Ghi ba thao tác trên một cơ sở dữ liệu tạm và kiểm tra số phiên bản. Cô lập từng lần chạy để dữ liệu cũ không ảnh hưởng kết quả."],
      [5,"Rà lại phạm vi","Đọc diff để chắc chắn chỉ bỏ qua lần ghi giống hệt. Một cập nhật thực vẫn phải tạo phiên bản mới."],
      [6,"Cho người khác chạy lại","Commit test cùng mã sửa và đăng ký lệnh trong profile. Người duyệt có thể chạy lại từ dữ liệu ban đầu."]
    ],
    artifact:"Kỳ vọng để đưa vào test",
    sample:"Ghi A lần đầu     → phiên bản 1\nGhi lại A         → vẫn là 1\nĐổi A thành B     → phiên bản 2\n\nLệnh ví dụ nếu repo đã có test tương ứng\npython3 -m unittest tests.test_history",
    stop:"Nếu test chỉ chứng minh ghi trùng không tăng phiên bản, bổ sung trường hợp cập nhật thực trước khi đề nghị duyệt.",
    template:4
  },
  kubernetes: {
    title:"Quyết định phát hành khi tính năng trải qua nhiều PR",
    brief:"Một tính năng tìm kiếm cần thay đổi chỉ mục, API và giao diện. Hai PR đã merge nhưng chưa rõ chỉ mục mới đã sẵn sàng cho toàn bộ dữ liệu hay chưa.",
    method:"Theo dõi một tính năng xuyên suốt nhiều PR với hai mốc riêng cho phạm vi và mức sẵn sàng của mã.",
    prompt:"Lập bảng phụ thuộc cho ba PR, xác nhận mốc đã tích hợp và kế hoạch kiểm tra sau merge. Ghi chủ sở hữu, tín hiệu cần theo dõi, điều kiện dừng và thao tác khôi phục. Chỉ báo mức sẵn sàng, chưa deploy.",
    steps:[
      [3,"Chốt phạm vi","Người phụ trách xác định PR bắt buộc, cách dựng chỉ mục, tiêu chí sẵn sàng và cách tắt tính năng mà vẫn giữ dữ liệu."],
      [8,"Chốt mã","Agent kiểm tra SHA, CI và review của từng PR. Sau khi tích hợp, kiểm tra tìm kiếm từ giao diện và đối chiếu số kết quả."],
      [null,"Ra quyết định","Người vận hành kiểm tra độ phủ dữ liệu, mức lỗi, người trực và quyền phát hành trước khi bật cho nhóm thử."]
    ],
    artifact:"Bảng sẵn sàng minh họa",
    sample:"Chỉ mục   · đã merge · chờ hoàn thành lập chỉ mục\nAPI       · đã merge · chờ kiểm tra dữ liệu đầy đủ\nGiao diện · chờ duyệt\nQuyết định · hoãn bật tính năng\nKhôi phục · tắt cờ tìm kiếm mới và dùng luồng cũ",
    stop:"Một PR đạt gate không chứng minh toàn tính năng đã sẵn sàng. Giữ trạng thái chờ đến khi các phụ thuộc và quyền phát hành đều rõ.",
    template:5
  }
};
