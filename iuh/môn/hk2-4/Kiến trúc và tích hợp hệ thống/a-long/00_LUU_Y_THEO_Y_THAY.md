# ⚠️ QUY TẮC SỐ 1 (TUYỆT ĐỐI 100%) — MÔN KIẾN TRÚC VÀ TÍCH HỢP HỆ THỐNG

> # 🚨 BẮT BUỘC PHẢI LÀM THEO ĐÚNG Ý THẦY 100%!
>
> **Thầy chấm cực kỳ gắt — hơn một chục bạn nộp Bài 2 bị thầy đánh sai hết chỉ vì hiểu sai cột `Mô tả yêu cầu`!**  
> **Trước khi làm bất kỳ bài tập trên lớp, bài về nhà, bài kiểm tra hay thi GK/CK:**
> 1. **ĐỌC FILE NÀY ĐẦU TIÊN.**
> 2. **TUÂN THỦ TUYỆT ĐỐI TỪNG QUY ƯỚC THẦY ĐÃ CHỐT TRÊN LỚP** (đối chiếu trực tiếp từ ghi âm giảng dạy `2.mp3`, đoạn sửa bài cuối giờ `2_doan_cuoi_sua_bai_va_btvn.mp3` và bài mẫu của bạn nữ được thầy khen tốt nhất lớp).

---

## 1. THÔNG TIN MÔN HỌC & CÁCH HỌC (CHỐT BUỔI 1)

- **Phần mềm thực hành:** **StarUML** (dùng thiết kế cả phần mềm lẫn phần cứng do không có thiết bị thật).
- **Slide & tài liệu:** Lấy trên **LMS** (sách tham khảo: *Systems Engineering Handbook: A Guide for System Life Cycle Processes and Activities*, 4th ed., 2015).
- **Bài tập:** Rất nhiều **bài tập trên lớp** và **bài tập về nhà** → **bắt buộc làm đầy đủ**, không làm rất khó qua môn.
- **Đánh giá môn:** Theo quy định chung của trường (không theo tỉ lệ ghi trên slide cũ).
- **Case Study xuyên suốt:** Bài toán **Hệ thống Quản lý Thư viện Trường Đại học (Case 1)** sẽ dùng **xuyên suốt cả 8 buổi học lý thuyết**.

---

## 2. QUY TẮC XÁC ĐỊNH STAKEHOLDER (BÀI 1 — ĐÃ CHỐT)

- **Để nguyên chữ tiếng Anh `Stakeholder`** — KHÔNG dịch sang tiếng Việt.
- **Bám sát đúng đối tượng trong đề bài**, tuyệt đối **không suy diễn thêm phòng ban ngoài đề** *(Ban giám hiệu, Phòng đào tạo...)* và **không nhầm thuộc tính dữ liệu thành Stakeholder** *(Nhà xuất bản chỉ là thuộc tính của Đầu sách)*.
- **LUÔN PHẢI CÓ NHÓM HẠ TẦNG (SUPPLIERS):** **`Nhà cung cấp thiết bị phần cứng và đường truyền`** *(vì hệ thống CNTT của môn này gồm cả phần cứng + phần mềm + mạng)*.

### Đáp án chốt của thầy cho Case 1 (5 Stakeholder — PHẢI NHỚ DÙNG XUYÊN SUỐT 8 BUỔI)
1. **Sinh viên** *(hay Độc giả)*
2. **Thủ thư**
3. **Lãnh đạo thư viện**
4. **Admin** *(hay Quản trị viên)*
5. **Nhà cung cấp thiết bị phần cứng và đường truyền**

---

## 3. QUY TẮC TUYỆT ĐỐI KHI LẬP BẢNG USER REQUIREMENTS (UR — SLIDE 63 — BẮT BUỘC CHO GK & CK)

### 🚨 4 ĐIỀU CẤM KỴ — VI PHẠM LÀ 0 ĐIỂM / KHÔNG CHẤM / SAI 100%:
1. **CẤM LÀM VỀ TÀI KHOẢN / PASSWORD / RESET PASSWORD KHI KIỂM TRA & THI:**
   - Kể cả khi đề bài có đề cập tới tài khoản / mật khẩu → **BỎ HẾT!** (Thầy chốt nguyên văn: *"Ừ ừ ừ, bỏ hết! Đề còn nhiều cái để làm lắm, có ghi tôi cũng cho 0 điểm."*)
2. **CẤM ĐẢO THỨ TỰ 4 CỘT & CẤM GỘP CHUNG 2 BẢNG:**
   - Bắt buộc tách riêng 2 bảng: **Yêu cầu chức năng** và **Yêu cầu phi chức năng**.
   - Bắt buộc đúng thứ tự 4 cột: **`Stakeholder`** → **`Mô tả yêu cầu`** *(bảng 2: **`Mô tả`**)* → **`Ý kiến`** → **`Độ ưu tiên`**. Ai đảo thứ tự cột → **không chấm**.
3. **BẮT BUỘC VIẾT 100% TIẾNG VIỆT (TRỪ DUY NHẤT CHỮ `Stakeholder`):**
   - Ai viết tiếng Anh hoặc copy từ slide → **0 điểm**.
4. **CẤM CHÉP LẠI ĐỀ HOẶC CHỈ "MÔ TẢ LẠI CHỨC NĂNG" TRONG CỘT `Mô tả yêu cầu`:**
   - Hơn một chục bạn trên lớp bị thầy đánh sai vì viết theo kiểu *diễn giải lại câu trong đề*. Thầy chốt gay gắt: **"Chúng ta không phải là mô tả cái chức năng hoặc là chép lại trong cái đề. Những cái trong cột Mô tả yêu cầu là những cái chúng ta phải suy nghĩ, xem chúng ta mong muốn cái gì chứ không phải chép lại hay diễn tả lại cái chức năng đó."**

---

## 4. CÔNG THỨC "VÀNG" ĐỂ VIẾT CỘT `Mô tả` ĐẠT ĐIỂM TỐI ĐA (RÚT TỪ BÀI BẠN NỮ ĐƯỢC THẦY KHEN TỐT NHẤT LỚP)

Tại sao bài bạn nữ (3 ảnh trong `./1/image/bai2_ur_the_thu_vien/`) lại dài và được thầy khen tốt nhất lớp trong khi hơn 10 bạn khác bị loại hết? Vì bạn ấy làm đúng **5 kỹ thuật sau**:

1. **Phân cấp cây thật sâu & rõ ở cột `Stakeholder`:**
   - Cấp 1: `1. Thủ thư` *(tên Stakeholder)*
   - Cấp 2: `1.1. Quản lý thẻ thư viện` *(nhóm nghiệp vụ)*
   - Cấp 3: `1.1.1. Tạo thẻ thư viện`, `1.1.2. In thẻ thư viện`, `1.1.3. Chỉnh sửa thông tin thẻ`, `1.1.4. Xóa thẻ thư viện` *(chức năng chính)*
   - Cấp 4: `1.1.1.1. Nhập mã bạn đọc`, `1.1.1.2. Nhập họ và tên`, `1.1.1.3. Nhập lớp`, `1.1.1.4. Nhập ngày sinh`, `1.1.1.5. Chọn giới tính`, `1.1.1.6. Lưu thẻ mới` *(tách nhỏ đến từng trường dữ liệu / từng bước thao tác cụ thể!)*
2. **Đặt ra quy tắc định dạng & kiểm tra hợp lệ CỤ THỂ, ĐỊNH LƯỢNG cho từng trường (nhập vai người dùng đòi hỏi hệ thống):**
   - **Độ dài & loại ký tự:** VD mã sinh viên đúng 8 chữ số không ký tự đặc biệt; họ tên 3–100 ký tự chỉ chữ cái tiếng Việt + khoảng trắng, tự viết hoa chữ đầu & chuẩn hóa khoảng trắng thừa; ngày sinh `dd/mm/yyyy` tồn tại theo lịch dương và nhỏ hơn ngày hiện tại; giới tính chỉ chọn cố định Nam/Nữ.
   - **Duy nhất & bắt buộc:** Không trùng trong CSDL, không được để trống.
3. **Ghi rõ câu thông báo lỗi / thông báo thành công & xử lý ngoại lệ:**
   - Nếu trùng mã → báo lỗi `"Mã bạn đọc đã tồn tại"`; sai định dạng → báo `"Mã bạn đọc không hợp lệ"`.
   - Khi sửa → **khóa cứng khóa chính (Mã)** không cho sửa; lưu xong tự ghi vết `Ngày giờ sửa` + `Mã thủ thư sửa`, hiện thông báo `"Cập nhật thành công"` kèm nút in nhanh lại.
   - Khi xóa → **kiểm tra ràng buộc dữ liệu trước** (VD: truy vấn phiếu mượn, nếu `số sách đang mượn > 0` thì chặn xóa và báo `"Bạn đọc đang mượn sách [Mã sách], không thể xóa thẻ"`; nếu `= 0` thì hiện hộp thoại xác nhận, rồi **xóa mềm** chuyển trạng thái `Không hoạt động` để giữ lịch sử báo cáo thống kê).
4. **Cụ thể hóa đầu ra & thao tác tiện ích thực tế:**
   - Lưu lẻ 1 người hoặc nhập hàng loạt từ tệp danh sách lớp (báo rõ số dòng và trường sai nếu có lỗi).
   - In lẻ 1 thẻ hoặc in hàng loạt theo lớp, chỉ cho chọn thẻ `Đang hoạt động`, tạo mẫu thẻ kích thước chuẩn `8.5 cm × 5.5 cm` kèm mã QR, **bắt buộc xem trước đúng tỷ lệ**, xuất `.pdf` hoặc gửi máy in, tự cập nhật trạng thái `Đã in` + `Ngày giờ in`.
5. **Tuân thủ chuẩn 2 cột cuối (để bài còn chuẩn hơn cả bản "tạm tạm được"):**
   - **Cột `Ý kiến`:** Ý kiến của **người xây dựng hệ thống** (`Đồng ý` cho toàn bộ chức năng bám đề; chỉ tính năng tự đề xuất thêm ngoài đề mới có thể ghi `Không đồng ý` hoặc `Đồng ý`).
   - **Cột `Độ ưu tiên`:** Thang **1 → 10** (`1` cao nhất, `10` thấp nhất). Dòng tiêu đề Stakeholder cấp `1.` **để trống** (theo đúng Slide 63); các dòng con phân bậc rõ ràng (không đánh giống nhau hết — VD: tạo/mượn/nhập cốt lõi = `1`, in/sửa/trả = `2`, xóa/báo cáo = `3`–`4`, bảo trì/mở rộng = `4`–`5`).

---

## 5. TÓM TẮT LÝ THUYẾT CHƯƠNG 1 THẦY NHẤN MẠNH

- **7 yếu tố bắt buộc khi xây dựng hệ thống CNTT:** *Flexibility (linh động), Speed (tốc độ), Cost (chi phí), Standard (chuẩn hóa), Data integrity (toàn vẹn dữ liệu), Reliability (độ tin cậy), Robustness (mạnh mẽ)*.
- **4 khung tổ chức (Slide 25):** gặp tới **90%** là **`Structural frame`** *(3 dạng: Functional, Project, Matrix)*.
- **2 đặc tính thầy tô đỏ trong 16 đặc tính Requirement tốt:** **Số 2 — Atomic** (1 mục đích duy nhất) và **Số 3 — Unique** (duy nhất, không trùng).
- **Non-Functional Requirements** *(quan trọng hơn Functional, là **Constraints** — không phải *What the system should do*)* gồm 7 nhóm: *Interface, Performance, Security, Operating, Lifecycle, Development limits, Economic*.
