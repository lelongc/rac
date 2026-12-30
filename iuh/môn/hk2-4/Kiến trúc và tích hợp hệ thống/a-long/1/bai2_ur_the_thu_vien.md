# Bài 2 — Bảng User Needs (UR) đoạn Quản lý Thẻ Thư viện (Case 1)

- **Môn học:** Kiến trúc và Tích hợp Hệ thống (`hk2-4`) — Tuần 1
- **Quy ước áp dụng:** `../00_LUU_Y_THEO_Y_THAY.md` & `./giang.md` *(chuẩn 100% theo ý thầy + học đúng độ sâu bài bạn nữ được thầy khen tốt nhất lớp)*

> **Đoạn đề áp dụng (4 dòng nhỏ — Quản lý thông tin độc giả / Thẻ thư viện):**
> *Sinh Viên của trường muốn mượn sách của thư viện thì trước tiên phải đăng ký làm thẻ thư viện theo lớp, thông tin về thẻ thư viện gồm (Mã độc giả, họ tên, lớp, ngày sinh, giới tính), khi đó thủ thư thực hiện nhập thông tin về thẻ thư viện vào hệ thống và in thẻ thư viện giao cho sinh viên, khi thông tin về thẻ thư viện có sai sót hệ thống cho phép thủ thư sửa, khi độc giả bị loại bỏ khỏi thư viện hệ thống cho phép xóa thẻ thư viện.*

---

## 1. 3 Ảnh bài của bạn nữ được thầy khen "tốt nhất lớp" + 1 Ảnh ghi chú quy tắc thầy

![Trang 1 bài mẫu được khen](image/bai2_ur_the_thu_vien/1798640155157.png)
![Trang 2 bài mẫu được khen](image/bai2_ur_the_thu_vien/1798640173405.png)
![Trang 3 bài mẫu được khen](image/bai2_ur_the_thu_vien/1798640214827.png)
![Ghi chú lưu ý của thầy](image/bai2_ur_the_thu_vien/1798640388538.png)

---

## 2. Giải thích siêu rõ: Vì sao hơn 10 bạn bị thầy bảo SAI và vì sao bài bạn nữ này ĐƯỢC KHEN?

- **Lý do hơn 10 bạn bị sai (thầy nói cuối giờ):** Chỉ dừng ở mức **diễn tả lại chức năng** *(ví dụ: "Thủ thư nhập 5 thông tin thẻ vào hệ thống", "Thủ thư sửa thông tin khi sai sót", "Thủ thư xóa thẻ khi độc giả bị loại bỏ")*. Thầy bảo viết thế là **mô tả lại đề chứ không phải mong muốn của Stakeholder**.
- **Bí quyết của bạn nữ được thầy khen "tốt nhất lớp":**
  1. **Tách cây chức năng rất sâu (`1.` → `1.1.` → `1.1.1.` → `1.1.1.1.`...)** tới từng trường nhập liệu và từng bước xử lý.
  2. **Mỗi dòng tự nghĩ ra yêu cầu định lượng & quy tắc nghiệp vụ cụ thể:** độ dài ký tự, loại ký tự cho phép, định dạng ngày tháng, tính duy nhất, không để trống, **câu thông báo lỗi/thành công chính xác**, tự chuẩn hóa dữ liệu, khóa cứng khóa chính khi sửa, kiểm tra còn nợ sách trước khi xóa, xóa mềm giữ lịch sử báo cáo, khổ thẻ `8.5 cm × 5.5 cm` kèm mã QR và màn hình xem trước.
- **Điểm tinh chỉnh thêm để bản của mình còn chuẩn hơn cả bản "tạm tạm được" của bạn nữ:**
  - Dòng tiêu đề Stakeholder cấp `1.` và `2.` **để trống cột `Độ ưu tiên`** (đúng Slide 63 của thầy).
  - **Phân bậc rõ `Độ ưu tiên` từ `1` → `4`** *(bạn nữ gần như để toàn số `1` và chỉ 1 cụm số `2`, trong khi thầy dặn tránh đánh cùng 1 số cho quá nhiều chức năng)*.
  - Bổ sung đủ cả **Stakeholder `2. Sinh viên`** *(vì câu đầu của đoạn đề nêu rõ Sinh viên phải đăng ký làm thẻ theo lớp)* và thêm **Bảng 2: Yêu cầu phi chức năng** tách riêng chuẩn Slide 63.

---

## 3. Bảng 1: Yêu cầu chức năng (Chuẩn sâu theo bài được thầy khen)

| Stakeholder | Mô tả yêu cầu | Ý kiến | Độ ưu tiên |
|---|---|---|---|
| **1. Thủ thư** | Quản lý toàn bộ vòng đời thẻ thư viện cho độc giả theo lớp (tạo, in, chỉnh sửa, xóa và tra cứu) | Đồng ý | |
| **1.1. Quản lý thẻ thư viện** | Tạo mới, in ấn, chỉnh sửa, xóa và tra cứu thẻ thư viện cho sinh viên theo lớp | Đồng ý | 1 |
| **1.1.1. Tạo thẻ thư viện mới** | Tiếp nhận hồ sơ đăng ký theo lớp, kiểm tra hợp lệ từng trường dữ liệu và lưu thẻ mới vào hệ thống | Đồng ý | 1 |
| 1.1.1.1. Nhập mã độc giả | - Mã độc giả lấy theo mã sinh viên gồm đúng 8 ký tự chữ số, không chứa chữ cái, khoảng trắng hay ký tự đặc biệt.<br>- Là giá trị duy nhất, không được trùng với bất kỳ mã độc giả nào đã tồn tại trong CSDL.<br>- Bắt buộc nhập, không được để trống.<br>- Nếu trùng báo lỗi *"Mã độc giả đã tồn tại"*; nếu sai độ dài hoặc chứa ký tự lạ báo lỗi *"Mã độc giả không hợp lệ"*.<br>- Hỗ trợ tìm nhanh theo đủ 8 chữ số hoặc 4 chữ số cuối. | Đồng ý | 1 |
| 1.1.1.2. Nhập họ và tên độc giả | - Độ dài từ 3 đến 100 ký tự, chỉ chứa chữ cái tiếng Việt có dấu/không dấu và khoảng trắng (không chứa chữ số hay ký tự đặc biệt).<br>- Hệ thống tự động xóa khoảng trắng thừa đầu/cuối/giữa các từ và viết hoa chữ cái đầu mỗi từ.<br>- Không được để trống; nếu vi phạm báo lỗi *"Họ và tên không hợp lệ"*. | Đồng ý | 1 |
| 1.1.1.3. Nhập lớp | - Độ dài từ 5 đến 20 ký tự, chỉ gồm chữ cái in hoa không dấu và chữ số (VD: `DHKTPM18A`), không chứa khoảng trắng hay ký tự đặc biệt.<br>- Không được để trống; hỗ trợ chọn nhanh từ danh sách lớp đã có hoặc nhập mã lớp mới theo chuẩn trên.<br>- Cho phép lọc và gom nhóm toàn bộ sinh viên theo mã lớp để tạo/in thẻ hàng loạt. | Đồng ý | 1 |
| 1.1.1.4. Nhập ngày sinh | - Nhập theo đúng định dạng `dd/mm/yyyy` hoặc chọn trực tiếp từ lịch.<br>- Ngày sinh phải tồn tại hợp lệ theo lịch dương, nhỏ hơn ngày hiện tại và độ tuổi phù hợp bậc đại học (từ 16 đến 60 tuổi).<br>- Không được để trống; nếu sai định dạng hoặc không tồn tại báo lỗi *"Ngày sinh không hợp lệ (định dạng dd/mm/yyyy)"*. | Đồng ý | 1 |
| 1.1.1.5. Chọn giới tính | - Chỉ cho phép chọn 1 trong 2 giá trị cố định: `Nam` hoặc `Nữ` (dạng nút chọn để tránh gõ sai chính tả).<br>- Bắt buộc phải chọn trước khi cho phép lưu hồ sơ thẻ. | Đồng ý | 1 |
| 1.1.1.6. Lưu thẻ thư viện mới | - Cho phép lưu lẻ từng sinh viên hoặc nhập hàng loạt từ tệp danh sách lớp (Excel/CSV) sau khi kiểm tra hợp lệ đủ 5 trường trên.<br>- Khi lưu thành công, hệ thống tự động gán: `Trạng thái thẻ = Đang hoạt động`, `Số sách đang mượn = 0`, `Trạng thái in = Chưa in` và lưu `Ngày tạo thẻ`.<br>- Hiển thị thông báo *"Tạo thẻ thư viện thành công"*; nếu nhập hàng loạt theo lớp có dòng lỗi thì chỉ rõ số thứ tự dòng và tên trường sai để sửa ngay. | Đồng ý | 1 |
| **1.1.2. In thẻ thư viện** | Chọn thẻ hợp lệ, dựng mẫu thẻ chuẩn và xuất lệnh in thẻ cứng giao cho sinh viên | Đồng ý | 2 |
| 1.1.2.1. Chọn thẻ cần in | - Cho phép chọn in lẻ 1 thẻ hoặc chọn hàng loạt nhiều thẻ cùng lúc theo mã lớp (có bộ lọc các thẻ `Chưa in`).<br>- Chỉ cho phép chọn thẻ có trạng thái `Đang hoạt động` (tự động chặn in đối với thẻ đã xóa/ngừng hoạt động). | Đồng ý | 2 |
| 1.1.2.2. Tạo mẫu bản in và xem trước | - Tự động đổ đủ 05 trường thông tin (`Mã độc giả`, `Họ tên`, `Lớp`, `Ngày sinh`, `Giới tính`) kèm 01 mã QR/mã vạch mã hóa từ `Mã độc giả` lên khung thẻ chuẩn kích thước `8.5 cm × 5.5 cm`.<br>- Bắt buộc hiển thị màn hình xem trước đúng tỷ lệ để thủ thư kiểm tra trước khi bấm in. | Đồng ý | 2 |
| 1.1.2.3. Xuất tệp PDF / Gửi lệnh in | - Cho phép xuất tệp `.pdf` lưu trữ hoặc gửi lệnh in trực tiếp tới máy in thẻ/máy in văn phòng.<br>- Sau khi in thành công, tự động cập nhật `Trạng thái in = Đã in` kèm `Ngày giờ in gần nhất`. | Đồng ý | 2 |
| **1.1.3. Chỉnh sửa thông tin thẻ thư viện** | Tra cứu và cập nhật lại các thông tin bị sai sót của thẻ độc giả | Đồng ý | 2 |
| 1.1.3.1. Tìm và chọn thẻ cần sửa | - Cho phép tìm kiếm thẻ theo `Mã độc giả`, `Họ tên` (không phân biệt chữ hoa/thường) hoặc lọc theo `Lớp`.<br>- Hiển thị danh sách kết quả khớp tức thì để thủ thư chọn đúng thẻ cần chỉnh sửa. | Đồng ý | 2 |
| 1.1.3.2. Sửa thông tin thẻ | - Chỉ cho phép sửa 04 trường: `Họ tên`, `Lớp`, `Ngày sinh`, `Giới tính` (áp dụng lại toàn bộ quy tắc kiểm tra hợp lệ như lúc tạo mới).<br>- Khóa cứng trường `Mã độc giả`, tuyệt đối không cho chỉnh sửa để tránh sai lệch dữ liệu mượn trả. | Đồng ý | 2 |
| 1.1.3.3. Lưu cập nhật thông tin thẻ | - Khi dữ liệu sửa hợp lệ, ghi đè vào CSDL và tự động lưu vết `Ngày giờ sửa` kèm `Mã thủ thư sửa`.<br>- Hiển thị thông báo *"Cập nhật thẻ thư viện thành công"* kèm nút *"In lại thẻ mới"* để in nhanh hoặc nút *"Đóng"* để thoát. | Đồng ý | 2 |
| **1.1.4. Xóa thẻ thư viện** | Loại bỏ thẻ của độc giả không còn thuộc diện phục vụ (ra trường, nghỉ học, kỷ luật) một cách an toàn | Đồng ý | 3 |
| 1.1.4.1. Kiểm tra điều kiện trước khi xóa | - Cho phép tìm và chọn thẻ đang ở trạng thái `Đang hoạt động` cần xóa.<br>- Hệ thống tự động truy vấn bảng phiếu mượn để kiểm tra `Số sách đang mượn chưa trả`:<br>+ Nếu `> 0`: chặn xóa và báo lỗi *"Độc giả đang mượn sách [Mã sách], không thể xóa thẻ"*.<br>+ Nếu `= 0`: hiển thị hộp thoại xác nhận *"Bạn có chắc chắn muốn xóa thẻ của [Họ tên - Mã độc giả]?"* để tránh xóa nhầm. | Đồng ý | 3 |
| 1.1.4.2. Thực hiện xóa thẻ (xóa mềm) | - Sau khi thủ thư xác nhận, chuyển trạng thái thẻ sang `Không hoạt động` (chặn tạo phiếu mượn mới và chặn in lại thẻ, nhưng vẫn giữ lịch sử mượn – trả để phục vụ báo cáo thống kê).<br>- Tự động lưu `Ngày xóa`, `Mã thủ thư xóa` và thông báo *"Xóa thẻ thư viện thành công"*. | Đồng ý | 3 |
| **2. Sinh viên (Độc giả)** | Đăng ký làm thẻ thư viện theo lớp và xác nhận thẻ được cấp | Đồng ý | |
| **2.1. Đăng ký làm thẻ thư viện theo lớp** | Kê khai đầy đủ thông tin cá nhân nộp theo lớp để đủ điều kiện mượn sách | Đồng ý | 1 |
| 2.1.1. Kê khai thông tin đăng ký theo lớp | - Điền chính xác đủ 05 thông tin (`Mã độc giả/MSSV`, `Họ tên`, `Lớp`, `Ngày sinh`, `Giới tính`) vào mẫu đăng ký chung của lớp (nộp tập trung cho thủ thư, không nộp lẻ tẻ gây sót danh sách).<br>- Kiểm tra kỹ không để sai ngày sinh, sai chính tả họ tên trước khi nộp. | Đồng ý | 1 |
| 2.1.2. Nhận và kiểm tra thẻ thư viện | - Nhận thẻ cứng từ thủ thư, đối chiếu lại 05 thông tin in trên thẻ.<br>- Nếu phát hiện sai thông tin hoặc in mờ nhòe thì yêu cầu thủ thư chỉnh sửa và cấp/in lại ngay. | Đồng ý | 3 |

---

## 4. Bảng 2: Yêu cầu phi chức năng (Constraints cho đoạn Quản lý Thẻ Thư viện)

| Stakeholder | Mô tả | Ý kiến | Độ ưu tiên |
|---|---|---|---|
| **1. Thủ thư** | Các ràng buộc chất lượng, hiệu năng, giao diện và thiết bị khi quản lý thẻ | Đồng ý | |
| 1.1. Ràng buộc toàn vẹn dữ liệu | - Khóa chính `Mã độc giả` bắt buộc duy nhất trên toàn CSDL; mọi bản ghi thẻ phải đầy đủ 5 trường thông tin, không tồn tại giá trị rỗng hoặc sai kiểu dữ liệu.<br>- Không cho phép xóa vật lý bản ghi thẻ đã phát sinh giao dịch mượn trả (chỉ xóa mềm) để bảo toàn dữ liệu thống kê. | Đồng ý | 1 |
| 1.2. Hiệu năng xử lý và in ấn | - Thời gian lưu 1 thẻ mới, tìm kiếm hoặc cập nhật thông tin thẻ không quá 2 giây.<br>- Thời gian nhập danh sách 1 lớp (tối đa 100 sinh viên) không quá 5 giây; xuất lệnh in 1 thẻ không quá 3 giây. | Đồng ý | 3 |
| 1.3. Giao diện thân thiện và chống thao tác nhầm | - Giao diện tiếng Việt chuẩn Unicode, hiển thị thông báo lỗi cụ thể ngay dưới trường nhập sai bằng màu đỏ.<br>- Bắt buộc có hộp thoại xác nhận trước mọi thao tác xóa thẻ. | Đồng ý | 2 |
| 1.4. Tương thích thiết bị ngoại vi | - Tương thích tốt với máy in thẻ nhựa và máy in laser văn phòng tại thư viện; bản in đúng tỷ lệ `8.5 cm × 5.5 cm`, không vỡ font tiếng Việt, mã QR quét đọc được ở khoảng cách 5–15 cm. | Đồng ý | 4 |
| **2. Sinh viên (Độc giả)** | Ràng buộc điều kiện sử dụng thẻ | Đồng ý | |
| 2.1. Điều kiện bắt buộc khi mượn sách | - Mỗi sinh viên chỉ sở hữu duy nhất 01 thẻ hợp lệ (`Đang hoạt động`) theo lớp; hệ thống chỉ chấp nhận lập phiếu mượn khi thẻ còn hiệu lực. | Đồng ý | 1 |
