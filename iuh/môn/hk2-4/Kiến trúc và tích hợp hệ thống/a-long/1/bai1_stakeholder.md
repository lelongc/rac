# Bài 1 — Xác định Stakeholder (Case 1: Quản lý Thư viện Trường Đại học)

- **Môn học:** Kiến trúc và Tích hợp Hệ thống (`hk2-4`) — Tuần 1
- **Đối chiếu:** Ghi âm buổi 1 (`./giang.md`) & `Chapter1 - Introduction.pdf` (Slide 22–23)

> ## ⚠️ LƯU Ý CỐT LÕI CỦA THẦY CHO BÀI 1 (ĐỌC LÀ NHỚ NGAY)
> 1. **Giữ nguyên chữ `Stakeholder`, KHÔNG dịch sang tiếng Việt** (thầy nói từ này không có từ tiếng Việt tương đương chuẩn).
> 2. **Case Study Thư viện này sẽ dùng xuyên suốt 8 buổi học lý thuyết** → **5 Stakeholder thầy chốt bên dưới PHẢI NHỚ ĐỂ DÙNG CHO TOÀN BỘ CÁC BÀI SAU.**
> 3. **Không tự suy diễn thêm phòng ban ngoài đề** *(Ban giám hiệu, Phòng đào tạo...)* và **không nhầm thuộc tính dữ liệu thành Stakeholder** *(Nhà xuất bản chỉ là thuộc tính của Đầu sách)*.
> 4. **Luôn phải có nhóm hạ tầng:** **`Nhà cung cấp thiết bị phần cứng và đường truyền`** (vì hệ thống CNTT của môn này luôn gồm **phần cứng + phần mềm + đường truyền mạng**, thuộc nhóm *Suppliers* ở Slide 22).

---

## 1. Đáp án chốt của thầy — 5 Stakeholder (Case 1)

| STT | Stakeholder (đáp án chốt của thầy) | Nhóm theo Slide 22 | Vai trò chính trong đề Case 1 |
|---|---|---|---|
| 1 | **Sinh viên** *(hay Độc giả)* | **Customers** *(người thụ hưởng dịch vụ)* | Đăng ký làm thẻ thư viện theo lớp; tìm sách trong thư viện; ghi phiếu mượn (tối đa 1 cuốn/lần) gửi thủ thư; nhận sách (giao thẻ) và trả sách. |
| 2 | **Thủ thư** *(Nhân viên thư viện)* | **Users** *(người dùng vận hành chính)* | Quản lý thẻ (nhập, in, sửa, xóa); quản lý chuyên ngành, đầu sách, bản sao (thêm, sửa, xóa); quản lý mượn – trả sách; lập báo cáo thống kê định kỳ gửi lãnh đạo. |
| 3 | **Lãnh đạo thư viện** | **Sponsor / Senior executives** *(Slide 22–23)* | Nhận các báo cáo thống kê định kỳ từ thủ thư (đầu sách cho mượn nhiều nhất, độc giả chưa trả sách) để giám sát và ra quyết định. |
| 4 | **Admin** *(hay Quản trị viên)* | **Users / Support staff** | Nhân viên thư viện đảm nhiệm quản trị người dùng hệ thống: cập nhật thông tin thủ thư mới, tạo tài khoản, cấp quyền, sửa hoặc loại bỏ khi có thay đổi. |
| 5 | **Nhà cung cấp thiết bị phần cứng và đường truyền** | **Suppliers** *(Slide 22)* | Cung cấp, lắp đặt và bảo trì hạ tầng phần cứng (máy chủ, máy trạm, máy in thẻ, thiết bị mạng...) cùng đường truyền Internet/nội bộ để hệ thống thư viện vận hành ổn định. |

---

## 2. Đề bài gốc (Case 1 — dùng xuyên suốt 8 buổi)

> Xây dựng hệ thống quản lý thư viện cho trường Đại học gồm các hoạt động quản lý thông tin sách, quản lý thông tin độc giả, quản lý hoạt động mượn trả sách:
> - Sinh viên của trường muốn mượn sách của thư viện thì trước tiên phải đăng ký làm thẻ thư viện theo lớp, thông tin về thẻ thư viện gồm (`Mã độc giả`, `họ tên`, `lớp`, `ngày sinh`, `giới tính`). Khi đó thủ thư thực hiện nhập thông tin về thẻ thư viện vào hệ thống và in thẻ thư viện giao cho sinh viên; khi thông tin về thẻ thư viện có sai sót hệ thống cho phép thủ thư sửa; khi độc giả bị loại bỏ khỏi thư viện hệ thống cho phép xóa thẻ thư viện.
> - Các cuốn sách trong thư viện được quản lý thông tin theo đầu sách, mỗi đầu sách trong thư viện có nhiều bản sao khác nhau. Thông tin về đầu sách gồm (`Mã đầu sách`, `tên đầu sách`, `nhà xuất bản`, `số trang`, `kích thước`, `tác giả`, `số lượng sách`); thông tin về bản sao các đầu sách gồm (`mã đầu`, `mã sách`, `tình trạng`, `ngaynhap`). Khi thư viện nhập sách mới về thủ thư có nhiệm vụ nhập thông tin sách vào trong hệ thống; nếu thông tin về sách có thay đổi hoặc loại bỏ ra khỏi thư viện, thủ thư thực hiện sửa thông tin sách hoặc xóa sách. Thư viện quản lý các đầu sách theo các chuyên ngành, các đầu sách được phân thành các chuyên ngành khác nhau. Thông tin chuyên ngành gồm (`Mã chuyên ngành`, `tên chuyên ngành`, `mô tả`).
> - Mỗi một độc giả một lần mượn chỉ được mượn một cuốn sách. Khi độc giả muốn mượn sách vào tìm sách trong thư viện và ghi thông tin vào phiếu mượn gồm `mã sách`, `mã độc giả` và gửi cho thủ thư. Thủ thư tiến hành ghi nhận thông tin phiếu mượn vào trong hệ thống, giữ lại thẻ của độc giả và giao sách cho độc giả. Thông tin phiếu mượn gồm (`Mã sách`, `mã độc giả`, `mã thủ thư cho mượn sách`, `ngày mượn`, `tình trạng`). Khi độc giả trả sách thủ thư thực hiện chức năng trả sách để ghi nhận tình trạng trả sách cho phiếu mượn.
> - Định kỳ thủ thư phải làm các báo cáo thống kê gửi lên lãnh đạo thư viện, các báo cáo gồm: Thông tin các đầu sách cho mượn nhiều nhất, thông tin về các độc giả chưa trả sách.
> - Để quản lý người dùng hệ thống, trong thư viện có một nhân viên đóng vai trò làm người quản trị. Nhân viên này có quyền quản lý thông tin người dùng hệ thống. Khi có nhân viên thư viện mới người quản trị cập nhật thông tin thủ thư vào hệ thống, tạo tài khoản và cấp quyền cho nhân viên thư viện. Khi thông tin nhân viên thư viện có sai sót hoặc loại bỏ ra khỏi hệ thống thì người quản trị sửa thông tin hoặc xóa/loại bỏ khỏi hệ thống.
