# Work Hub · Agent Harness

**[Mở tài liệu kỹ thuật](https://nguyenthong251.github.io/work-hub-docs/)**

Work Hub dùng chung một CLI cho nhiều repo. Agent đọc yêu cầu, xác định phạm vi, lập kế hoạch, viết mã, chạy thử và xử lý phản hồi. Harness kết nối các công việc đó với cấu hình dự án, kiểm tra trên commit và bằng chứng duyệt.

| Tài liệu | Nội dung |
| --- | --- |
| [Agent workflow](https://nguyenthong251.github.io/work-hub-docs/) | Sơ đồ 8 bước, trách nhiệm của agent và công cụ, đầu vào, đầu ra và điều kiện dừng. |
| [Kiến trúc harness](https://nguyenthong251.github.io/work-hub-docs/#kien-truc) | Quan hệ giữa hướng dẫn chung, repo, CLI và dữ liệu Git. |
| [Nhật ký chạy thử](https://nguyenthong251.github.io/work-hub-docs/#nhat-ky) | Một test lỗi, hai lần push và một quyết định chờ duyệt trên repo thử nghiệm. |
| [Điều phối và nối phiên](https://nguyenthong251.github.io/work-hub-docs/#dieu-phoi) | Chia phạm vi giữa các agent, tiếp quản thay đổi dở và lưu quyết định. |
| [CLI và trạng thái](https://nguyenthong251.github.io/work-hub-docs/#cli) | Các lệnh theo giai đoạn và cách đọc kết quả. |
| [Git hooks và GitHub](https://nguyenthong251.github.io/work-hub-docs/#github) | Hook dự án, gate Docker của Work Hub và GitHub App tùy chọn. |
| [Xử lý lỗi](https://nguyenthong251.github.io/work-hub-docs/#tinh-huong) | Chẩn đoán khi thiếu ngữ cảnh, thiếu tiêu chí, test lỗi hoặc push bị chặn. |
| [Mẫu và cấu hình](https://nguyenthong251.github.io/work-hub-docs/#mau) | Năm mẫu thực hành, [profile.json](https://nguyenthong251.github.io/work-hub-docs/#mau-6) và [delivery.json](https://nguyenthong251.github.io/work-hub-docs/#mau-7). |

## Kiểm tra quy trình trên máy

[Script minh họa](tools/run_example.py) tạo repo tạm, chạy CLI Work Hub và Git rồi đối chiếu với [9 sự kiện đã ghi](docs/trace.js). Cần Python 3.10+, Git và bản cài Work Hub tin cậy. Chạy từ gốc repo tài liệu.

```sh
python3 -B tools/run_example.py /path/to/work-hub/workhub.py
```

Bản ghi dùng bí danh B, H1, H2 cho các commit. Ví dụ dừng khi thiếu một lượt duyệt độc lập. Script chỉ push đến remote tạm trên máy, không tạo review hoặc merge. Muốn cập nhật bản ghi sau khi kiểm tra thay đổi của CLI, chạy cùng lệnh với `--write`.

## Tài liệu tham khảo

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

Mỗi [bài viết Markdown](bai-viet/) kèm sơ đồ SVG, mã Mermaid và nguồn gốc. Phần đối chiếu trên trang giúp phân biệt cách làm của tác giả với những gì Work Hub đã áp dụng.

## Bảo trì

GitHub Pages phục vụ thư mục [docs](docs/) trên nhánh `main`. Có thể mở `docs/index.html` ngoại tuyến. Nội dung kỹ thuật nằm trong `docs/guide.js` và `docs/operations.js`. Sau khi sửa bài tham khảo, tạo lại chỉ mục và kiểm tra.

```sh
python3 -B tools/build.py
python3 -B tools/build.py --check
node --check docs/app.js
node tools/check.js
```

Phông chữ Manrope đi kèm [giấy phép](docs/fonts/manrope-LICENSE.txt).
