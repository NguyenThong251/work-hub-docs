# OpenAI · Harness engineering

*Ryan Lopopolo · OpenAI* · [Mục lục](../README.md)

## Agent lấy bằng chứng về hành vi thật của ứng dụng ở đâu?

Trong dự án nội bộ mà Ryan Lopopolo mô tả, mỗi Git worktree có thể khởi động một bản ứng dụng riêng. Agent thao tác trên giao diện và xem log, số đo và dấu vết thực thi của chính bản đang kiểm.

![Sơ đồ tóm tắt vòng tái hiện, sửa và review của dự án thử nghiệm được tác giả mô tả.](../docs/so-do/harness.svg)

Sơ đồ tóm tắt vòng tái hiện, sửa và review của dự án thử nghiệm được tác giả mô tả.

### Từ yêu cầu đến phép đo

Tác giả đưa ra một ví dụ về mục tiêu có thể thử trực tiếp, đưa thời gian khởi động dịch vụ xuống dưới 800 mili giây. Đây là ví dụ về cách giao yêu cầu. Số đo thực tế phải đến từ lần chạy ứng dụng.

### Điều gì giúp phân biệt lỗi giữa nhiều bản chạy?

Công cụ trình duyệt cho phép agent đọc cấu trúc trang, chụp màn hình và thao tác trên giao diện. Mỗi worktree có hệ thống quan sát riêng, nên log và số đo thuộc đúng lần thử thay đổi đó.

### Review diễn ra khi nào?

Codex tự kiểm tra bản sửa ở máy phát triển, yêu cầu các agent khác xem những phần cụ thể rồi xử lý phản hồi. Khi một loại lỗi thường xuyên lọt qua, kỹ sư bổ sung khả năng quan sát, công cụ hoặc kiểm tra tự động thích hợp.

## Nguồn đối chiếu

- [Ryan Lopopolo kể lại quá trình xây dựng môi trường cho agent](https://openai.com/index/harness-engineering/)

<details>
<summary>Mã Mermaid của sơ đồ</summary>

```mermaid
flowchart TD
    goal["Đặt mục tiêu<br/>đo được"]
    launch["Chạy ứng dụng<br/>trong worktree riêng"]
    observe["Tái hiện vấn đề bằng<br/>trình duyệt và log"]
    code["Agent sửa mã<br/>và kiểm tra lại"]
    review{"Review còn<br/>phát hiện lỗi?"}
    ready["PR sẵn sàng<br/>để tích hợp"]
    goal --> launch
    launch --> observe
    observe --> code
    code --> review
    review -->|Hết lỗi| ready
    review -->|Sửa theo phản hồi| code
```

</details>
