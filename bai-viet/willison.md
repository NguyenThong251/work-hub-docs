# Simon Willison · Showboat

*Simon Willison · sqlite-chronicle* · [Mục lục](../README.md)

## Một bản sửa lỗi được chứng minh bằng ví dụ chạy lại ra sao?

Trong sqlite-chronicle, lệnh `INSERT OR REPLACE` của SQLite có thể làm sai lịch sử thay đổi của bản ghi. Simon Willison công khai cả yêu cầu gửi cho agent, PR đã merge và tài liệu demo.

![Đường đi từ issue 20 đến PR 21 của sqlite-chronicle. Tài liệu demo nằm tại một commit xác định.](../docs/so-do/willison.svg)

Đường đi từ issue 20 đến PR 21 của sqlite-chronicle. Tài liệu demo nằm tại một commit xác định.

### Đặt lại đúng câu hỏi

Trong phần mô tả PR, Willison yêu cầu agent xác minh hành vi cũ, xem đã có test liên quan hay chưa rồi áp dụng phương án sửa theo cách viết test thất bại trước, sửa để test đạt sau.

### Một tình huống người đọc có thể kiểm lại

Khi thay thế một hàng bằng chính các giá trị cũ, số phiên bản của hàng đó phải giữ nguyên. Khi dữ liệu thực sự thay đổi, thư viện phải ghi nhận lần cập nhật. Bản demo đặt các lệnh và đầu ra cạnh nhau để người đọc so sánh.

### Showboat ghi nhận bằng chứng

Lệnh `exec` của Showboat thực thi câu lệnh và đưa đầu ra vào tài liệu Markdown. Các bước có thể được chạy lại để đối chiếu. Willison cũng ghi nhận rằng agent đôi khi sửa trực tiếp bản Markdown, nên khả năng tái chạy có giá trị đặc biệt khi rà soát.

## Nguồn đối chiếu

- [Issue 20](https://github.com/simonw/sqlite-chronicle/issues/20)
- [PR 21 và yêu cầu ban đầu](https://github.com/simonw/sqlite-chronicle/pull/21)
- [Demo tại commit 51a3758](https://github.com/simonw/sqlite-chronicle/blob/51a3758ba9b9a1f727b03c61db8b083b47a6e526/examples/insert-or-replace.md)
- [Willison giới thiệu Showboat](https://simonwillison.net/2026/Feb/10/showboat-and-rodney/)

<details>
<summary>Mã Mermaid của sơ đồ</summary>

```mermaid
flowchart TD
    p1["Ghi nhận lỗi trong<br/>issue 20"]
    p2["Tái hiện lỗi và<br/>xem test hiện có"]
    p3["Viết test thất bại<br/>trên bản cũ"]
    p4["Sửa mã và chạy lại<br/>để test đạt"]
    p5["Chạy thử các tình huống<br/>với Showboat"]
    p6["Đính kèm bản demo<br/>và duyệt PR 21"]
    p1 --> p2
    p2 --> p3
    p3 --> p4
    p4 --> p5
    p5 --> p6
```

</details>
