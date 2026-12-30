# Ghi chép & Phân tích Bài giảng Tuần 1 — Kiến trúc và Tích hợp Hệ thống

- **Nguồn âm thanh:** `./audio/2.mp3` *(full 2h00p21s)* + `./audio/2_doan_cuoi_sua_bai_va_btvn.mp3` *(2.5 phút cuối giờ thầy sửa bài 2 & giao BTVN — đã nghe trực tiếp 100% trọn vẹn cả buổi!)*
- **Slide tương ứng:** `../../Chapter1 - Introduction.pdf`
- **Ngày học:** 30/12/2026

---

## PHẦN A — TÓM TẮT CÁC LƯU Ý SỐNG CÒN CỦA THẦY (PHẢI THUỘC LÒNG)

> ### 🚨 7 Quy tắc "Không làm theo là mất điểm / 0 điểm"
> 1. **Bài tập trên lớp & về nhà rất nhiều và bắt buộc làm:** Thầy ra bài trên lớp để kiểm tra xem sinh viên có nghe và hiểu bài thật không (tránh kiểu mở máy bỏ đó đi ra ngoài). Không làm bài tập rất khó qua môn.
> 2. **Case Study Quản lý Thư viện dùng xuyên suốt 8 buổi lý thuyết:** Phải nhớ **5 Stakeholder chốt của thầy**: *(1) Sinh viên/Độc giả, (2) Thủ thư, (3) Lãnh đạo thư viện, (4) Admin/Quản trị viên, (5) Nhà cung cấp thiết bị phần cứng và đường truyền*.
> 3. **Bảng User Requirements bắt buộc đúng form 4 cột & tách 2 bảng:**
>    - Tách riêng **Yêu cầu chức năng** và **Yêu cầu phi chức năng** (không gộp chung).
>    - Đúng thứ tự 4 cột: **`Stakeholder` | `Mô tả yêu cầu` | `Ý kiến` | `Độ ưu tiên`** (đảo cột → **không chấm**).
> 4. **Bắt buộc viết 100% Tiếng Việt (trừ duy nhất chữ `Stakeholder`):** Đề tiếng Việt → làm tiếng Việt. Ai viết tiếng Anh hoặc copy tiếng Anh từ slide → **0 điểm**.
> 5. **CẤM LÀM VỀ TÀI KHOẢN / PASSWORD / RESET PASSWORD khi kiểm tra & thi:** Dù đề có nhắc tới tài khoản hay mật khẩu vẫn **bỏ qua hết** → ghi vào bị **0 điểm**.
> 6. **Cột `Mô tả yêu cầu` KHÔNG ĐƯỢC COPY ĐỀ VÀ KHÔNG ĐƯỢC CHỈ "MÔ TẢ LẠI CHỨC NĂNG":**
>    - Cuối giờ, hơn một chục bạn nộp Bài 2 bị thầy đánh sai hết vì chỉ diễn tả lại chức năng hoặc chép lại đề.
>    - **Cách làm đúng ý thầy (như bạn nữ duy nhất được thầy khen tốt nhất lớp):** Phân cấp sâu (`1.` → `1.1.` → `1.1.1.` → `1.1.1.1.`...) tới từng bước/từng trường dữ liệu, nhập vai Stakeholder và tự đặt ra **mong muốn/quy tắc định lượng chi tiết** (độ dài, định dạng, tính duy nhất, không để trống, câu thông báo lỗi/thành công, xử lý ngoại lệ, xóa mềm, khổ in/QR/xem trước...).
> 7. **Cột `Ý kiến` và `Độ ưu tiên`:**
>    - **`Ý kiến`:** Của **người xây dựng hệ thống** (`Đồng ý` / `Không đồng ý`), không phải ý kiến của Stakeholder. Mọi yêu cầu trong đề → ghi `Đồng ý`.
>    - **`Độ ưu tiên`:** Thang **1 → 10** (`1` cao nhất, `10` thấp nhất); dòng cha cấp `1.` để trống theo Slide 63; **không đánh tất cả cùng 1 số** — cái cốt lõi phải có độ ưu tiên cao hơn (số nhỏ hơn) cái phụ.

---

## PHẦN B — NỘI DUNG GIẢNG CHI TIẾT THEO TRÌNH TỰ BUỔI HỌC

### 1. Giới thiệu môn học, công cụ & quy định lớp
- **Công cụ thực hành:** Do không có điều kiện thực hành trực tiếp trên các thiết bị phần cứng thật, lớp dùng phần mềm **StarUML** để thiết kế hệ thống (bao gồm cả **phần mềm lẫn phần cứng**).
- **Tài liệu / Slide:** Khóa 19, 20, 21 đã có sẵn slide; với khóa 22 thầy đưa lên **LMS** (không gửi trực tiếp trên phòng học online vì gần 100 người sẽ nghẽn mạng). Buổi sau thực hành lên LMS lấy tài liệu.
- **Cách đánh giá:** Theo **quy định đánh giá chung của trường** (không theo bảng tỉ lệ trên slide tiếng Anh).
- **Sách tham khảo:** ***Systems Engineering Handbook: A Guide for System Life Cycle Processes and Activities*** (xuất bản lần thứ 4, năm 2015).

### 2. Tổng quan Hệ thống CNTT & 7 yếu tố bắt buộc (Slide 2–4)
- **Hệ thống CNTT** bao gồm **phần cứng + phần mềm**, và có thể gồm các thiết bị thông minh như **IoT, SAN, thiết bị lưu trữ**. Nếu chỉ chú trọng phần cứng hoặc chỉ phần mềm mà không tích hợp tốt cả hai thì vận hành sẽ thất bại.
- **7 yếu tố bắt buộc khi xây dựng hệ thống CNTT (áp dụng cả khi làm bài tập):**
  1. **Flexibility** *(Tính linh động)*
  2. **Speed** *(Tốc độ)*
  3. **Cost** *(Chi phí)*
  4. **Standard** *(Chuẩn hóa — không thiết kế tầm bậy tầm bạ)*
  5. **Data integrity** *(Tính toàn vẹn dữ liệu)*
  6. **Reliability** *(Độ tin cậy)*
  7. **Robustness** *(Tính mạnh mẽ của hệ thống)*

### 3. Các khái niệm nền tảng (Slide 12–20)
- **System (Hệ thống):** Một mảng các phần tử/thành phần (hoặc nhiều hệ thống con kết hợp lại) được thiết kế để thực hiện mục tiêu theo kế hoạch định trước, phải có người giám sát là **Project Manager**.
- **3 việc phải làm để hiểu & xây dựng được hệ thống (System Thinking):**
  1. Xác định các thành phần quan trọng và giải thích chúng là gì.
  2. Giải thích hành động (`behavior`) và thuộc tính đặc điểm (`property`) của chúng.
  3. Giải thích vai trò (`role`) / chức năng của chúng trong hệ thống.
- **System Integration:** Sự kết hợp các thành phần liên quan với nhau để hoàn thành một hoặc nhiều mục tiêu chung.
- **System Architecture:** Cấu trúc cấp cao (*high-level structure*) thể hiện tầm vóc ứng dụng của hệ thống trong tổ chức và tập hợp các thành phần giao tiếp với nhau.
- **Project:** Mọi hệ thống CNTT đều hình thành dưới dạng dự án có **Project Manager** chịu trách nhiệm chính (mục đích duy nhất, tạm thời, cần tài nguyên đa lĩnh vực, có nhà tài trợ chính/khách hàng...). *(Sẽ học kỹ ở chương riêng về Project).*

### 4. Stakeholder & Bài tập 1 trên lớp (Slide 22–26)
- **Stakeholder:** Không có từ tiếng Việt tương đương chính xác → giữ nguyên chữ **`Stakeholder`**. Là những người tham gia hoặc ảnh hưởng trực tiếp tới một dự án (*Project sponsor/team, Support staff, Customers, Users, Suppliers, Opponents*).
- **Bài tập 1 trên lớp (Case Study Quản lý Thư viện — xuyên suốt 8 buổi lý thuyết):**
  - Đa số lớp liệt kê được hơn một nửa, còn lại thiếu hoặc sai.
  - **Đáp án thầy chốt (5 Stakeholder):**
    1. **Sinh viên** *(hay Độc giả)*
    2. **Thủ thư**
    3. **Lãnh đạo thư viện**
    4. **Admin** *(hay Quản trị viên)*
    5. **Nhà cung cấp thiết bị phần cứng và đường truyền**
- **4 mô hình tổ chức (Slide 25–26) để PM khảo sát Stakeholder:**
  1. **Structural frame (gặp tới 90% trong thực tế CNTT):** Dựa trên vị trí, vai trò, trách nhiệm qua *Organizational chart* (3 dạng: *Functional* theo phòng ban, *Project* theo dự án/PM ở công ty phần mềm, *Matrix* hỗn hợp).
  2. **Political frame:** Quyền lợi & xung đột quyền lợi → tổ chức chính trị.
  3. **Human resources frame:** Gắn nhu cầu tổ chức với nhu cầu con người → tổ chức đoàn thể.
  4. **Symbolic frame:** Danh biểu, biểu tượng, sự kiện, văn hóa → tổ chức tôn giáo.

### 5. User Requirements / User Needs — Trọng tâm Chương 1 (Slide 39–63)
- **16 đặc tính Requirement tốt (Slide 42–43):** Thầy **tô đỏ 2 đặc tính quan trọng nhất**:
  - **Số 2 — Atomic:** Chỉ thể hiện **1 mục đích duy nhất** (không mục đích kép).
  - **Số 3 — Unique:** Phải **duy nhất** (không trùng lặp).
  - Ngoài ra: *What (không nhất thiết là How), Documented & Accessible, có Stakeholder, được PM Approve (sửa lại phải được chính Stakeholder Approve), Traceable (ghi vết mọi phiên bản ai sửa/sửa gì/lúc nào), Necessary, Complete (có đầu có đuôi), Unambiguous (rõ ràng), Quantitative & Testable, ghi rõ giả định*.
- **Vòng đời Requirement (Slide 44):** `Stakeholder` → **Elicitation** (*Raw requirements*) → **Organization** (*Organized*) → **Analysis** → **Prototype** (biểu đồ/mô tả chính thống, chốt không sửa) → **Spec**.
- **2 loại Requirement:**
  - **Functional Requirements (5 nhóm):** *Input, Output, Data store, Computation, Timing & Synchronization*.
  - **Non-Functional Requirements (khó hơn nhưng QUAN TRỌNG HƠN — là các `Global Constraints`, không phải *What the system should do*):** gồm 7 nhóm gợi ý: *Interface (giao tiếp ngoài/UI/tích hợp), Performance (thời gian đáp ứng/băng thông), Security (bảo mật), Operating (kích thước-trọng lượng thiết bị, kỹ năng nhân sự, bảo trì, môi trường), Lifecycle (bảo hành, cải thiện, linh động, vòng đời), Development limits (thời gian/tài nguyên/phương pháp), Economic (chi phí ngắn/trung/dài hạn)*.

### 6. Quy ước bảng Template of User Needs (Slide 63) & Hỏi – Đáp trực tiếp
- **Cấu trúc bắt buộc:** Tách 2 bảng (**Yêu cầu chức năng** & **Yêu cầu phi chức năng**), giữ đúng thứ tự 4 cột: `Stakeholder | Mô tả yêu cầu | Ý kiến | Độ ưu tiên`.
- **Hỏi – Đáp trên lớp:**
  - *Sinh viên nam hỏi:* "Ngoài chữ `Stakeholder` ra là mình phải ghi tất cả bằng tiếng Việt đúng không thầy?" → **Thầy:** **"Đúng rồi, phải ghi bằng tiếng Việt hết, bởi vì đề cho tiếng Việt mà."**
  - *Sinh viên nữ hỏi:* "Nếu đề có đề cập lại account với password là mình vẫn không ghi lại hả thầy?" → **Thầy:** **"Ừ, ừ, ừ, bỏ hết! Bỏ hết mấy cái đó ra. Đề còn nhiều cái để làm lắm, không phải chỉ có tài khoản với password mà cứ nhắm vô làm."**

### 7. Bài tập 2 trên lớp, Nhận xét cuối giờ của thầy & Bài tập về nhà (`01:37:48 – 01:57:02`)
- **Đề Bài tập 2 trên lớp:** Làm thử bảng **Yêu cầu chức năng** cho phần **Quản lý thông tin độc giả / Thẻ thư viện** (4 dòng nhỏ trong Case 1), copy-paste trực tiếp lên khung chat.
- **Nhận xét cực gắt của thầy sau khi chấm hơn một chục bài nộp:**
  - **Hầu như cả lớp (hơn 10 người nộp đầu) đều làm SAI hết!**
  - Thầy chỉ thẳng nguyên nhân sai: *"Chúng ta không phải là mô tả cái chức năng hoặc là chúng ta chép lại trong cái đề. Những cái mà trong cái cột Mô tả yêu cầu là những cái mà chúng ta phải suy nghĩ, chúng ta xem là chúng ta mong muốn cái gì chứ không phải chúng ta chép lại hay diễn tả lại cái chức năng đó."*
  - Thầy thông báo cách phản hồi: **Bạn nào làm sai thầy sẽ không trả lời nữa** (im lặng = sai); **bạn nào làm đúng thầy mới có ý kiến**.
- **Bài được thầy khen cuối buổi (3 ảnh lưu tại `./image/bai2_ur_the_thu_vien/`):**
  - Thầy chốt: *"Trong các bạn gửi cho tôi có **một bạn nữ làm tạm tạm được**, cũng là **bạn nữ làm tốt nhất** trong các bạn gửi cho tôi."*
  - **Điểm mạnh ăn tiền của bài bạn nữ:** Phân cấp chi tiết tận cấp 4 (`1.` → `1.1.` → `1.1.1.` → `1.1.1.1.`...), tách từng trường dữ liệu và từng bước thao tác, tự đặt rõ quy chuẩn độ dài, loại ký tự, định dạng, tính duy nhất, câu thông báo lỗi/thành công cụ thể, khóa cứng mã khi sửa, kiểm tra nợ sách & xóa mềm khi xóa, khổ in thẻ chuẩn `8.5 cm × 5.5 cm` kèm mã QR và màn hình xem trước.
- **Đề Bài tập về nhà (giao cuối buổi):**
  - **"Về nhà chúng ta làm tiếp cho toàn bộ các Stakeholder, cho toàn bộ các chức năng của cái hệ thống quản lý thư viện, rồi tuần sau đưa tôi xem thử."**
  - *(Thầy cũng dặn cuối buổi: nhớ đúng cách login vào lớp học online cho buổi sau).*

---

## PHẦN C — TRÍCH DẪN NGUYÊN VĂN CÁC CÂU CHỐT CỦA THẦY

> - **Chốt 5 Stakeholder Case 1:** *"Thứ nhất là sinh viên hay độc giả, thứ hai là thủ thư, thứ ba là lãnh đạo thư viện, thứ tư là admin hay quản trị viên, và thứ năm là nhà cung cấp thiết bị phần cứng và đường truyền. Chúng ta có tổng cộng 5 stakeholder, nhớ đó để làm cho những bài tập về sau."*
> - **Nhắc lại lỗi sai chết người ở cột `Mô tả yêu cầu` (cuối giờ):** *"Nãy giờ hơn một chục người nộp cho tôi thì tôi cũng ghi hầu như chẳng có ai làm được... Chúng ta không phải là mô tả cái chức năng hoặc là chúng ta chép lại trong cái đề. Những cái mà trong cái cột Mô tả yêu cầu là những cái mà chúng ta phải suy nghĩ, chúng ta xem là chúng ta mong muốn cái gì chứ không phải chúng ta chép lại hay diễn tả lại cái chức năng đó."*
> - **Khen bài bạn nữ & Giao BTVN (cuối giờ):** *"Trong các bạn gửi cho tôi có một bạn nữ thì làm tạm tạm được ha, cũng có bạn nữ làm tốt nhất trong các bạn gửi cho tôi. Rồi chúng ta nghỉ ở đây ha. Về nhà chúng ta làm tiếp cho toàn bộ các Stakeholder, cho toàn bộ các chức năng của cái hệ thống quản lý thư viện, rồi tuần sau đưa tôi xem thử."*
> - **3 lỗi bị 0 điểm / không chấm khi kiểm tra & thi:**
>   1. *"Tất cả những gì liên quan tới tài khoản, password thì bỏ ra hết trong bài kiểm tra và bài thi. Có ghi thì tôi cũng không có cho điểm đâu."*
>   2. *"Chúng ta phải làm theo trình tự của các cột như vậy... đảo thứ tự các cột thì tôi cũng không chấm câu này đâu."*
>   3. *"Bài kiểm tra và bài thi của chúng ta bắt buộc phải làm tiếng Việt... Bạn nào làm tiếng Anh, copy trong slide vô thì coi như 0 điểm câu này."*
> - **Về Độ ưu tiên:** *"Chúng ta có 10 độ ưu tiên đi từ 1 tới 10, cao nhất là 1 và thấp nhất là 10. Nên tránh: thứ nhất là tất cả các chức năng có cùng một độ ưu tiên; thứ hai là có những cái đọc đề thấy bắt buộc hầu như phải thể hiện thì chắc chắn phải có độ ưu tiên cao hơn so với những cái khác."*
