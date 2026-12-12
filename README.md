# Ngôi nhà chung · Sổ tay điều phối công việc cùng agent

**[Mở sổ tay trên GitHub Pages](https://nguyenthong251.github.io/work-hub-docs/)**

Theo dõi một tính năng từ lúc nhận yêu cầu đến khi phát hành. Mỗi bước có người phụ trách, tiêu chí để chuyển tiếp và ví dụ về cách xuất danh sách đơn hàng thành tệp CSV.

| Muốn tra cứu | Mở trực tiếp |
| --- | --- |
| Xem ai phụ trách ở từng bước | [Sơ đồ 6 bước](https://nguyenthong251.github.io/work-hub-docs/) · [Đọc liên tục](https://nguyenthong251.github.io/work-hub-docs/#danh-sach) |
| Chọn cách xử lý khi bị vướng | [6 tình huống thực hành](https://nguyenthong251.github.io/work-hub-docs/#tinh-huong) |
| Chuẩn bị đầu việc hoặc ghi bằng chứng | [5 mẫu sao chép được](https://nguyenthong251.github.io/work-hub-docs/#mau) |
| Tiếp tục sau khi đổi phiên | [Hướng dẫn của Anthropic](https://nguyenthong251.github.io/work-hub-docs/#bai-anthropic) · [Mẫu bàn giao](https://nguyenthong251.github.io/work-hub-docs/#mau-3) |

Nhấn **Ctrl K** hoặc **⌘ K** để tìm theo từ khóa. Chọn sơ đồ trong từng bài để phóng to. Nút in mở hộp thoại in hoặc lưu PDF.

## Chín cách làm việc của kỹ sư

| Nhóm | Bài đọc | Câu hỏi |
| --- | --- | --- |
| Điều phối | [Stripe Minions](https://nguyenthong251.github.io/work-hub-docs/#bai-stripe) | Khi nào kỹ sư tiếp quản một lần chạy CI bị lỗi? |
| Điều phối | [OpenAI Symphony](https://nguyenthong251.github.io/work-hub-docs/#bai-symphony) | Việc nào cần chờ, việc nào có thể làm song song? |
| Điều phối | [Mitchell Hashimoto](https://nguyenthong251.github.io/work-hub-docs/#bai-hashimoto) | Giao việc nền thế nào để giữ thời gian tập trung? |
| Bàn giao | [Jeremy Lewi · Runme](https://nguyenthong251.github.io/work-hub-docs/#bai-lewi) | Lưu lý do quyết định ở đâu sau khi đóng chat? |
| Bàn giao | [Anthropic](https://nguyenthong251.github.io/work-hub-docs/#bai-anthropic) | Phiên mới kiểm tra lại trạng thái thế nào? |
| Bàn giao | [GitHub Spec Kit](https://nguyenthong251.github.io/work-hub-docs/#bai-speckit) | Chuyển nhu cầu thành đầu việc kiểm tra được ra sao? |
| Kiểm chứng | [OpenAI · Harness engineering](https://nguyenthong251.github.io/work-hub-docs/#bai-harness) | Làm sao biết phiên bản đang chạy thực sự hoạt động? |
| Kiểm chứng | [Simon Willison · Showboat](https://nguyenthong251.github.io/work-hub-docs/#bai-willison) | Làm thế nào để người khác kiểm lại một bản sửa lỗi? |
| Phát hành | [Kubernetes · KEP](https://nguyenthong251.github.io/work-hub-docs/#bai-kubernetes) | Khi nào một tính năng gồm nhiều PR đã sẵn sàng? |

Mỗi [bài viết Markdown](bai-viet/) kèm sơ đồ SVG, mã Mermaid và liên kết đến nguồn gốc. Các phần gợi ý áp dụng và ví dụ CSV do người biên soạn tổng hợp. Hãy đối chiếu với quy định của dự án trước khi áp dụng.

## Bảo trì tài liệu

GitHub Pages phục vụ thư mục [docs](docs/) trên nhánh `main`. Mở `docs/index.html` để đọc ngoại tuyến. Khi sửa nội dung trong `bai-viet/`, cập nhật cả sơ đồ trong `docs/so-do/` nếu luồng thay đổi. Các ví dụ và mẫu nằm trong `docs/guide.js`.

```sh
python3 -B tools/build.py
python3 -B tools/build.py --check
node --check docs/app.js
node --check docs/guide.js
```

Sổ tay dùng Manrope và Newsreader. Giấy phép của từng phông chữ nằm trong [docs/fonts](docs/fonts/).
