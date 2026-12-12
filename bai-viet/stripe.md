# Stripe Minions

*Alistair Gray · Stripe* · [Mục lục](../README.md)

## Khi nào kỹ sư tiếp quản một lần chạy CI bị lỗi?

Một kỹ sư giao việc cho Minion. Hệ thống chuẩn bị một môi trường riêng và đưa cho agent các hướng dẫn liên quan. Agent chọn cách sửa mã. Script phụ trách những bước có kết quả kiểm tra rõ ràng.

![Lỗi lint được xử lý tại máy phát triển. Giới hạn hai lượt áp dụng cho CI sau khi đẩy nhánh.](../docs/so-do/stripe.svg)

Lỗi lint được xử lý tại máy phát triển. Giới hạn hai lượt áp dụng cho CI sau khi đẩy nhánh.


### Một lượt làm việc bắt đầu ở đâu?

Kỹ sư có thể gửi yêu cầu từ Slack. Minion nhận một máy phát triển riêng (devbox), đọc các quy tắc áp dụng cho vùng mã sắp sửa và lấy dữ liệu từ những công cụ phù hợp với nhiệm vụ. Stripe gọi chuỗi bước được định nghĩa bằng mã này là *blueprint*.

### Điều gì xảy ra khi kiểm tra thất bại?

Trước khi đẩy nhánh, script chạy các kiểm tra lint để phát hiện lỗi có thể sửa ngay. Nếu hệ thống tích hợp liên tục (CI) báo lỗi ở lượt đầu, Minion áp dụng bản sửa có sẵn hoặc giao agent phân tích và sửa. Sau lượt CI thứ hai, kỹ sư nhận lại nhánh cùng kết quả. Một PR đã qua CI vẫn cần người duyệt.

### Vì sao dừng ở hai lượt?

Mỗi lượt CI toàn bộ đều tốn thời gian và tài nguyên. Nhóm cho rằng sau một lần sửa theo phản hồi, lợi ích của việc tiếp tục cho agent thử giảm dần. Đây là lựa chọn vận hành của Stripe trong hệ thống Minions.

## Nguồn đối chiếu

- [Trải nghiệm giao việc cho Minion](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents)
- [Blueprint, môi trường riêng và vòng chạy CI](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2)

<details>
<summary>Mã Mermaid của sơ đồ</summary>

```mermaid
flowchart TD
    request["Kỹ sư gửi<br/>yêu cầu"]
    env["Tạo môi trường<br/>riêng cho việc này"]
    info["Đọc hướng dẫn<br/>và dữ liệu liên quan"]
    code["Agent triển khai<br/>thay đổi"]
    lint["Script chạy lint"]
    ok{"Lint đạt?"}
    push["Đẩy nhánh<br/>và chạy CI"]
    ci{"Kết quả CI?"}
    review["Kỹ sư duyệt PR"]
    fix["Tự động sửa hoặc<br/>giao agent xử lý"]
    handoff["Kỹ sư tiếp quản lỗi"]
    request --> env
    env --> info
    info --> code
    code --> lint
    lint --> ok
    ok -->|Chưa đạt| code
    ok -->|Đạt| push
    push --> ci
    ci -->|Đạt| review
    ci -->|Lỗi lần đầu| fix
    fix -->|Kiểm lại| lint
    ci -->|Lỗi lần hai| handoff
```

</details>
