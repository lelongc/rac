# Template of User Needs — Quy ước bắt buộc cho GK & CK (Slide 63)

- **Nguồn:** `Chapter1 - Introduction.pdf` — Slide 63 (trang 32), thầy chú thích trực tiếp trên lớp ngày **30/12/2026**.
- **Quy định của thầy:** **Thi Giữa kỳ (GK) và Cuối kỳ (CK) CHỈ ĐƯỢC LÀM THEO ĐÚNG QUY ƯỚC BẢNG NÀY.**
- **Ảnh chụp slide gốc (nếu bạn chép tay vào):** `./assets/slide63_template_user_needs.png`

---

## 1. Bản chép nguyên văn từ Slide thầy chiếu (30/12/2026)

### Functional Requirements

| Stakeholders | Req Descriptions (MO TA YEU CAU) | Ideas (y kien) | Priority (do uu tien) |
|---|---|---|---|
| 1. Admin | Manage Web site | OK (Dong y) | |
| 1.1 manage the accounts | Each user of website has only one account in this system | OK | 1 |
| 1.2 Reset password | User need reset password to inform admin by email, SMS | OK | 1 |

### Non-Functional Requirements

| Stakeholders | Descriptions | Ideas | Priority |
|---|---|---|---|
| 1. Admin | Manage Web site | OK | |
| 1.1 Password policies | Password must be complicated | OK | 1 |
| 1.2 User name policies | - User name: First Letter in Capital letter<br>- Unit | OK | 1 |

---

## 2. Quy tắc điền bảng để không bị trừ điểm

1. **Cấu trúc 2 bảng:** Luôn tách riêng **Functional Requirements** (chức năng hệ thống phải làm) và **Non-Functional Requirements** (ràng buộc bảo mật, hiệu năng, giao diện, quy chuẩn đặt tên/mật khẩu, vận hành...).
2. **Đánh số phân cấp ở cột `Stakeholders`:**
   - Cấp 1 (`1.`, `2.`, `3.`...): Tên Stakeholder (bám đúng quy tắc Stakeholder của thầy trong `00_LUU_Y_THEO_Y_THAY.md`).
   - Cấp 2 (`1.1`, `1.2`, `1.3`...): Tên từng yêu cầu cụ thể thuộc Stakeholder đó.
   - *(Nếu nhóm chức năng lớn có thể tách cấp 3: `1.1.1`, `1.1.2` như các bài Lab mẫu).*
3. **Cột `Req Descriptions` / `Descriptions`:**
   - Ở dòng cấp 1 (`1. Admin`): ghi mô tả tổng quát vai trò của Stakeholder (VD: `Manage Web site`, `Quản lý hệ thống thư viện`).
   - Ở dòng cấp 2 (`1.1`, `1.2`): mô tả rõ yêu cầu cần đáp ứng (có thể gạch đầu dòng `-` nếu nhiều ý).
4. **Cột `Ideas` (Ý kiến):** Ghi **`OK`** *(nghĩa là Đồng ý)*.
5. **Cột `Priority` (Độ ưu tiên):**
   - Dòng cấp 1 (`1. <Stakeholder>`): **ĐỂ TRỐNG**.
   - Dòng cấp 2 (`1.1`, `1.2`...): Ghi độ ưu tiên bằng số (**`1`** = cao nhất / bắt buộc, `2` = trung bình, `3` = thấp).

---

## 3. Khung trống để copy khi làm bài tập / thi GK – CK

### Functional Requirements

| Stakeholders | Req Descriptions | Ideas | Priority |
|---|---|---|---|
| 1. [Stakeholder 1] | [Mô tả vai trò chung] | OK | |
| 1.1 [Chức năng 1] | [Mô tả chi tiết chức năng 1] | OK | 1 |
| 1.2 [Chức năng 2] | [Mô tả chi tiết chức năng 2] | OK | 1 |
| 2. [Stakeholder 2] | [Mô tả vai trò chung] | OK | |
| 2.1 [Chức năng 1] | [Mô tả chi tiết chức năng 1] | OK | 1 |

### Non-Functional Requirements

| Stakeholders | Descriptions | Ideas | Priority |
|---|---|---|---|
| 1. [Stakeholder 1] | [Mô tả vai trò chung] | OK | |
| 1.1 [Ràng buộc 1 — VD: Password policies / Performance / Security] | [Mô tả định lượng, kiểm chứng được] | OK | 1 |
| 1.2 [Ràng buộc 2] | [Mô tả chi tiết] | OK | 1 |
