# ⚠️ QUY TẮC SỐ 1 (TO NHẤT) — MÔN KIẾN TRÚC VÀ TÍCH HỢP HỆ THỐNG

> # 🚨 BẮT BUỘC PHẢI LÀM THEO ĐÚNG Ý THẦY!
>
> **TRƯỚC KHI LÀM BẤT KỲ BÀI TẬP, LAB, ĐỒ ÁN HAY THI GIỮA KỲ / CUỐI KỲ MÔN NÀY:**
> 1. **ĐỌC FILE NÀY ĐẦU TIÊN** để tránh bị thầy đánh sai vì làm theo lối suy diễn chung bên ngoài.
> 2. **BÁM SÁT SLIDE + ĐÁP ÁN & QUY ƯỚC THẦY CHỐT TRÊN LỚP** — mọi phần thầy đã sửa/chốt sẽ được cập nhật nối tiếp ngay tại file này.

---

## 1. QUY TẮC XÁC ĐỊNH STAKEHOLDER (TUẦN 1 — ĐÃ BỊ THẦY CHỈNH & CHỐT)

- **LUÔN PHẢI BÁM ĐÚNG CÁC ĐỐI TƯỢNG TRONG ĐỀ BÀI**, không tự suy diễn thêm phòng ban không có trong đặc tả *(như Ban giám hiệu, Phòng đào tạo...)*.
- **KHÔNG NHẦM THUỘC TÍNH DỮ LIỆU THÀNH STAKEHOLDER** *(ví dụ: "Nhà xuất bản" trong đề Thư viện chỉ là thuộc tính của Đầu sách, KHÔNG phải Stakeholder)*.
- **LUÔN PHẢI CÓ NHÓM `SUPPLIERS` THEO Ý THẦY:**
  > 👉 **`NHÀ CUNG CẤP THIẾT BỊ PHẦN CỨNG VÀ ĐƯỜNG TRUYỀN`**  
  *(Dẫn chứng: `Chapter1 - Introduction.pdf`, Slide 22 — nhóm `suppliers`, gắn với đặc thù hạ tầng phần cứng & mạng của môn Kiến trúc và Tích hợp Hệ thống).*

### Đáp án mẫu thầy chốt (Case 1 — Quản lý Thư viện)
1. **SINH VIÊN**
2. **THỦ THƯ**
3. **LÃNH ĐẠO THƯ VIỆN**
4. **ADMIN**
5. **NHÀ CUNG CẤP THIẾT BỊ PHẦN CỨNG VÀ ĐƯỜNG TRUYỀN**

*(Chi tiết bài 1 xem tại `./1/bai1_stakeholder.md`.)*

---

## 2. QUY ƯỚC BẮT BUỘC THI GIỮA KỲ & CUỐI KỲ — TEMPLATE OF USER NEEDS (SLIDE 63)

> 🚨 **THẦY NHẤN MẠNH (30/12/2026):** **THI GIỮA KỲ (GK) VÀ CUỐI KỲ (CK) CHỈ ĐƯỢC LÀM THEO ĐÚNG QUY ƯỚC BẢNG NÀY (SLIDE 63 — `Chapter1 - Introduction.pdf` TRANG 32)!**
>
> - File template chi tiết & mẫu sẵn để copy khi làm bài/thi: **`./01_TEMPLATE_USER_NEEDS_GK_CK.md`**
> - Thư mục để lưu ảnh chụp slide gốc (nếu muốn chép thêm vào máy): `./assets/slide63_template_user_needs.png`

### Quy ước bắt buộc phải tuân thủ 100%:
1. **Bắt buộc tách đúng 2 bảng riêng biệt:**
   - **Bảng 1:** `Functional Requirements` *(Yêu cầu chức năng)*
   - **Bảng 2:** `Non-Functional Requirements` *(Yêu cầu phi chức năng)*
2. **Bắt buộc đủ đúng 4 cột theo thứ tự:**
   - Cột 1: **`Stakeholders`** *(Ghi số thứ tự phân cấp: `1. <Tên Stakeholder>`, bên dưới là `1.1 <Tên yêu cầu>`, `1.2 <Tên yêu cầu>`, `2. <Stakeholder tiếp theo>`, `2.1 ...`)*
   - Cột 2: **`Req Descriptions (MO TA YEU CAU)`** *(Bảng 2 ghi `Descriptions` — **KHÔNG được chép/lấy nguyên văn từ đề**; phải tự nhập vai chính Stakeholder đó và mô tả chuẩn theo góc nhìn/nhu cầu thực tế của mình)*
   - Cột 3: **`Ideas (y kien)`** *(Ghi `OK` — nghĩa là Đồng ý)*
   - Cột 4: **`Priority (do uu tien)`** *(Dòng tiêu đề Stakeholder cấp `1.` **ĐỂ TRỐNG**; các dòng yêu cầu con `1.1`, `1.2` ghi mức ưu tiên số như `1`, `2`, `3`)*

### Mẫu gốc thầy sửa trực tiếp trên lớp (Slide 63 — ngày 30/12/2026)

#### Functional Requirements
| Stakeholders | Req Descriptions (MO TA YEU CAU) | Ideas (y kien) | Priority (do uu tien) |
|---|---|---|---|
| 1. Admin | Manage Web site | OK (Dong y) | |
| 1.1 manage the accounts | Each user of website has only one account in this system | OK | 1 |
| 1.2 Reset password | User need reset password to inform admin by email, SMS | OK | 1 |

#### Non-Functional Requirements
| Stakeholders | Descriptions | Ideas | Priority |
|---|---|---|---|
| 1. Admin | Manage Web site | OK | |
| 1.1 Password policies | Password must be complicated | OK | 1 |
| 1.2 User name policies | - User name: First Letter in Capital letter<br>- Unit | OK | 1 |

---

## 3. NHẬT KÝ CÁC Ý THẦY CHỐT TIẾP THEO (TUẦN 2 → 12 & THI CỬ)

- **Tuần 1 (30/12/2026):**
  - Chốt quy tắc Stakeholder (mục 1).
  - Chốt **Template of User Needs (Slide 63)** là quy ước duy nhất được phép dùng cho **GK & CK** (mục 2 & `./01_TEMPLATE_USER_NEEDS_GK_CK.md`).
  - **Cập nhật quan trọng về cột mô tả (UR):** Thầy sửa lại — **KHÔNG lấy/chép mô tả từ đề**, mà phải **nhập vai chính Stakeholder đó và tự mô tả chuẩn theo ý mình**. *(Đang chờ ghi âm của bạn để đối chiếu thêm chi tiết nếu thầy có ví dụ cụ thể.)*
- **Tuần 2 – 12:** *(Sẽ cập nhật ngay khi thầy chốt thêm yêu cầu về Use Case, Activity/Sequence/State, Component/Deployment, Gantt, RFP, Test Case, đề thi GK/CK).*
