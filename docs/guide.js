// Các tình huống và ví dụ thực hành do người biên soạn đề xuất.
const stages = [
  {
    title:"Chốt yêu cầu", owner:"Người giao việc", icon:"target",
    question:"Người dùng cần làm được gì?",
    action:"Viết một hành vi quan sát được, một trường hợp biên và phần nằm ngoài phạm vi. Thống nhất cách kiểm tra với người thực hiện trước khi chia việc.",
    output:"Phiếu giao việc có tiêu chí chấp nhận. Nếu hai người hiểu khác nhau về kết quả mong đợi, làm rõ ngay ở bước này.",
    example:"Nhân viên lọc đơn hàng theo ngày và tải tệp CSV. Tệp phải chứa đúng các đơn khớp bộ lọc, kể cả ở trang sau. Nếu không có đơn, tệp chỉ có dòng tiêu đề. Chưa hỗ trợ Excel.",
    refs:["speckit","hashimoto"], template:0
  },
  {
    title:"Chia việc", owner:"Người điều phối", icon:"split",
    question:"Việc nào có thể chạy song song?",
    action:"Vẽ quan hệ phụ thuộc. Chỉ định một người chịu trách nhiệm cho mỗi đầu ra và tách vùng làm việc của các nhánh chạy đồng thời. Chốt nơi tích hợp trước khi bắt đầu.",
    output:"Danh sách việc có đầu vào, chủ sở hữu và điều kiện mở khóa. Khi thay đổi giao diện dùng chung, báo cho các nhánh phụ thuộc.",
    example:"Chốt tên cột và tham số lọc trước. Sau đó một nhánh viết API, một nhánh làm nút tải bằng dữ liệu mẫu. Chỉ kiểm thử xuyên suốt khi cả hai dùng cùng hợp đồng dữ liệu.",
    refs:["symphony","hashimoto"], template:1
  },
  {
    title:"Triển khai", owner:"Kỹ sư & agent", icon:"code",
    question:"Phiên làm việc này nên hoàn thành phần nào?",
    action:"Đọc yêu cầu, quy tắc repo, trạng thái Git và ghi chú gần nhất. Chạy thử luồng hiện có. Chọn một phần nhỏ, viết kiểm thử và sửa mã trong phạm vi được giao.",
    output:"Một thay đổi có thể kiểm tra riêng. Nếu phải dừng, lưu commit hoặc vị trí phần việc dở cùng bước tái hiện và việc tiếp theo.",
    example:"Agent phụ trách API dựng dữ liệu 23 đơn, mỗi trang 10 đơn. Agent xác nhận lỗi chỉ xuất 10 dòng, sau đó sửa cách truy vấn để lấy đủ các đơn khớp điều kiện.",
    refs:["anthropic","lewi"], template:2
  },
  {
    title:"Kiểm chứng", owner:"Agent & CI", icon:"check",
    question:"Có thể tái hiện kết quả trên đúng phiên bản không?",
    action:"Chạy lại ca lỗi, test hồi quy và luồng người dùng trên phiên bản cần duyệt. Ghi lệnh, mã commit, kết quả mong đợi và thực tế. Phân biệt lỗi sản phẩm với lỗi môi trường.",
    output:"Bằng chứng có thể chạy lại. Nếu kiểm tra sai, trả về bước triển khai. Nếu vượt giới hạn thử lại đã thống nhất, chuyển cho kỹ sư kèm log.",
    example:"So sánh tập mã đơn trong tệp với 23 mã mong đợi. Thử thêm bộ lọc không có kết quả, tên có dấu và trường chứa dấu phẩy. Ghi lại phiên bản đã thử.",
    refs:["harness","willison","stripe"], template:3
  },
  {
    title:"Duyệt và gộp", owner:"Người duyệt", icon:"merge",
    question:"Bản sắp gộp có đúng là bản đã kiểm tra?",
    action:"Đọc diff, đối chiếu tiêu chí với bằng chứng và kiểm tra phản hồi trên PR. Xác nhận nhánh đích, commit mới nhất, CI và lượt duyệt mà repo yêu cầu trước khi gộp.",
    output:"Commit trên nhánh đích và kết quả kiểm tra sau khi gộp. Nếu có sửa đổi mới, kiểm lại phạm vi bị ảnh hưởng và lấy lượt duyệt cần thiết.",
    example:"Người duyệt phát hiện nút tải bỏ mất ngày kết thúc. Trả lại nhánh giao diện, bổ sung ca kiểm tra, chạy lại toàn luồng rồi đối chiếu commit trên nhánh đích.",
    refs:["stripe","willison","symphony"], template:3
  },
  {
    title:"Phát hành", owner:"Người vận hành", icon:"flag",
    question:"Khi nào có thể bật tính năng cho người dùng?",
    action:"Kiểm tra đủ các thay đổi liên quan, quyền phát hành và phương án khôi phục. Chọn nhóm thử, tín hiệu quan sát và người có quyền quyết định dừng.",
    output:"Biên bản phát hành ghi phiên bản, thời điểm, kết quả kiểm tra thực tế và cách quay lại. Ghi nhận riêng trường hợp đã gộp nhưng chưa triển khai.",
    example:"Bật xuất CSV cho nhóm thử. Đối chiếu số đơn và thời gian tạo tệp. Nếu xuất sai dữ liệu, tắt tính năng, giữ bằng chứng và giao lại ca lỗi cho người phụ trách.",
    refs:["kubernetes","harness"], template:4
  }
];

const situations = [
  ["Yêu cầu còn mơ hồ", "Chốt một ví dụ đầu vào và đầu ra. Tách mô tả hành vi khỏi lựa chọn kỹ thuật, rồi viết từng việc kèm cách thử.", "Khi chưa thống nhất cách nhận biết kết quả đúng, giữ việc ở bước làm rõ.", ["speckit","hashimoto"],0],
  ["Nhiều agent cùng làm", "Chia theo đầu ra, chỉ rõ tài liệu hoặc API mỗi việc cần. Tách nhánh và giới hạn vùng file được sửa. Cho chạy song song các việc không chờ nhau.", "Khi hai nhánh sửa chung một hợp đồng, dừng nhánh phụ thuộc và chọn một người chốt hợp đồng.", ["symphony","hashimoto"],1],
  ["Đổi phiên, thiếu ngữ cảnh", "Mở ghi chú gần nhất, đối chiếu commit và diff thực tế. Chạy thử chức năng nền rồi chọn đúng một việc còn dở.", "Nếu ghi chú lệch với mã hiện tại, tái hiện lại và sửa ghi chú trước khi tiếp tục.", ["anthropic","lewi"],2],
  ["CI lỗi lặp lại", "Đọc lỗi đầu tiên, đối chiếu với lần chạy gần nhất và thử tái hiện tại máy. Ghi lại giả thuyết trước mỗi lần sửa.", "Dừng khi đạt giới hạn thử đã thống nhất hoặc khi cần thêm quyền. Chuyển log, phiên bản và những cách đã thử cho kỹ sư.", ["stripe","harness"],3],
  ["Đã sửa nhưng khó chứng minh", "Tạo ví dụ nhỏ nhất làm lộ lỗi. Chạy trên bản cũ và bản mới với cùng dữ liệu, lưu đầu ra rồi thêm test hồi quy.", "Nếu người khác chưa thể chạy lại, bổ sung dữ liệu, phiên bản và lệnh còn thiếu trước khi xin duyệt.", ["willison","harness","lewi"],3],
  ["Một tính năng trải qua nhiều PR", "Lập danh sách các PR bắt buộc, chủ sở hữu và thứ tự gộp. Kiểm tra toàn luồng ở phiên bản tích hợp và chuẩn bị cách khôi phục.", "Hoãn phát hành nếu còn thiếu PR bắt buộc hoặc chưa xác định được người ra quyết định khi có sự cố.", ["kubernetes","symphony"],4]
];

const forms = [
  ["Phiếu giao việc","target","Làm rõ đầu ra trước khi chọn cách triển khai.",[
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
  ["Kế hoạch phát hành","flag","Tách quyết định gộp mã khỏi quyết định đưa vào sử dụng.",[
    "Phiên bản / môi trường / người phụ trách","Danh sách PR và trạng thái tích hợp","Điều kiện cho phép phát hành","Cách bật và nhóm người dùng thử","Tín hiệu cần theo dõi và giới hạn dừng","Cách tắt tính năng hoặc khôi phục","Ai quyết định tiếp tục hay dừng","Kết quả sau phát hành và việc cần theo dõi"
  ]]
];

const applyTo = {
  stripe:["Chốt trước số lần cho phép tự sửa lỗi CI. Khi chuyển cho kỹ sư, giữ lại log đầu tiên và từng bản sửa đã thử. Hai lượt là lựa chọn của Stripe trong ví dụ này.",3],
  symphony:["Gắn điều kiện bắt đầu cho mỗi việc đang chờ. Khi một nhánh hoàn tất, kiểm tra đầu ra mà nhánh kế tiếp sẽ dùng trước khi mở khóa.",1],
  hashimoto:["Giao cho agent một việc có đầu ra đọc được, chẳng hạn báo cáo ba lỗi thường gặp. Đặt trước thời điểm xem kết quả và những hành động cần người quyết định.",1],
  lewi:["Ghi lệnh, kết quả và lý do lựa chọn vào cùng một tài liệu. Thêm một dòng cho hướng thất bại để phiên sau biết vì sao không nên thử lại.",2],
  anthropic:["Trước khi đóng phiên, ghi cách khởi động, commit và luồng còn lỗi. Phiên kế tiếp chạy lại một ca cơ bản rồi chọn một hành vi chưa đạt để hoàn thành.",2],
  speckit:["Thử viết đặc tả sao cho vẫn đúng khi thay thư viện. Đưa tên công nghệ vào kế hoạch, rồi tách việc triển khai theo tiêu chí có thể kiểm chứng.",0],
  harness:["Dùng cùng dữ liệu và điều kiện chạy khi so sánh trước và sau. Gắn ảnh hoặc log với phiên bản thực sự đang chạy để tránh lẫn giữa các nhánh.",3],
  willison:["Lưu một lệnh tái hiện ngắn, dữ liệu mẫu và hai đầu ra. Nhờ người khác chạy lại trên môi trường sạch trước khi kết luận lỗi đã được sửa.",3],
  kubernetes:["Tạo một mục theo dõi cho toàn tính năng. Tại mốc chốt phạm vi, kiểm kế hoạch. Tại mốc chốt mã, đối chiếu từng PR và thử phương án khôi phục.",5]
};
