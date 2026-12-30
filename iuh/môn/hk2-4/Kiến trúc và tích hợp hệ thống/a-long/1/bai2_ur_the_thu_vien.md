# Bài 2 — Bảng User Needs (UR) cho đoạn Quản lý Thẻ Thư viện (Case 1)

tham khảo bạn tốt nhất theo thầy 
![1798640155157](image/bai2_ur_the_thu_vien/1798640155157.png)![1798640173405](image/bai2_ur_the_thu_vien/1798640173405.png)![1798640214827](image/bai2_ur_the_thu_vien/1798640214827.png)![1798640407341](image/bai2_ur_the_thu_vien/1798640407341.png)

- **Môn học:** Kiến trúc và tích hợp hệ thống (`hk2-4`) — Tuần 1
- **Quy ước áp dụng:** `../01_TEMPLATE_USER_NEEDS_GK_CK.md` (Slide 63) & `../00_LUU_Y_THEO_Y_THAY.md`
- **Lưu ý tuyệt đối theo ý thầy:** Ngoài tiêu đề cột `Stakeholders`, mọi nội dung/mô tả đều viết tiếng Việt; phần mô tả phải tự diễn đạt lại (không copy nguyên văn từ đề).
- **Cập nhật đề (30/12/2026):** Đã bổ sung đầy đủ đoạn đề (bao gồm vế cuối *"loại bỏ khỏi thư viện hệ thống cho phép xóa thẻ thư viện."*).

> **Đoạn đề áp dụng:**
> *. Sinh Viên của trường muốn mượn sách của thư viện thì trước tiên phải đăng ký làm thẻ thư viện theo lớp, thông tin về thẻ thư viện gồm (Mã độc giả, họ tên, lớp, ngày sinh, giới tính), khi đó thủ thư thực hiện nhập thông tin về thẻ thư viện vào hệ thống và in thẻ thư viện giao cho sinh viên, khi thông tin về thẻ thư viện có sai sót hệ thống cho phép thủ thư sửa, khi độc giả bị loại bỏ khỏi thư viện hệ thống cho phép xóa thẻ thư viện.*

---

---

![1798640388538](image/bai2_ur_the_thu_vien/1798640388538.png)

## Yêu cầu chức năng

| Stakeholders                     | Mô tả yêu cầu                                                                                                                     | Ý kiến  | Độ ưu tiên |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | --------- | -------------- |
| 1. Sinh viên                    | Khởi tạo hồ sơ xin cấp thẻ thư viện                                                                                           | Đồng ý |                |
| 1.1 Đăng ký thẻ theo lớp    | Người học kê khai thông tin định danh theo lớp (mã số, họ tên, lớp, ngày sinh, giới tính) để nộp hồ sơ cấp thẻ | Đồng ý | 1              |
| 2. Thủ thư                     | Vận hành và điều chỉnh vòng đời thẻ độc giả                                                                              | Đồng ý |                |
| 2.1 Tiếp nhận hồ sơ thẻ     | Ghi nhận dữ liệu người học vào cơ sở dữ liệu thư viện để phát hành thẻ                                              | Đồng ý | 1              |
| 2.2 Xuất thẻ vật lý          | In thẻ thư viện từ hệ thống và bàn giao trực tiếp cho người học                                                          | Đồng ý | 1              |
| 2.3 Hiệu chỉnh thông tin thẻ | Cho phép cập nhật lại các trường dữ liệu thẻ khi phát hiện nhầm lẫn                                                     | Đồng ý | 1              |
| 2.4 Thu hồi và hủy thẻ       | Xóa hồ sơ thẻ khỏi hệ thống khi người học không còn thuộc diện phục vụ                                                | Đồng ý | 1              |

## Yêu cầu phi chức năng

| Stakeholders                       | Mô tả                                                                                              | Ý kiến  | Độ ưu tiên |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------- | --------- | -------------- |
| 1. Sinh viên                      | Ràng buộc trước khi sử dụng dịch vụ mượn                                                   | Đồng ý |                |
| 1.1 Bắt buộc có thẻ hợp lệ   | Chỉ được phép thực hiện nghiệp vụ mượn sách sau khi hoàn tất đăng ký thẻ theo lớp | Đồng ý | 1              |
| 2. Thủ thư                       | Tiêu chuẩn dữ liệu và thiết bị đầu ra                                                       | Đồng ý |                |
| 2.1 Tính đầy đủ và duy nhất | Hồ sơ thẻ phải đủ 5 trường thông tin và mã định danh không được trùng lặp         | Đồng ý | 1              |
| 2.2 Khả năng in ấn              | Hệ thống tương thích máy in chuyên dụng để xuất thẻ rõ nét, kịp thời                 | Đồng ý | 1              |
