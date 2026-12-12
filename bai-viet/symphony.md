# OpenAI Symphony

*Alex Kotliarskyi, Victor Zhu và Zach Brock · OpenAI* · [Mục lục](../README.md)

## Nhiều việc phụ thuộc nhau được giao theo thứ tự nào?

Đội Symphony quản lý công việc qua phiếu trên Linear. Mỗi phiếu có vùng làm việc riêng, có thể qua nhiều lượt chạy. Người phụ trách theo dõi kết quả cần giao và các quyết định đang chờ.

![Luồng minh họa một thay đổi có PR. Một phiếu nghiên cứu có thể kết thúc bằng báo cáo.](../docs/so-do/symphony.svg)

Luồng minh họa một thay đổi có PR. Một phiếu nghiên cứu có thể kết thúc bằng báo cáo.

### Ví dụ nâng cấp React

Nhóm cần chuyển sang Vite trước khi nâng cấp React. Họ ghi quan hệ phụ thuộc giữa hai phiếu. Symphony chỉ khởi động việc nâng cấp React sau khi việc chuyển sang Vite hoàn tất. Những việc độc lập có thể chạy đồng thời.

### Phiên sau đọc gì?

Trong workflow Elixir công khai, agent cập nhật cùng một ghi chú *Codex Workpad* trên phiếu. Ghi chú có máy, đường dẫn, mã commit, kế hoạch, tiêu chí chấp nhận và kết quả kiểm tra. Khi tiếp tục, agent đối chiếu ghi chú với nhánh và PR đang có.

### Dấu vết trong PR 127

PR phát hành bản dựng hằng đêm giải thích vì sao nhóm dùng lại quy trình dựng bản ổn định. Sao chép quy trình sẽ khiến hai bộ kiểm tra dễ lệch nhau. Kế hoạch còn ghi việc phải kiểm sau merge, gồm bốn bản dựng, bốn lượt kiểm tra khởi động và tám tệp phát hành.

## Nguồn đối chiếu

- [Cách đội OpenAI xây dựng Symphony](https://openai.com/index/open-source-codex-orchestration-symphony/)
- [WORKFLOW.md và mẫu Codex Workpad](https://github.com/openai/symphony/blob/main/elixir/WORKFLOW.md)
- [PR 127 về bản dựng hằng đêm](https://github.com/openai/symphony/pull/127)

<details>
<summary>Mã Mermaid của sơ đồ</summary>

```mermaid
flowchart TD
    goal["Kỹ sư nêu<br/>kết quả cần đạt"]
    plan["Agent nghiên cứu<br/>và lập kế hoạch"]
    approve{"Kế hoạch<br/>được duyệt?"}
    board["Ghi phiếu và<br/>quan hệ phụ thuộc"]
    dispatch["Symphony chọn việc<br/>đủ điều kiện chạy"]
    own["Mỗi việc có một<br/>workspace riêng"]
    act["Cập nhật Workpad,<br/>làm và chạy test"]
    review{"Người duyệt<br/>chấp nhận PR?"}
    merge["Merge và cập nhật<br/>trạng thái phiếu"]
    goal --> plan
    plan --> approve
    approve -->|Chỉnh lại| plan
    approve -->|Duyệt| board
    board --> dispatch
    dispatch --> own
    own --> act
    act --> review
    review -->|Cần sửa| act
    review -->|Chấp nhận| merge
```

</details>
