# Jeremy Lewi · Runme

*Jeremy Lewi · OpenAI* · [Mục lục](../README.md)

## Làm sao giữ lý do của một quyết định sau khi đóng chat?

Khi chạy lại một bài đánh giá mô hình, Jeremy Lewi mở notebook ghi mục tiêu. Codex xem lần chạy trước, lập kế hoạch ngay trong cùng tài liệu và chờ ông duyệt trước khi thực hiện.

![Một notebook nối mục tiêu với lệnh đã chạy, đầu ra, cách diễn giải và lý do lựa chọn.](../docs/so-do/lewi.svg)

Một notebook nối mục tiêu với lệnh đã chạy, đầu ra, cách diễn giải và lý do lựa chọn.

### Kỹ sư quyết định điều gì?

Lewi xem xét hệ thống đánh giá nào phù hợp và liệu tài nguyên sẵn có đã đủ hay chưa. Chẳng hạn, khi hết hạn mức cấp môi trường mới, ông có thể đề nghị dùng lại một môi trường phù hợp đã có.

### Nhật ký được viết trong lúc chạy

Codex ghi lệnh, đầu ra và cách đọc kết quả vào notebook. Cuối lượt, Lewi cùng Codex ghi thêm hướng đã thử nhưng thất bại, lý do chọn phương án hiện tại và điều nên làm khác ở lần sau.

### Lần tiếp theo tìm lại bằng cách nào?

Runme tạo thêm một tệp chỉ mục Markdown cho mỗi notebook. Trong cách dùng của Lewi, Google Drive lập chỉ mục cho tệp đó. Agent có thể tìm lần chạy trước theo nội dung rồi mở lại notebook để đọc chi tiết.

## Nguồn đối chiếu

- [Jeremy Lewi viết về quy trình đánh giá với Runme](https://developers.openai.com/blog/automating-repetitive-work-at-openai-with-codex)

<details>
<summary>Mã Mermaid của sơ đồ</summary>

```mermaid
flowchart TD
    p1["Ghi mục tiêu<br/>lần đánh giá mới"]
    p2["Đọc lần chạy trước<br/>và lập kế hoạch"]
    p3["Kỹ sư xem và<br/>duyệt phương án"]
    p4["Codex thực hiện,<br/>lưu lệnh và đầu ra"]
    p5["Diễn giải kết quả,<br/>ghi cả hướng thất bại"]
    p6["Lưu quyết định<br/>và lý do lựa chọn"]
    p1 --> p2
    p2 --> p3
    p3 --> p4
    p4 --> p5
    p5 --> p6
    p6 -->|Lần sau| p2
```

</details>
