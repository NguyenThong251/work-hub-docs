# GitHub Spec Kit

*Nhóm phát triển GitHub Spec Kit* · [Mục lục](../README.md)

## Từ một nhu cầu đến danh sách công việc có thể kiểm tra

Trong ví dụ của Spec Kit, người dùng muốn một ứng dụng sắp ảnh thành album theo ngày và xem trước từng album. Hành vi này được mô tả trước khi nhóm chọn công nghệ lưu trữ và chia việc.

![Luồng tối thiểu trong README của Spec Kit. Nhóm có thể bổ sung bước làm rõ yêu cầu hoặc rà tính nhất quán.](../docs/so-do/speckit.svg)

Luồng tối thiểu trong README của Spec Kit. Nhóm có thể bổ sung bước làm rõ yêu cầu hoặc rà tính nhất quán.

### Ba tài liệu trả lời ba câu hỏi

`spec.md` mô tả người dùng có thể làm gì. `plan.md` ghi cách thực hiện, ví dụ giữ ảnh trên máy và lưu thông tin mô tả trong SQLite. `tasks.md` phân rã kế hoạch thành các đầu việc có thể triển khai.

### Sau khi có mã chạy được

Trong luồng mẫu, bước `implement` tạo thay đổi và bước `converge` đối chiếu kết quả với đặc tả. Khi còn khác biệt, người triển khai tiếp tục sửa rồi kiểm lại. Nhóm có thể quay lại các tài liệu để làm rõ một yêu cầu còn mơ hồ.

### Tài liệu nào được giữ lại?

Spec Kit mô tả nhiều cách lưu tài liệu sau bàn giao. Chẳng hạn, một đội duy trì đặc tả tính năng và tạo lại kế hoạch khi cần. Một đội khác giữ nguyên bộ tài liệu của từng lần giao để có thể đối chiếu lịch sử.

## Nguồn đối chiếu

- [Ví dụ ứng dụng quản lý ảnh trong Spec Kit](https://github.com/github/spec-kit#spec-driven-development)
- [Các cách lưu đặc tả sau khi giao](https://github.github.com/spec-kit/how-to/persisting-specs.html)

<details>
<summary>Mã Mermaid của sơ đồ</summary>

```mermaid
flowchart TD
    principles["Thống nhất nguyên tắc<br/>của dự án"]
    spec["Viết đặc tả hành vi<br/>trong spec.md"]
    plan["Chọn cách triển khai<br/>trong plan.md"]
    tasks["Chia đầu việc<br/>trong tasks.md"]
    code["Triển khai và<br/>đối chiếu với đặc tả"]
    done["Đã đáp ứng đặc tả"]
    principles --> spec
    spec --> plan
    plan --> tasks
    tasks --> code
    code -->|Đạt| done
    code -->|Sửa tiếp| code
```

</details>
