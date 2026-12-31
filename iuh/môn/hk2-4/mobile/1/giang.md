# Ghi chép & Phân tích Buổi 1 — Môn Lập trình Di động (React Native)

- **Ngày học:** 31/12/2026
- **Nguồn âm thanh:** `./baigiang/1.mp3` *(1h56p51s, 53.5 MB; đoạn 1.6 phút cuối từ `01:20:00` trở đi đã cắt riêng tại `./baigiang/1_doan_cuoi_sua_bai.mp3`)*
- **Slide & Note kèm theo:** `./note-slide.md`, `./bai.md`, `../slide/3.Chapter 2_Syntax.pdf`

---

## 1. Tóm tắt những gì thầy nói & chốt trong Buổi 1

### Thông tin chung & Định hướng môn học
- **Ngôn ngữ / Framework:** Chọn **React Native** vì viết một lần chạy được trên cả **Android** và **iOS** (thuận tiện cho sinh viên dùng cả Windows lẫn MacBook).
- **Lịch 2 tuần đầu:** Học online. **Tuần sau** mới bắt đầu giảng kỹ **kiến trúc React Native**, hướng dẫn **cài đặt môi trường** và bắt đầu **thực hành**.
- **Mục tiêu Buổi 1:**
  1. Ôn nhanh cú pháp cơ bản JavaScript (nền tảng của React Native, dùng bộ slide `CS380`).
  2. Làm **3 bài tập trên lớp** bằng **VS Code** để thầy đánh giá trình độ lập trình của lớp (khá hay yếu) làm cơ sở dạy các buổi sau.
- **Định hướng về sau:** Hướng tới viết theo **Hướng đối tượng (OOP)** *(chưa dạy ngay buổi 1)*.

### Quy định nộp bài & Tài liệu LMS
- **Khung chat bị khóa:** Do sinh viên vào phòng bằng mã nên không chat được (*"Chat isn't available"*).
- **Nộp bài lên LMS:** Thầy tạo thư mục **`Bài tập ngày 31 tháng 12`** trên **LMS** — viết xong bài nào up lên đó để thầy vào xem.
- **Định dạng nộp (Hỏi – Đáp trực tiếp):**
  - *Sinh viên hỏi:* "Tụi em chụp code, chụp kết quả hay copy code ạ?"
  - *Thầy chốt:* **"Gửi hết nguyên cái file code luôn em, nguyên một cái bài luôn. Ta phải gửi code cho tôi xem chứ!"**
- **Slide trên LMS:** Dung lượng file slide lớn mà LMS giới hạn tối đa **10 MB**, nên thầy tách nhỏ và đã up trước **Phần 1** lên LMS cho lớp tải xem thêm.

---

## 2. Tóm gọn nội dung giảng (đối chiếu `./note-slide.md`)

File `./note-slide.md` đã ghi rất đầy đủ và chuẩn theo slide *Chapter 2 Syntax (CS380)* gồm 10 mục chính:
1. **Biến & kiểu dữ liệu:** `var`, *loosely typed* (không cần khai báo kiểu, tự suy luận theo giá trị gán), kiểm tra kiểu bằng `typeof`.
2. **Số (`Number`) & `Math`:** Gộp chung số nguyên & số thực; toán tử tự ép kiểu (`"2" * 3 = 6`); `Math.random()`, `Math.floor()`, `Math.sqrt()`, `Math.PI`, `Math.E`...
3. **Comments:** `//`, `/* ... */` (nhắc kèm HTML `<!-- -->`, CSS/JS/PHP `/* */`, PHP `#`).
4. **`null` vs `undefined`:** `null` là biến đã tồn tại nhưng gán rỗng; `undefined` là chưa khai báo / chưa có giá trị.
5. **So sánh:** `==` tự ép kiểu (`5 < "7"` là `true`, `"5.0" == 5` là `true`); **`===` và `!==`** so sánh chặt cả **giá trị lẫn kiểu** (`"5.0" === 5` là `false`).
6. **`if / else` & Truthy/Falsy:** Các giá trị mặc định là `false`: `0`, `0.0`, `NaN`, `""`, `null`, `undefined`; ép kiểu tường minh bằng `Boolean(x)` hoặc `!!x`.
7. **Vòng lặp:** `for`, `while`, `do...while`, `break`, `continue` giống Java.
8. **Hộp thoại (trên trình duyệt):** `alert()`, `confirm()` (trả `true`/`false`), `prompt()` (trả chuỗi nhập vào).
9. **Mảng (`Array`):** `push`/`pop` ở **cuối mảng**; `unshift`/`shift` ở **đầu mảng**; `sort`, `reverse`, `concat`, `join`, `slice`, `splice`, `toString`.
10. **Chuỗi (`String`):** Dùng `""` hoặc `''`, `length` là thuộc tính (không có `()`), `charAt`, `substring`, `indexOf`, `parseInt`, `parseFloat`, `split` (tách chuỗi thành mảng), `join` (ghép mảng thành chuỗi).

> **Lưu ý kỹ thuật nhỏ (đính chính 2 chỗ thầy lỡ miệng khi giảng nhanh):**
> - React Native do **Meta (Facebook)** phát triển (trong buổi thầy lỡ miệng nói Apple rồi nhắc Facebook dùng).
> - `pop()` lấy/xóa phần tử ở **cuối mảng**, còn `shift()` lấy/xóa phần tử ở **đầu mảng** (`note-slide.md` ghi đã chuẩn).

---

## 3. Phân tích Đề bài (`./bai.md`) & Soát code 3 bài tập (`./baitap/`)

### Đề bài Buổi 1 (dùng VS Code)
1. Tạo 1 mảng gồm 3 phần tử có giá trị ngẫu nhiên từ `100` đến `5000` và hiển thị.
2. Tính `n!` với `n` nhập vào từ bàn phím và hiển thị kết quả.
3. Hiển thị các số nguyên tố từ 1 dãy số nhập vào và hiển thị kết quả.

### Soát từng file bài làm hiện có

| File | Trạng thái | Chi tiết |
|---|---|---|
| `./baitap/bai1.js` | ✅ **Ổn** | Công thức `Math.floor(Math.random() * (5000 - 100 + 1)) + 100` sinh đúng 3 số nguyên trong `[100, 5000]`, dùng `var` + `arr.push()` đúng bài giảng. |
| `./baitap/bai2.js` | ✅ **Đã sửa & test** | Đã thêm kiểm tra `raw === "" \|\| isNaN(n) \|\| !Number.isInteger(n) \|\| n < 0`, xử lý đúng `0! = 1` và báo lỗi khi nhập chữ, số âm hoặc số thực. |
| `./baitap/bai3.js` | ✅ **Đã sửa & test** | Đã vá lỗi `laSoNguyenTo(NaN)` trả về `true`, tối ưu vòng lặp tới `Math.sqrt(n)`, tách chuỗi bằng `raw.split(/[\s,]+/)` và ép kiểu bằng `Number()` để loại số thực/chữ/dấu cách thừa. |

#### Cách vá gọn lỗi `NaN` ở `bai3.js` (nếu cần sửa trước/sau khi nộp)
```js
function laSoNguyenTo(n) {
    if (isNaN(n) || !Number.isInteger(n) || n < 2) return false;
    for (var i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}
// Khi tách chuỗi nhập vào: dùng regex tách mọi khoảng trắng/dấu phẩy & bỏ chuỗi rỗng
var arr = input.trim().split(/[\s,]+/);
var num = Number(arr[i]);
```

*(Ghi chú: File ghi âm `1.mp3` dài `1h56p51s`, phần cuối sau `01:20:00` còn ~1.6 phút nói ở hai mốc `01:37:13` và `01:53:54` đã được cắt sẵn thành `./baigiang/1_doan_cuoi_sua_bai.mp3` — nếu muốn đối chiếu thêm lời thầy nhận xét cuối giờ thì gửi file nhỏ đó lên để cập nhật bổ sung vào đây.)*
