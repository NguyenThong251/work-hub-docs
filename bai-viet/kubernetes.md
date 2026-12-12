# Kubernetes · KEP

*Cộng đồng Kubernetes* · [Mục lục](../README.md)

## Một cải tiến có nhiều PR được xét vào bản phát hành ra sao?

Kubernetes dùng đề xuất cải tiến (KEP) để mô tả tính năng, thiết kế, phạm vi và điều kiện chuyển giai đoạn. Một issue theo dõi gắn đề xuất với mốc phát hành mà nhóm hướng đến.

![Hai mốc kiểm tra của một cải tiến trong kỳ phát hành. Một số yêu cầu cụ thể thay đổi theo giai đoạn của tính năng.](../docs/so-do/kubernetes.svg)

Hai mốc kiểm tra của một cải tiến trong kỳ phát hành. Một số yêu cầu cụ thể thay đổi theo giai đoạn của tính năng.

### Mốc chốt danh sách cải tiến

Ở mốc Enhancements Freeze, nhóm theo dõi bản phát hành xem đề xuất đã có kế hoạch test, tiêu chí chuyển giai đoạn và đánh giá mức sẵn sàng vận hành hay chưa. Cải tiến còn thiếu điều kiện có thể phải dời sang kỳ sau.

### Mốc chốt mã nguồn

Ở Code Freeze, nhóm đối chiếu với những PR thuộc cải tiến đó. Các thay đổi mã cần thiết phải được triển khai, review và merge. Nhóm phát hành trao đổi với tác giả KEP để xác định đủ những PR cần theo dõi.

### Câu hỏi dành cho người vận hành

Mẫu KEP yêu cầu tác giả xem xét cách bật hoặc tắt tính năng, tín hiệu cho biết việc triển khai đang gặp vấn đề và khả năng quay về trạng thái trước đó. Lịch sử triển khai lưu dấu các mốc đã thực hiện.

## Nguồn đối chiếu

- [Mẫu KEP và danh sách kiểm tra](https://github.com/kubernetes/enhancements/blob/master/keps/NNNN-kep-template/README.md)
- [Nhóm phát hành giải thích hai mốc kiểm tra](https://www.kubernetes.dev/blog/2022/08/11/enhancing-kubernetes-one-kep-at-a-time/)

<details>
<summary>Mã Mermaid của sơ đồ</summary>

```mermaid
flowchart TD
    p1["Soạn đề xuất<br/>cải tiến KEP"]
    p2["Gắn issue với mốc<br/>phát hành dự kiến"]
    p3["Duyệt thiết kế, test<br/>và khả năng vận hành"]
    p4["Chốt danh sách<br/>cải tiến của bản phát hành"]
    p5["Triển khai, review và<br/>gộp các PR liên quan"]
    p6["Đối chiếu các PR<br/>ở mốc chốt mã nguồn"]
    p1 --> p2
    p2 --> p3
    p3 --> p4
    p4 --> p5
    p5 --> p6
```

</details>
