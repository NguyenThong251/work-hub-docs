## Work Hub · Bắt đầu mỗi phiên

1. Từ gốc repo, đọc `git config --local --get workhub.cli`. Xác nhận đường dẫn thuộc bản Work Hub tin cậy trên máy trước khi dùng. Nếu thiếu hoặc không chắc, yêu cầu đường dẫn tin cậy và báo phần chưa xác minh.
2. Đặt `cli` bằng đường dẫn đã xác nhận. Chạy `python3 -B "$cli" onboard --path .` và đọc luật chung, quy trình, `.workhub/profile.json` và `.workhub/delivery.json` nếu có.
3. Đọc hướng dẫn riêng, xem `git status` và diff. Đối chiếu mục tiêu với yêu cầu hiện tại, xác định nhánh đích và tiêu chí trước khi sửa. Giữ nguyên công việc ngoài phạm vi.
