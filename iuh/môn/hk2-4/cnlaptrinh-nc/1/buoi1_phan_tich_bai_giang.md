# Phân tích & Toàn văn bài giảng Buổi 1 — `cnlaptrinh-nc`

- **Ngày ghi chép:** 30/12/2026
- **Môn học:** `cnlaptrinh-nc` *(trong buổi giảng, thầy gọi là **"Lập trình tích hợp nâng cao"**)*
- **File gốc:** `./baigiang/1.mp4` *(35 phút 42 giây — bản ghi chỉ có âm thanh, khung hình đen; đã được `.gitignore` bỏ qua)*
- **Học liệu thầy gửi kèm (`note.md`):**
  - W3Schools: https://www.w3schools.com *(tự học HTML, CSS, JavaScript, Node.js)*
  - MongoDB Atlas: https://www.mongodb.com/products/platform/atlas-database *(nền tảng CSDL NoSQL cloud)*
- **Mức độ rà soát thoại:** Đã nghe kiểm chứng trực tiếp từng đoạn âm thanh từ `00:00` đến `35:42` để sửa các lỗi nhận diện tự động (như `ExpressJS`, `NestJS`, `TypeScript`, `CSS`, `Node.js`, `GraphQL`, `GET/POST/PUT/DELETE`, `ambiguous`) và loại bỏ nhiễu tạp âm/đoạn im lặng.

---

## 1. Tổng quan môn học & Ý thầy muốn truyền đạt

### Bản chất môn học
Thầy định vị đây là môn **tích hợp nhiều thành phần** lại thành một hệ thống hoàn chỉnh ở mức độ **nâng cao** (không còn làm rời rạc từng bài tập nhỏ như các môn trước). Hệ sinh thái công nghệ thầy nhắc tới gồm:
- **Backend / Server ("mảng hạng nặng"):** web server app, web service app, network programming, cloud, các framework như **ExpressJS**, **NestJS** (trên nền **Node.js**), ngôn ngữ **JavaScript** hoặc **TypeScript**.
- **Frontend / Client ("mảng nhẹ"):** **HTML**, **CSS**, **JavaScript** (trong đó thầy nhấn mạnh: *HTML và CSS là ngôn ngữ đánh dấu/định kiểu, không có câu lệnh lập trình như `if`, `for`, `while`; chỉ JavaScript mới là ngôn ngữ lập trình*).
- **Công nghệ mới / mở rộng:** **MongoDB**, **GraphQL**, cùng nhiều thành phần mới khác sẽ ghép vào hệ thống.
- **Mobile:** Thầy nhắc cần **rà soát lại phần lập trình Mobile** (do có bạn đã học hè, có bạn chưa).

### Tư duy quan trọng nhất thầy nhấn mạnh
1. **Frontend hiện nay KHÔNG còn là phần phụ:** Kiến trúc hiện đại đẩy rất nhiều khối lượng xử lý về phía frontend để giảm tải cho server, nên không thể xem nhẹ frontend hay coi chỉ server mới quan trọng.
2. **Mục tiêu 5 tuần đầu:** Rà soát và lấp lỗ hổng kiến thức còn thiếu từ các môn trước (web cơ bản, frontend, mobile...), đồng thời củng cố từng thành phần trước khi tích hợp lớn.
3. **Độ khó thực tế:** Khối lượng công việc khá nặng và *"không dễ tí nào"* — học từ nhiều nguồn rời rạc vẫn thường bị hổng nền tảng nên thầy sẽ kiểm tra lại đầu vào.

---

## 2. Cơ cấu điểm, Quy định nhóm & Bài tập lớn (BTL)

| Hạng mục | Quy định của thầy | Lưu ý quan trọng |
|---|---|---|
| **Cơ cấu cột điểm** | **2 thường kỳ · 3 thực hành · 1 giữa kỳ · 1 cuối kỳ** | Riêng điểm thực hành lấy thông qua **Bài tập lớn (BTL)**. |
| **Quy mô & độ khó BTL** | Khối lượng, phạm vi và độ khó **ngang ngửa Khóa luận tốt nghiệp (KLTN)** | Điểm khác với KLTN là KLTN siết cực chặt cuốn báo cáo (~100 trang, UML/đặc tả chuẩn, không sai sót, bám sát GVHD). Nếu BTL chạy ổn thì hoàn toàn có thể phát triển tiếp phần báo cáo lên thành KLTN. |
| **Sĩ số nhóm** | Tối đa **3 SV/nhóm** *(khuyến khích **2 SV/nhóm**)* | Thầy thấy nhóm 3 người thường có 1–2 bạn *"chơi không"*, chất lượng kém hơn nhóm 2. |
| **Cách phân công** | **Chia theo cột (Full-stack, A → Z)** | **BẮT BUỘC:** ai cũng tham gia phân tích thiết kế + code + viết báo cáo, người này nắm rõ phần người kia. **CẤM chia phân tầng** (người chỉ code, người chỉ viết báo cáo → điểm nhận về rất thấp). |
| **Quyền đổi nhóm / đề tài** | Được đổi trong **3 tuần đầu** | Hết 3 tuần là **chốt cứng** — không đổi nhóm, không đổi đề tài nữa (*"ráng chịu"*). |
| **Thời hạn nộp & báo cáo** | **Buổi thực hành cuối cùng** | Lên **demo chương trình chạy thực tế** và trình bày quá trình phân tích thiết kế → phát triển ứng dụng. |
| **Quy cách cuốn báo cáo BTL** | Dài khoảng **17 trang** *(tối đa **không quá 20 trang**)* | **Không in bìa, không đóng gáy**, chỉ cần **in trắng đen đơn giản rồi bấm lại**. |
| **Thi giữa kỳ & cuối kỳ** | Theo hình thức chung như các môn khác | Chưa có dặn dò đề cương chi tiết trong buổi 1. |

---

## 3. Phân tích nội dung kỹ thuật buổi 1 (để học hiểu đúng bản chất)

### A. Cách học trên W3Schools
- W3Schools mang tính **tự học** và thử code trực tiếp ngay trên trình duyệt — có một số phần thực tế rất sâu nhưng trang chỉ giới thiệu ngắn gọn.
- **Mục tiêu thời gian thầy giao:** HTML chỉ cần **~15 phút/ngày trong 1 tuần** là rành; nắm sơ qua thì **1 buổi** là xong.
- Trọng tâm buổi 1: **HTML**, **CSS**, **JavaScript**, **Node.js**.

### B. Trọng tâm HTML
1. **Bố cục & thuộc tính:** Nắm cấu trúc chính (`header`, `body`), cách dùng thẻ và thuộc tính.
2. **Bảng (`<table>`):** Gồm `<tr>` (dòng — *table row*), `<th>` (ô tiêu đề — *table header*), `<td>` (ô dữ liệu — *table data*).
   - **2 cách đổ dữ liệu động vào bảng (sẽ học ở các tuần sau):**
     - *Cách 1 — Server-side view / model injection:* dùng framework tạo view rồi bắn dữ liệu dạng model vào.
     - *Cách 2 — SPA (Single Page Application, kiểu Gmail / Google Maps):* trang không tải lại, gọi service lấy dữ liệu **JSON** rồi dùng **HTML DOM** chèn dữ liệu trực tiếp vào bảng.
3. **Danh sách:** Phân biệt `<ul>` (*unordered list* — không thứ tự) với `<ol>` (*ordered list* — có đánh số 1, 2, 3), bên trong dùng `<li>` (*list item*).
4. **`id` và `class`:**
   - `class`: **được phép trùng** nhiều thẻ (dùng chung một định dạng/style CSS).
   - `id`: **duy nhất trên trang, không được trùng** (dùng để DOM định vị chính xác thẻ; thẻ nào không thao tác bằng DOM thì chưa cần gán `id`).
   - *Đính chính kỹ thuật nhỏ:* Trong buổi giảng thầy lỡ nói *"V6 engine"* — thực tế JS engine của Chrome/Node.js tên là **V8 engine**. Ngoài ra, khi 2 thẻ trùng `id`, trình duyệt thường không báo lỗi *"ambiguous"* mà âm thầm trả về **phần tử đầu tiên** khớp `id` (càng khó debug hơn nên nguyên tắc cấm trùng `id` vẫn cực kỳ quan trọng).
5. **Form & 4 HTTP verbs (thầy yêu cầu rõ ràng tuyệt đối trong môn này):**

| HTTP Verb | Ý nghĩa thầy bắt buộc tách bạch | Ghi chú đi làm thực tế |
|---|---|---|
| **`GET`** | Lấy / đọc dữ liệu | Thực tế nhiều nơi biến tấu/customize, |
| **`POST`** | Thêm mới (*insert*) dữ liệu vào database | nhưng trong môn này **phải dùng đúng, tách bạch** |
| **`PUT`** | Sửa / cập nhật dữ liệu | từng tác vụ `GET / POST / PUT / DELETE`. |
| **`DELETE`** | Xóa dữ liệu | *(Cấm dùng lẫn lộn kiểu tùy tiện.)* |

### C. Trọng tâm JavaScript (và tùy chọn TypeScript)
Thầy ví JavaScript giống tiếng Anh: *"dễ dùng nhưng để học hoàn thiện thì rất khó, rất lâu"*.
- **Phép gán (`=`):** Bên trái là **biến**, bên phải là **biểu thức** (*expression*).
- **Rẽ nhánh `if` & kiểu `boolean` (`true`/`false`):** Cơ bản nhìn đơn giản nhưng khi chạy thực tế với **giá trị lạ** hoặc **tải lớn** rất dễ phát sinh lỗi. Vì vậy phần mềm thực tế luôn đi kèm **kiểm thử** — môn này thầy sẽ dạy thêm một số kỹ thuật **kiểm thử cơ bản**.
- **Vòng lặp (`for`, `while`):** Hiểu chắc 1 cái kết hợp điều kiện là có thể thay thế qua lại được. Nắm rõ **`break`** (thoát vòng lặp *gần nhất*, vòng ngoài không ảnh hưởng) và **`continue`** (bỏ qua lượt hiện tại, chạy tiếp).
- **`string` & `number`:** Đừng chủ quan — dùng đơn giản thì dễ nhưng đi sâu xử lý chuỗi/số rất phức tạp.
- **`function` (phần chính của JS):** Học kỹ tham số, biểu thức hàm (*function expression*) và đặc biệt là **arrow function** (`() => {}`).
- **HTML DOM (thầy gọi tắt là "JavaDOM"):**
  - Tư duy cốt lõi: xem toàn bộ trang web là một **cây (DOM Tree)** nhiều bậc (giống `tree` đối chiếu với `list`, `queue`, `stack` ở môn Lập trình/CTDL căn bản).
  - Lợi thế của cây nhiều bậc (ví dụ 5 bậc) là **tìm kiếm rất nhanh** hơn duyệt danh sách, và may mắn là thư viện/DOM API đã xử lý phần kỹ thuật giúp mình.
  - Ví dụ kinh điển: `document.getElementById("demo")` tìm thẻ có `id="demo"` rồi ghi đè nội dung từ `ABC` thành `Hello World`.

---

## 4. Liên hệ nhanh với nền tảng các môn bạn đã có (`D:\folder\rac\iuh\môn`)

- **Lợi thế từ `hk1-4\cc-web-website-hld`:** Trong buổi giảng thầy nhắc môn *"Công cụ web và website..."* học kỳ trước (đủ MVC + web service) — ai đã học rồi thì qua môn này **nhẹ hơn khoảng 1/3 hoặc hơn**.
- **Liên hệ `ptht-phantan` (`hk1-4` & `hk2-3`):** Một số bạn trong lớp (như Dương Minh Thức) từng học thầy môn Phân tán kỳ trước.
- **Cộng hưởng với `hk2-4\Kiến trúc và tích hợp hệ thống`:** Phần UML, đặc tả yêu cầu và viết test case của môn KTTHHT hỗ trợ trực tiếp cho **báo cáo BTL (17–20 trang)** và mở rộng thành **KLTN (~100 trang)**.

---

## 5. Việc cần làm ngay sau buổi 1 (Action Checklist)

- [ ] Tự ôn & thực hành nhanh **4 mảng trên W3Schools**: `HTML` (`table`, `ul`/`ol`/`li`, `id`/`class`, `form`), `CSS`, `JavaScript` (phép gán, `if`, `boolean`, `for`/`while`, `break`/`continue`, `string`/`number`, `function`/arrow function, `DOM`), và tổng quan **`Node.js`** để sẵn sàng khi thầy kiểm tra năng lực.
- [ ] Nắm vững & dùng tách bạch **`GET` / `POST` / `PUT` / `DELETE`**.
- [ ] Ôn lại kiến thức nền **lập trình Mobile** (nếu chưa học kỳ hè).
- [ ] Xem qua **MongoDB Atlas** (link đã lưu trong `note.md`) để làm quen trước khi đụng tới database mới.
- [ ] **Tìm đồng đội & chốt nhóm 2 SV** *(khuyến khích thay vì 3)* + lên ý tưởng đề tài BTL (lưu ý chỉ có **3 tuần đầu** để đổi nhóm/đề tài).
- [ ] Lên kế hoạch làm **full-stack theo cột** ngay từ đầu (không chia ai chỉ làm báo cáo, ai chỉ code).

---

## 6. Toàn văn thoại Buổi 1 (đã chia dòng, gắn mốc thời gian)

> *Ghi chú: Đã hiệu đính lỗi chính tả/thuật ngữ từ bản ghi âm thực tế nhưng giữ nguyên phong cách và ý nói của thầy. Các chỗ chú thích trong ngoặc vuông `[...]` là ngữ cảnh âm thanh hoặc đính chính kỹ thuật.*

### `[00:00 – 01:12]` Mở đầu & Phân chia 2 mảng công nghệ
- **Thầy:** ...ExpressJS nè, NestJS, chẳng hạn ngôn ngữ thì có thể dùng JavaScript hoặc là TypeScript gì đó. Nói chung cũng khá là mạnh, chúng ta có nhiều sự lựa chọn.
- **Thầy:** Thì để học những cái công nghệ này thì chúng ta cũng tạm thời chia nó ra làm hai mảng. Những cái công nghệ, những cái ngôn ngữ nó nhẹ, chẳng hạn như là HTML, rồi CSS, rồi JavaScript.
- **Thầy:** Trong những cái nhóm nhẹ này nó có chia ra tiếp nữa: có cái thì lập trình được, có cái không lập trình được. Nhưng mà nó vẫn là ngôn ngữ. Ví dụ HTML thì chúng ta không thể nào dùng HTML lập trình được; nó không có mấy cái lệnh như là `if`, `for`, `while`, nó không có. CSS cũng vậy.

### `[01:12 – 03:00]` Mảng backend ("hạng nặng") & Bản chất môn học
- **Thầy:** Về cái mảng mà hạng nặng hơn thì chúng ta lập trình thường là dùng phía server, viết những cái ứng dụng web, web server app, rồi web service app, rồi về network programming, rồi cloud, nhiều thứ. Chúng ta học những cái framework khác.
- **Thầy:** Nói tóm lại là môn này là **lập trình tích hợp nâng cao** thì cái hệ thống nó có nhiều thứ, nhiều thứ. Và để mà kết hợp các cái thành phần này lại với nhau thì chúng ta phải học cách để gọi là sử dụng các cái thành phần này với nhau — cũng khá là phức tạp.
- **Thầy:** Các môn học trước đây các bạn có thể đã sử dụng, nhưng ở cái môn học này chúng ta phát triển thêm lên mới gọi là nâng cao. Và chúng ta sử dụng những cái mới, chẳng hạn như là **MongoDB**, rồi **GraphQL**, rất là nhiều thứ mới nữa.

### `[03:00 – 05:04]` Kế hoạch 5 tuần đầu, vai trò Frontend & Mobile
- **Thầy:** Khoảng 5 tuần đầu thì chúng ta lại rà soát lại những cái gì mà mình còn thiếu, những cái kiến thức mình cần phải bổ sung. Và mình tiếp tục hoàn thiện những cái thành phần thường thì người ta cho rằng nó không có quan trọng cho một cái hệ thống tích hợp — chẳng hạn frontend.
- **Thầy:** Nhưng mà bây giờ là khối lượng công việc người ta đưa qua frontend cũng nhiều, trong một cái kiến trúc mới để giảm tải cho phía server. Cho nên là không thể nói rằng là server là quan trọng nhiều hơn.
- **Thầy:** Cái khối lượng công việc thì cũng khá là nặng và cũng không dễ tí nào. Chẳng hạn như là chúng ta phải học về viết các cái giao diện ứng dụng, các cái công nghệ. Rồi chúng ta lại rà soát lại cái phần mobile của mình.
- **Thầy:** Học kỳ hè vừa rồi là các bạn có học mobile đúng không? Đúng không? Có bạn nào học kỳ hè học lập trình mobile với thầy không? Có không?
- **Sinh viên:** Dạ có vài bạn học, có vài bạn chưa.
- **Thầy:** Chưa hả?
- **Sinh viên:** Dạ.
- **Thầy:** À ok. Thì chúng ta cũng phải xem lại.

### `[05:05 – 07:21]` Cơ cấu điểm & So sánh Bài tập lớn (BTL) với Khóa luận tốt nghiệp (KLTN)
- **Thầy:** Về cấu trúc môn học thì cũng như các cái môn học khác, chúng ta có một bài kiểm tra cuối kỳ, một bài giữa kỳ, ba cột thực hành, hai cột thường kỳ.
- **Thầy:** Và ở cái môn học này thì để lấy cái điểm thực hành thì thầy cho các bạn phát triển cái bài tập lớn. Về cái khối lượng công việc, phạm vi công việc và độ khó thì nó cũng ngang ngửa với một cái khóa luận tốt nghiệp.
- **Thầy:** Còn về thực tế thì nó cũng có sự khác biệt chút. Đó là yêu cầu của khóa luận tốt nghiệp thì nó đặt nặng về cái cuốn báo cáo. Chúng ta không thể nào làm cuốn báo cáo mà nó sai sót ở trong đó được. Có thể là chúng ta làm không hay lắm, nhưng mà đừng có để sai trong đó.
- **Thầy:** Các cái cuốn báo cáo thì phải được trình bày rất là chặt chẽ, cẩn thận, lên tới cả trăm trang: những cái kiến thức cơ bản, rồi phần mình tìm hiểu, phân tích thiết kế và phát triển. Còn các cái ngôn ngữ đặc tả như UML vân vân, nhiều thứ trong đó, chúng ta phải làm rất là kỹ. Các bạn phải theo giáo viên hướng dẫn để người ta hướng dẫn các bạn viết cho nó chuẩn.
- **Thầy:** Giả sử như các bạn có cái bài tập lớn này chạy ổn thì chúng ta phát triển thêm cái phần báo cáo nữa — ổn. Điểm cao hay thấp thôi chứ còn như thế là ổn, đạt yêu cầu *[đoạn âm thanh lướt nghe gần "hội/ổn đại cầu"]*.

### `[07:22 – 10:11]` Quy định nhóm, phân công & thời hạn chốt đề tài
- **Thầy:** Về cách tổ chức, cách triển khai, cách chúng ta nộp cái báo cáo về cái bài tập lớn này thì thầy cũng nói trước luôn: nhóm thì chúng ta có tối đa là ba sinh viên trong một nhóm. Nhưng mà thầy khuyến khích là các bạn đăng ký hai sinh viên trong một nhóm — thầy khuyến khích như thế thì nó ổn hơn, thì cái chất lượng công việc mình nó ok hơn. Thường ba sinh viên á thì thầy thấy rằng có một đến hai bạn là chơi không, thường là như vậy.
- **Thầy:** Rồi có cái chuyện xảy ra là người thì phụ trách mảng này, người phụ trách mảng khác mà không biết lẫn nhau, và nó mang tính chất phân tầng. Ví dụ người viết báo cáo, người viết code — cái này không được. Và chúng ta phải chia ra giống như dạng cột á, có nghĩa là giống như full-stack á, làm từ A tới Z luôn. Chúng ta chia như vậy, nghĩa là ai cũng tham gia viết báo cáo, ai cũng tham gia phân tích thiết kế, ai cũng tham gia vô code; và người này phải biết người kia, chứ không là điểm chúng ta nhận về rất là thấp.
- **Thầy:** Quá trình thực hiện thì — à, hai bạn một nhóm — thì sau ba tuần các bạn được quyền đổi nhóm nếu như mình thấy cái nhóm này mình làm việc nó không có phù hợp với mình. Các bạn có thể chuyển qua nhóm khác hoặc lập nhóm mới cũng được. Rồi thậm chí cái đề tài của mình chọn á, mình thấy rằng nó cũng không phù hợp nữa thì các bạn đổi đề tài cũng được. Và sau ba tuần là chúng ta chốt nha, không có đổi gì cả. Cái này là ráng chịu nha.
- **Thầy:** Rồi, cái thời hạn nộp thì cái buổi thực hành cuối cùng á là buổi chót. Rồi chúng ta lên chúng ta trình bày cái bài tập lớn của mình. Còn giữa kỳ với cuối kỳ thì cũng giống như các môn khác thôi.
- **Thầy:** Rồi, các bạn có hỏi gì về cái phần giới thiệu môn học không? Có không?

### `[10:30 – 11:35]` Hỏi đáp quy cách báo cáo & bảo vệ buổi cuối
- **Sinh viên:** Thầy cho em hỏi là cái buổi thực hành cuối cùng là lên giới thiệu về cái đề tài mình sẽ làm chứ không phải là...
- **Thầy:** À em hãy cầm cái cuốn báo cáo dài khoảng 17 trang thôi, nhưng mà không quá 20 trang nha. Không có in bìa, in đơn giản thôi. Không có đóng gáy, không có in bìa — in trắng đen bấm lại là được rồi. Rồi mang cái chương trình lên chạy, rồi trình bày quá trình mình làm: phân tích thiết kế rồi phát triển ứng dụng được như vậy, nó chạy như vậy thì mình trình bày ha. Em hiểu chưa?
- **Thầy:** Có bạn nào hỏi gì nữa không?

### `[11:36 – 14:47]` Chuyển sang nội dung buổi 1 & Mở W3Schools
- **Thầy:** Rồi bây giờ qua cái phần triển khai cái nội dung môn học ngày hôm nay. Thì buổi đầu tiên thì khối lượng công việc cũng mang tính chất là giới thiệu, rồi kiểm tra. Kiểm tra đây là gì? Nghĩa là thầy sẽ xem cái kiến thức của các bạn có đáp ứng được cái môn học này hay không. Thiếu sót ở chỗ nào thầy sẽ nhắc. Và thường thì các bạn thiếu rất là nhiều, thậm chí các bạn học từ nhiều cái nguồn khác nhau nữa, kiến thức nó cũng còn thiếu nữa.
- **Thầy:** Rồi bây giờ chúng ta qua cái phần đầu tiên. Hôm nay chúng ta phải học hết về HTML, CSS, rồi JavaScript, rồi Node.js — bốn phần đó. Nó nằm trong cái trang W3Schools. Rồi các bạn mở trang đó ra.
- **Thầy:** Thầy sẽ giới thiệu về một phần nào đó trong đó ha. Cái học liệu này (*learning material*) nó mang tính chất là tự học. Thì những cái khóa học này nó cũng [là] những cái công nghệ phụ trợ, hoặc là cũng có một vài phần cũng khá là nặng nhưng mà nó lại giới thiệu ngắn, ít.
- **Thầy:** Rồi, bây giờ chúng ta mở cái trang HTML ra. Với cái trang này thì các bạn dễ dàng tự học, tại vì nó cho phép mình thử ngay tại chỗ. Ví dụ ha... Ồ sorry, thầy share không có đúng, để share lại. Ồ kỳ ta... đúng không? Các bạn thấy cái màn hình HTML không?
- **Sinh viên:** Dạ thấy rồi.
- **Thầy:** Ok.

### `[14:51 – 18:34]` HTML cơ bản: thẻ `<p>`, `<table>` & 2 cách đổ dữ liệu động
- **Thầy:** Đây, ví dụ như là chúng ta học về một cái thẻ nào đó basic ha. Rồi, đây là cái thẻ này (`<p>`). Rồi các bạn thêm một cái nội dung, ví dụ như vậy, thẻ `<p>` đó là cái gì đó. Rồi các bạn gõ cái nội dung vô, các bạn chạy thử ha. Ví dụ như vậy, thì cái này nó quá là cơ bản với các bạn rồi, nên chúng ta qua cái phần kế tiếp nhé.
- **Thầy:** Thì ở cái phần HTML này hầu hết các bạn đã biết rồi. Các bạn tập trung cho thầy một số cái thẻ, ví dụ **`table`** chúng ta thường xuyên dùng này. Thì trong cái `table` nó có thẻ là `table` ha, `tr` với `td`, với thêm một cái nữa là `th`. Mấy cái này viết tắt của cái gì? `tr` — *table row* (dòng), cái bảng này nó tổ chức thành 3 dòng: 1, 2, 3. `th` là header ha — *table header*, header là chúng ta có `Company`, `Contact` với lại là `Country`. Các dòng dưới cũng vậy ha, `td` — *table data*, *table data*. Ok.
- **Thầy:** Rồi chúng ta nhập dữ liệu vào đây. Để nạp dữ liệu vào đây thì sau này ở các tuần sau chúng ta sẽ học. Thường chúng ta có hai cách:
  - Cách thứ nhất thì chúng ta dùng một cái framework nào đó để chúng ta tạo ra cái view và chúng ta *injection* — có nghĩa là chúng ta bắn dữ liệu vô dưới dạng model.
  - Còn cái dạng thứ hai mà chúng ta — giống như là *single page* (SPA) á, giống như Gmail với Google Maps á các bạn — nó không có load trang này qua trang nọ, cái trang đứng yên. Nó mới dùng cái kỹ thuật: gọi đến một cái service lấy về **JSON** và nó sẽ dùng cái **HTML DOM** để nó nạp dữ liệu vô cái này.
- **Thầy:** Thì học kỳ vừa rồi thầy cũng dạy hai lớp về lập trình web. Nói chung cái tên của nó là *Công cụ web và website...* nhưng bản chất cái môn đó là học về ứng dụng web, học đủ các thành phần cơ bản của một ứng dụng web — có cả model, view, controller, web service có đủ hết. Thì nếu như học kỳ vừa rồi mà các bạn học cái môn đó thì qua cái môn này các bạn nhẹ hơn 1/3, thậm chí hơn. Còn nếu như các bạn mà chưa học thì bây giờ phải học thôi. Ok.

### `[18:35 – 21:55]` Thẻ danh sách (`ul`/`ol`/`li`), `id` vs `class` & `form`
- **Thầy:** Bây giờ nhớ nhá, tùy ứng dụng các bạn có thể dùng một số trong này chứ không phải lúc nào chúng ta cũng dùng hết tất cả thẻ ở đây. **`list`** cũng hay dùng ha. List thì có `ul`, `li`, rồi `ol`. Thì các bạn nhớ là cái chữ `o` này nó đi với từ *ordered* nghĩa là có thứ tự; còn cái này là không có thứ tự — *unordered*. Rồi `li` là *list item*. Chúng ta thử với cái bên dưới này: thì các bạn thấy nó có thứ tự ha, có cái số thứ tự 1, 2, 3.
- **Thầy:** Rồi. Thầy nói về cái **`id`**. Thì chúng ta phải làm việc thường xuyên với những cái `id` này. Mỗi cái thẻ nó có cái `id`, và nó có một cái nữa là **`class`** — nó dùng cái class CSS nữa.
- **Thầy:** `class` thì có thể trùng, nhưng mà `id` nó không có trùng. Nghĩa là chúng ta có thể sử dụng nhiều thẻ nhưng mà cùng một `class` (nghĩa là cùng một định dạng), nhưng mà một cái thẻ nó có một cái `id` riêng. Thẻ nào mà chúng ta dùng DOM thì chúng ta kê khai cái `id`, còn không chúng ta không cần kê khai cũng được.
- **Thầy:** Ví dụ như chúng ta có một cái thẻ này, thẻ này `id` đi ở đây. Các bạn copy, các bạn paste. Chúng ta không dùng thẻ cũng được tại vì chúng ta chưa có nhu cầu. Còn khi mà các bạn có nhu cầu thì các bạn dùng `id`. Nhưng mà có một cái lưu ý là **đã dùng `id` là không để hai thẻ có cùng một `id` nha**. Tại vì ví dụ như khi chúng ta dùng DOM chúng ta tìm cái thẻ có cái `id` như vậy để load dữ liệu vào, thì cái hệ thống — cái *"V6 engine"* *[đính chính: V8 engine]* — này nó không có biết chính xác cái nào cho nên nó sẽ báo *ambiguous* *[xem thêm ghi chú kỹ thuật ở mục 3B]*.
- **Thầy:** Rồi, chúng ta qua cái phần **`form`**. Form này chúng ta dùng thường xuyên, và form này là làm cho lẹ...

### `[21:55 – 22:18]` `[Tạp âm ngoài]`
- `[Có đoạn âm thanh video ngoài lọt vào mic nói về chuyện lên kế hoạch đám cưới/bếp/xếp xe — không phải nội dung bài giảng của thầy.]`

### `[22:19 – 24:28]` HTTP Verbs (`GET / POST / PUT / DELETE`) & Luyện HTML
- **Thầy:** ...thì sẵn đây thầy cũng nhắc lại các bạn coi lại những cái HTTP verb **`GET`, `POST`, `PUT`, `DELETE`** ha. Và thực tế thì người ta có thể dùng lung tung, người ta customize, nói chung đủ thứ hết.
- **Thầy:** Còn chúng ta học ở trường thì chúng ta học rõ ràng, cơ bản, bốn cái riêng biệt. Ví dụ: khi các bạn cần lấy dữ liệu thì chúng ta dùng **`GET`**, chúng ta sửa dữ liệu thì **`PUT`**, chúng ta insert dữ liệu vào database thì dùng **`POST`**, xóa thì chúng ta dùng **`DELETE`** — rõ ràng riêng biệt.
- **Thầy:** Có một số người khi đi làm thì người ta cũng tách bạch riêng ra rõ ràng như vậy, thầy cũng thích như vậy. Còn một số người thì họ dùng những cái phương thức khác nữa, rồi họ cũng có thể dùng những phương thức này rồi họ biến tấu tùm lum hết, nói chung có đủ. Còn đối với môn học này thì thầy yêu cầu các bạn phải rõ ràng: `GET`, `POST`, `PUT`, `DELETE`, tác vụ rõ ràng.
- **Thầy:** Rồi, nhớ là về luyện tập thường xuyên. Mỗi ngày chừng 15 phút thì HTML này chừng tuần là các bạn rành hết; còn để nắm sơ qua thì một buổi là các bạn cũng nắm sơ qua rồi. Trong phần HTML này thì chúng ta tập trung vào bố cục của một trang web (phần `header`, phần `body`), rồi tập trung vào cách sử dụng các thẻ và các thuộc tính.

### `[24:28 – 29:15]` Tổng quan JavaScript: gán, `if`/boolean, kiểm thử, loop, chuỗi/số & `function`
- **Thầy:** Rồi bây giờ qua cái phần **JavaScript**. Đây, JavaScript thì một cái ngôn ngữ mà rất là khó chịu, nhưng mà cũng dễ dùng. Nó giống như tiếng Anh — cũng dễ dùng nhưng mà để học hoàn thiện nó thì rất khó, rất lâu. Ok, thì chúng ta sẽ lướt qua một số lệnh cơ bản của nó ở đây ha.
- **Thầy:** Ví dụ như thế này: gì đây? Gán ha. Ok, *assignment*. Với cái *assignment operator* `=` thì gán (*assign value to variable*). Cũng như tất cả các ngôn ngữ hiện hành trên thị trường, cái này là biểu thức (*expression*), thì phía bên trái là cái biến, phía bên phải là cái biểu thức — và tới bây giờ thầy cũng chưa thấy điều ngược lại.
- **Thầy:** Ok, tương tự như vậy ha, chúng ta có lệnh **`if`**. `if` thì cũng như các ngôn ngữ khác ha. Ngôn ngữ lập trình thì phải có `if` rồi, có gán rồi. Những cái lệnh về **`boolean`**, luận lý `true`/`false` — thực sự nó không phải dễ như vậy đâu, này cơ bản thôi. Khi nào qua phần nâng cao thì thầy sẽ chỉ cho các bạn cái phức tạp của nó ha.
- **Thầy:** Có nhiều người viết ứng dụng cơ bản thì nó chạy cũng được, nhưng mà khi bỗng một ngày nào đó tự nhiên nó có một cái giá trị lạ là bắt đầu nó xuất hiện lỗi, hoặc là khi chạy với số lượng lớn thì nó cũng xuất hiện lỗi. Cho nên là vì sao người ta mới đào tạo riêng một cái khóa học **kiểm thử phần mềm** á. Rồi một ứng dụng khi phát triển thì có kèm theo đó là cái bộ kiểm thử. Còn kiểm thử như thế nào thì cả một quá trình chúng ta phải học. Thì trong môn này thầy cũng có hướng dẫn các bạn một số cái kiểm thử cơ bản.
- **Thầy:** Rồi qua phần **loop** (lặp). Lặp thì chúng ta có `for`, `while` — thật ra biết một cái được rồi. Chúng ta biết `for` thì cũng làm được thế cho `while` ha (kèm với một điều kiện nào đó), và ngược lại.
- **Thầy:** Ok, **`continue`**. Khi học `continue` thì chúng ta nên học **`break`** trước. `break` thì nó thoát ra khỏi vòng lặp gần nhất, còn vòng lặp bên ngoài thì cũng không ảnh hưởng gì. Thì `continue` ngược lại: nó không có thoát ra, nó chạy tiếp.
- **Thầy:** Rồi, cái **`string`** là một cái vấn nạn ha. Nhiều người tưởng nó dễ mà nó không dễ tí nào, khá là phức tạp. Sử dụng đơn giản thì ok, nhưng đi chuyên sâu vào nó thì cũng khá phức tạp. Nói chung tất cả các phần trong lập trình chả có phần nào từ đầu đến cuối chỉ là đơn giản, chỉ có điều chúng ta chưa đụng phải thôi. Ngay cả **`number`** này không cũng đã học miệt mài rồi.
- **Thầy:** Rồi, **`function`** thì cái này là cái chính của nó đây. Chúng ta học kỹ về function, tham số, biểu thức, **arrow function** (hàm mũi tên) — đây là cái xu hướng mới ha.

### `[29:15 – 32:12]` HTML DOM (DOM Tree) & `document.getElementById`
- **Thầy:** Rồi đi thẳng vô đây luôn đi: "JavaDOM" — nói tắt cho lẹ của **JavaScript HTML DOM**. Các bạn có thể dùng **TypeScript** ha.
- **Thầy:** Đại loại là trang web của mình, nếu mà quy chiếu ra thì nó là cái **cây**; lần theo các cái cây thì nó sẽ ra được các thẻ. Bất cứ trang web nào các bạn nhìn thấy lung tung thẻ, nhưng những người làm quen rồi thì họ xem nó như cái cây, họ lần ra các nhánh; cuối cùng mỗi cái thẻ có một cái `id`. Thì chúng ta dùng kỹ thuật / thư viện nó tìm tới cái `id` đó.
- **Thầy:** Giống như chúng ta học lập trình / tin học căn bản có `tree`, có `list`, có `queue`, có `stack` — các bạn biết rồi ha, học rồi (*DOM tree*). Khi tổ chức thành cây thì lợi thế là **tìm kiếm nhanh**. Tại vì nếu cây chúng ta có 5 bậc thì có rất là nhiều nút: tưởng tượng có cái thân, 3 nhánh lớn, mỗi nhánh lớn có vài nhánh nhỏ, mỗi nhánh nhỏ có vài nhánh nhỏ hơn — cây đó rất nhiều lá, mà đã là cây thì tìm nhanh lắm, nhanh hơn `list`. Tất nhiên cây thì kỹ thuật lập trình phức tạp hơn, nhưng may là chúng ta có thư viện làm những việc đó cho mình ha.
- **Thầy:** Rồi chẳng hạn như chúng ta dùng thư viện là `document.getElementById(...)`: đầu tiên là [tìm] thẻ có `id` là `"demo"`, tìm ra xong rồi gán nội dung vô thì nội dung nó sẽ thay đổi — nó gán là `"Hello World"`. Trước đó không có nội dung gì. Ví dụ ở đây chúng ta có `"ABC"` đi, không cho chạy script này thì nó sẽ là `"ABC"`; thả cái script này vào thì nó ghi đè lên, ghi `"Hello World"` vô.

### `[32:14 – 34:26]` Giao tự học, tương tác lớp & kết thúc phần giảng
- **Thầy:** Rồi tương tự cho cái CSS, Node.js ha, các bạn tìm hiểu ha, tí nữa thầy sẽ quay lại kiểm tra cái năng lực của các bạn nhập môn này như thế nào. Ok, các bạn tự tìm hiểu nha. Ok không nè?
- **Thầy:** Trong lớp này có bạn nào đã học với thầy lần nào chưa? *Raise hand* lên thầy coi. Có không? ... Ừm có ba bạn nè... bốn. Bốn bạn này học với thầy môn gì rồi? Các bạn học với thầy môn gì? Bạn Dương Minh Thức học với thầy môn gì?
- **Sinh viên:** Dạ tụi em học môn phân tán. / Ờ phân tán thầy ơi.
- **Thầy:** À phân tán hả? Lâu rồi, hình như năm ngoái phải không?
- **Sinh viên:** Kỳ trước á thầy.
- **Thầy:** À kỳ trước. Ok. Hồi khóa 19 học kỳ hè vừa rồi có trăm bạn học môn lập trình Mobile, mà bây giờ cũng khóa 19 mà 100 bạn đó đi đâu hết rồi? Chắc là một số bạn đó học cái môn này rồi hay sao. Hình như năm ngoái là thầy Phương dạy đúng không?
- **Thầy:** Ok các bạn tự tìm hiểu tiếp nha: HTML, CSS, JavaScript, Node.js nha. Tí thầy quay lại nha.

### `[34:27 – 35:42]` `[Khoảng lặng tự học]`
- `[Không còn lời giảng — thời gian sinh viên tự tìm hiểu tài liệu trên lớp.]`

---

## 7. Tổng kết nhanh & Lưu ý sống còn khi học, làm BTL và thi cử

### Các mốc & con số phải nhớ (nhìn 1 giây là nắm)
- **Điểm số:** `2 thường kỳ` · `3 thực hành (BTL)` · `1 giữa kỳ` · `1 cuối kỳ`.
- **Nhóm:** `2 SV/nhóm` *(khuyến khích)* — tối đa `3 SV/nhóm`.
- **Deadline đổi nhóm / đề tài:** **Hết tuần 3 là chốt cứng.**
- **Hạn nộp & bảo vệ BTL:** **Buổi thực hành cuối cùng** (mang app chạy thật + trình bày quy trình PT-TK → phát triển).
- **Cuốn báo cáo BTL:** **~17 trang (tối đa 20 trang)** · **in trắng đen, bấm kim, KHÔNG bìa, KHÔNG đóng gáy**.
- **5 tuần đầu:** rà soát nền tảng (`HTML/CSS/JS/Node.js`, web cơ bản, `mobile`) + làm quen công nghệ mới (`ExpressJS`, `NestJS`, `MongoDB`, `GraphQL`).

### Các "bẫy" dễ mất điểm nhất cần tránh
1. **Chia việc phân tầng** (*1 người code, 1 người viết báo cáo*) → **bị chấm điểm rất thấp**. Ngay từ đầu phải chia theo module/chức năng dọc (**full-stack**: ai cũng làm phân tích thiết kế + code + báo cáo).
2. **Đóng quyển báo cáo sai quy cách / vượt 20 trang** → đi ngược yêu cầu trực tiếp của thầy.
3. **Dùng sai HTTP verbs** (`GET` xóa/sửa, `POST` lấy dữ liệu...) → môn này bắt buộc tách bạch `GET / POST / PUT / DELETE`.
4. **Trùng `id` trên HTML** khi dùng JS DOM → lỗi khó tìm khi nạp dữ liệu JSON động.
5. **Code chỉ chạy case đẹp (happy path)** → thầy nhấn mạnh sẽ dạy kiểm thử cơ bản; hãy test giá trị lạ (edge cases), null/empty, input sai kiểu và tải lớn trước khi demo.
6. **Chủ quan phần frontend hoặc mobile** → môn này chấm tính tích hợp toàn hệ thống, không chỉ backend.

### Chiến lược tận dụng tối đa cho cuối năm 4
- **Nếu định dùng BTL nâng cấp thành KLTN:** thiết kế **UML, đặc tả yêu cầu và cấu trúc báo cáo** thật chuẩn ngay từ bây giờ (tận dụng kiến thức môn *Kiến trúc & tích hợp hệ thống* đang học song song) để cuối kỳ chỉ cần mở rộng thêm phần lý thuyết/báo cáo lên chuẩn KLTN mà không phải đập đi xây lại.
- **Trước buổi thực hành kiểm tra / giữa kỳ / cuối kỳ:** ôn lại 4 mục nền móng thầy đã chỉ đích danh buổi 1: **(1) bảng & form + HTTP verbs**, **(2) `id`/`class` + DOM tree**, **(3) JS `function`/arrow function + edge cases boolean/string/number**, **(4) cách đổ JSON động vào bảng theo mô hình SPA vs view injection**.
