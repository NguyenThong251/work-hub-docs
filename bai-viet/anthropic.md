# Anthropic · Agent dài hạn

*Nhóm kỹ thuật Anthropic* · [Mục lục](../README.md)

## Phiên mới kiểm tra trạng thái bàn giao bằng cách nào?

Trong thử nghiệm xây ứng dụng qua nhiều phiên, nhóm quan sát hai lỗi phổ biến. Agent có thể sửa quá nhiều thứ cùng lúc và dừng giữa chừng, hoặc nhìn thấy vài chức năng hoạt động rồi tuyên bố cả ứng dụng đã xong.

![Phiên khởi tạo chuẩn bị công cụ một lần. Các phiên sau lặp lại chu kỳ nhận việc, kiểm thử và bàn giao.](../docs/so-do/anthropic.svg)

Phiên khởi tạo chuẩn bị công cụ một lần. Các phiên sau lặp lại chu kỳ nhận việc, kiểm thử và bàn giao.

### Phiên đầu để lại những gì?

Agent tạo script khởi động `init.sh`, nhật ký `claude-progress.txt`, commit đầu tiên và danh sách hành vi cần kiểm thử. Ban đầu mỗi tính năng trong danh sách đều ở trạng thái chưa đạt.

### Một lượt tiếp quản

Agent đọc nhật ký cùng lịch sử Git, xem các tính năng chưa đạt và thử luồng cơ bản trên máy chủ phát triển. Trong ví dụ ứng dụng chat, bước này giúp xác nhận ứng dụng vẫn gửi được tin nhắn trước khi tiếp tục tính năng khác.

### Bằng chứng cuối phiên

Agent tập trung vào một tính năng và dùng trình duyệt để thử như người dùng. Kết quả kiểm chứng quyết định trạng thái của tính năng. Commit và ghi chú tiến độ giúp phiên sau biết thay đổi nào đã được thực hiện và phần nào còn dở.

## Nguồn đối chiếu

- [Thử nghiệm dài hạn của Anthropic và bảng tổng hợp các lỗi](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents)

<details>
<summary>Mã Mermaid của sơ đồ</summary>

```mermaid
flowchart TD
    init["Phiên đầu chuẩn bị<br/>môi trường và Git"]
    features["Liệt kê tính năng<br/>và cách kiểm tra"]
    history["Phiên mới đọc nhật ký<br/>và commit gần nhất"]
    smoke["Khởi động ứng dụng,<br/>thử luồng cơ bản"]
    feature["Làm một tính năng,<br/>thử trên trình duyệt"]
    commit["Ghi kết quả kiểm thử,<br/>commit và bàn giao"]
    init --> features
    features --> history
    history --> smoke
    smoke --> feature
    feature --> commit
    commit -->|Phiên kế tiếp| history
```

</details>
