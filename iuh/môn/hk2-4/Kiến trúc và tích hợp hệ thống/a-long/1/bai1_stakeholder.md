# Bài 1 — Xác định Stakeholder (Case 1: Quản lý Thư viện Trường Đại học)

- **Môn học:** Kiến trúc và tích hợp hệ thống (`hk2-4`)
- **Tuần:** 1 | **Tài liệu đối chiếu:** `Chapter1 - Introduction.pdf` (Slide 22, 23, 63)

> ## ⚠️ LƯU Ý QUAN TRỌNG — BẮT BUỘC NHỚ KHI HỌC & THI MÔN NÀY
>
> **MÔN NÀY PHẢI LÀM THEO ĐÚNG Ý THẦY!**
>
> **ĐÁP ÁN CHỐT CỦA THẦY (CASE 1 — 5 STAKEHOLDER):**
> 1. **SINH VIÊN**
> 2. **THỦ THƯ**
> 3. **LÃNH ĐẠO THƯ VIỆN**
> 4. **ADMIN**
> 5. **NHÀ CUNG CẤP THIẾT BỊ PHẦN CỨNG VÀ ĐƯỜNG TRUYỀN**
>
> **GHI NHỚ KHI XÁC ĐỊNH STAKEHOLDER CHO CÁC BÀI SAU / ĐI THI:**
> - **KHÔNG SUY DIỄN THÊM CÁC PHÒNG BAN NGOÀI ĐỀ** (NHƯ BAN GIÁM HIỆU, PHÒNG ĐÀO TẠO) VÀ **KHÔNG NHẦM THUỘC TÍNH DỮ LIỆU THÀNH STAKEHOLDER** (NHƯ NHÀ XUẤT BẢN).
> - **LUÔN NHỚ THÊM NHÓM SUPPLIERS THEO Ý THẦY:** **NHÀ CUNG CẤP THIẾT BỊ PHẦN CỨNG VÀ ĐƯỜNG TRUYỀN** (VÌ MÔN KIẾN TRÚC & TÍCH HỢP HỆ THỐNG GẮN VỚI HẠ TẦNG PHẦN CỨNG + MẠNG/ĐƯỜNG TRUYỀN).

---

## 1. Bảng tổng hợp 5 Stakeholder chuẩn theo ý thầy

| STT | Stakeholder (theo ý thầy) | Vai trò trong Case 1 | Quy chiếu Slide 22 (`Chapter1`) |
|---|---|---|---|
| 1 | **Sinh viên** *(Độc giả)* | Đăng ký làm thẻ theo lớp; tìm sách, điền phiếu mượn (1 cuốn/lần) gửi thủ thư; nhận sách (giao thẻ) và trả sách. | **Customers** *(khách hàng sử dụng dịch vụ)* |
| 2 | **Thủ thư** *(Nhân viên thư viện)* | Nhập/in/sửa/xóa thẻ; quản lý chuyên ngành, đầu sách, bản sao; ghi nhận mượn – trả sách; lập báo cáo thống kê định kỳ. | **Users** *(người dùng vận hành chính)* |
| 3 | **Lãnh đạo thư viện** | Tiếp nhận các báo cáo thống kê định kỳ (đầu sách cho mượn nhiều nhất, độc giả chưa trả sách). | **Sponsor / Senior executives** *(Slide 22–23)* |
| 4 | **Admin** *(Người quản trị hệ thống)* | Nhân viên thư viện quản lý người dùng: cập nhật thông tin thủ thư mới, tạo tài khoản, cấp quyền, sửa/xóa tài khoản. | **Users / Support staff** *(quản trị hệ thống)* |
| 5 | **Nhà cung cấp thiết bị phần cứng và đường truyền** | Cung cấp hạ tầng phần cứng (máy tính, server, máy in thẻ...) và đường truyền mạng để hệ thống thư viện vận hành ổn định. | **Suppliers** *(nhà cung cấp hạ tầng — Slide 22)* |

---

## 2. Dẫn chứng từ Slide 1 (`Chapter1 - Introduction.pdf`)

- **Slide 22 (trang 11):** *"Stakeholders are the people involved in or affected by project activities"* — gồm 6 nhóm: *project sponsor & project team, support staff, customers, users, **suppliers**, opponents to the project*.
- **Slide 23 (trang 12):** *"Senior executives are very important stakeholders"* → **Lãnh đạo thư viện**.
- **Slide 63 (trang 32):** Mẫu bảng *User Needs (UR)* gồm 4 cột `Stakeholders | Descriptions | Ideas | Priority`.

---

## 3. Đề bài gốc (Case 1 — lưu để tra cứu)

> Xây dựng hệ thống quản lý thư viện cho trường Đại học gồm các hoạt động quản lý thông tin sách, quản lý thông tin độc giả, quản lý hoạt động mượn trả sách:
> - Sinh viên đăng ký làm thẻ thư viện theo lớp (`Mã độc giả, họ tên, lớp, ngày sinh, giới tính`); thủ thư nhập thông tin, in thẻ giao sinh viên, sửa khi sai sót, xóa khi độc giả bị loại bỏ.
> - Quản lý theo đầu sách (`Mã đầu sách, tên đầu sách, nhà xuất bản, số trang, kích thước, tác giả, số lượng sách`), bản sao (`mã đầu, mã sách, tình trạng, ngaynhap`), và chuyên ngành (`Mã chuyên ngành, tên chuyên ngành, mô tả`); thủ thư thêm/sửa/xóa sách.
> - Mỗi lần độc giả chỉ mượn 1 cuốn: tìm sách, ghi phiếu mượn (`mã sách, mã độc giả`) gửi thủ thư; thủ thư ghi nhận phiếu mượn (`Mã sách, mã độc giả, mã thủ thư cho mượn sách, ngày mượn, tình trạng`), giữ thẻ, giao sách; khi trả thì ghi nhận tình trạng trả.
> - Định kỳ thủ thư lập báo cáo gửi lãnh đạo thư viện: đầu sách cho mượn nhiều nhất, độc giả chưa trả sách.
> - Một nhân viên đóng vai trò người quản trị quản lý người dùng hệ thống: cập nhật thông tin thủ thư mới, tạo tài khoản, cấp quyền, sửa/xóa khi có sai sót hoặc loại bỏ.
