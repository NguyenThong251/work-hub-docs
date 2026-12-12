# Mitchell Hashimoto

*Mitchell Hashimoto · Ghostty* · [Mục lục](../README.md)

## Một kỹ sư giữ thời gian tập trung khi giao việc nền ra sao?

Hashimoto mô tả cách ông thử nhiều nhịp làm việc rồi chọn thời điểm giao việc và xem kết quả. Ông dành thời gian tập trung cho vấn đề khó và giao những việc đã rõ cho agent.

![Hai nhánh buổi sáng diễn ra song song. Một nhánh là việc của kỹ sư, nhánh kia là việc của agent.](../docs/so-do/hashimoto.svg)

Hai nhánh buổi sáng diễn ra song song. Một nhánh là việc của kỹ sư, nhánh kia là việc của agent.

### Ba mươi phút cuối ngày

Ông dùng khoảng thời gian này để khởi động các lượt khảo sát, thử ý tưởng hoặc phân loại issue và PR. Với việc phân loại, kết quả cần nhận là một báo cáo để đọc vào sáng hôm sau. Ông giữ quyền trả lời người đóng góp.

### Buổi sáng và giờ làm việc sâu

Ông tự đọc báo cáo, chọn các việc agent có khả năng xử lý tốt và lần lượt giao cho một agent chạy nền. Trong lúc đó ông lập trình phần cần tập trung, tắt thông báo và xem kết quả vào lúc nghỉ tự nhiên.

### Khi agent lặp lại một lỗi

Nếu agent chọn sai lệnh, ông ghi lệnh đúng vào hướng dẫn của repo. Với việc cần phản hồi trực tiếp, ông bổ sung công cụ như script chụp màn hình hoặc chạy một nhóm test. File `AGENTS.md` của Ghostty có sẵn ví dụ về cách lọc test Zig.

## Nguồn đối chiếu

- [Bài viết của Mitchell Hashimoto](https://mitchellh.com/writing/my-ai-adoption-journey)
- [AGENTS.md trong Ghostty](https://github.com/ghostty-org/ghostty/blob/main/AGENTS.md)

<details>
<summary>Mã Mermaid của sơ đồ</summary>

```mermaid
flowchart TD
    prep["Cuối ngày<br/>Giao việc khảo sát"]
    night["Agent nghiên cứu,<br/>phân loại issue và PR"]
    morning["Sáng hôm sau<br/>Chọn việc ưu tiên"]
    one["Một agent làm nền<br/>việc đã rõ"]
    focus["Kỹ sư tập trung<br/>vào vấn đề khó"]
    review["Xem kết quả vào<br/>lúc nghỉ tự nhiên"]
    prep --> night
    night --> morning
    morning --> one
    morning --> focus
    one --> review
    focus --> review
```

</details>
