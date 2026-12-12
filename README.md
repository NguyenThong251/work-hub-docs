# Work Hub · Agent Harness

**[Mở tài liệu kỹ thuật](https://nguyenthong251.github.io/work-hub-docs/)**

Bạn có thể dùng [9 tình huống áp dụng](https://nguyenthong251.github.io/work-hub-docs/#ap-dung) để giao việc cho agent trong dự án của mình. Mỗi bài có yêu cầu mẫu, quyết định của kỹ sư, đầu ra cần kiểm tra và điều kiện dừng. Các tình huống dùng dữ liệu giả định, kèm liên kết đến bài gốc và các bước tương ứng trong Work Hub.

| Tài liệu | Nội dung |
| --- | --- |
| [Agent workflow](https://nguyenthong251.github.io/work-hub-docs/) | Sơ đồ 8 bước, trách nhiệm của agent và công cụ, đầu vào, đầu ra và điều kiện dừng. |
| [Kiến trúc harness](https://nguyenthong251.github.io/work-hub-docs/#kien-truc) | Quan hệ giữa hướng dẫn chung, repo, CLI và dữ liệu Git. |
| [Tình huống áp dụng](https://nguyenthong251.github.io/work-hub-docs/#ap-dung) | Giao việc nền, phối hợp nhiều agent, khôi phục ngữ cảnh và quản lý phát hành. |
| [CI gate trước khi merge](https://nguyenthong251.github.io/work-hub-docs/#ci-gate) | Phân biệt verify, pre-push, gate cục bộ, CI trên PR và quy tắc bảo vệ nhánh. |
| [Điều phối và nối phiên](https://nguyenthong251.github.io/work-hub-docs/#dieu-phoi) | Chia phạm vi giữa các agent, tiếp quản thay đổi dở và lưu quyết định. |
| [CLI và trạng thái](https://nguyenthong251.github.io/work-hub-docs/#cli) | Các lệnh theo giai đoạn và cách đọc kết quả. |
| [Git hooks và GitHub](https://nguyenthong251.github.io/work-hub-docs/#github) | Hook dự án, gate Docker của Work Hub và GitHub App tùy chọn. |
| [Xử lý lỗi](https://nguyenthong251.github.io/work-hub-docs/#tinh-huong) | Chẩn đoán khi thiếu ngữ cảnh, thiếu tiêu chí, test lỗi hoặc push bị chặn. |
| [Mẫu và cấu hình](https://nguyenthong251.github.io/work-hub-docs/#mau) | Năm mẫu thực hành, [profile.json](https://nguyenthong251.github.io/work-hub-docs/#mau-6) và [delivery.json](https://nguyenthong251.github.io/work-hub-docs/#mau-7). |

## Từ kinh nghiệm kỹ sư đến cách áp dụng

| Nhóm | Bài tham khảo | Thực hành với Work Hub |
| --- | --- | --- |
| Điều phối | [Stripe Minions](https://nguyenthong251.github.io/work-hub-docs/#bai-stripe) | [Giới hạn số lần agent tự sửa khi CI lỗi](https://nguyenthong251.github.io/work-hub-docs/#case-stripe) |
| Điều phối | [OpenAI Symphony](https://nguyenthong251.github.io/work-hub-docs/#bai-symphony) | [Chia việc nâng cấp giao diện cho ba agent](https://nguyenthong251.github.io/work-hub-docs/#case-symphony) |
| Điều phối | [Mitchell Hashimoto](https://nguyenthong251.github.io/work-hub-docs/#bai-hashimoto) | [Giao cho agent phân loại issue khi kỹ sư cần tập trung](https://nguyenthong251.github.io/work-hub-docs/#case-hashimoto) |
| Bàn giao | [Jeremy Lewi · Runme](https://nguyenthong251.github.io/work-hub-docs/#bai-lewi) | [Giữ lý do chọn cách xử lý dữ liệu giữa các phiên](https://nguyenthong251.github.io/work-hub-docs/#case-lewi) |
| Bàn giao | [Anthropic](https://nguyenthong251.github.io/work-hub-docs/#bai-anthropic) | [Tiếp quản tính năng còn dở sau khi đổi phiên](https://nguyenthong251.github.io/work-hub-docs/#case-anthropic) |
| Bàn giao | [GitHub Spec Kit](https://nguyenthong251.github.io/work-hub-docs/#bai-speckit) | [Từ yêu cầu giảm giá đến tiêu chí tự kiểm tra](https://nguyenthong251.github.io/work-hub-docs/#case-speckit) |
| Kiểm chứng | [OpenAI · Harness engineering](https://nguyenthong251.github.io/work-hub-docs/#bai-harness) | [Đo thời gian khởi động trên đúng bản ứng dụng](https://nguyenthong251.github.io/work-hub-docs/#case-harness) |
| Kiểm chứng | [Simon Willison · Showboat](https://nguyenthong251.github.io/work-hub-docs/#bai-willison) | [Chứng minh sửa lỗi ghi trùng bằng ví dụ chạy lại được](https://nguyenthong251.github.io/work-hub-docs/#case-willison) |
| Phát hành | [Kubernetes · KEP](https://nguyenthong251.github.io/work-hub-docs/#bai-kubernetes) | [Quyết định phát hành khi tính năng trải qua nhiều PR](https://nguyenthong251.github.io/work-hub-docs/#case-kubernetes) |

Mỗi [bài viết Markdown](bai-viet/) kèm sơ đồ SVG, mã Mermaid và nguồn gốc. Phần đối chiếu trên trang giúp phân biệt cách làm của tác giả với những gì Work Hub đã áp dụng.

## Bảo trì

GitHub Pages phục vụ thư mục [docs](docs/) trên nhánh `main`. Có thể mở `docs/index.html` ngoại tuyến. Nội dung kỹ thuật nằm trong `docs/guide.js` và `docs/operations.js`. Các tình huống nằm trong [docs/practice.js](docs/practice.js). Sau khi sửa bài tham khảo, tạo lại chỉ mục và kiểm tra.

```sh
python3 -B tools/build.py
python3 -B tools/build.py --check
node --check docs/app.js
node tools/check.js
```

Nếu đã cài Work Hub, chạy thêm `python3 -B tools/test_workflow.py /path/to/work-hub/workhub.py` để kiểm tra hook trong repo Git tạm trên máy.

Phông chữ Manrope đi kèm [giấy phép](docs/fonts/manrope-LICENSE.txt).
