![1798695736388](image/note-slide/1798695736388.png)![1798695775885](image/note-slide/1798695775885.png)![1798695792443](image/note-slide/1798695792443.png)![1798695820141](image/note-slide/1798695820141.png)![1798695837903](image/note-slide/1798695837903.png)![1798695849521](image/note-slide/1798695849521.png)![1798695867425](image/note-slide/1798695867425.png)![1798695877142](image/note-slide/1798695877142.png)![1798695886861](image/note-slide/1798695886861.png)![1798695896748](image/note-slide/1798695896748.png)![1798695908645](image/note-slide/1798695908645.png)![1798695918503](image/note-slide/1798695918503.png)![1798695928892](image/note-slide/1798695928892.png)![1798695945346](image/note-slide/1798695945346.png)![1798695958584](image/note-slide/1798695958584.png)![1798695969788](image/note-slide/1798695969788.png)![1798695981469](image/note-slide/1798695981469.png)


---

# React Native Syntax (JavaScript Basics - CS380)

## 1. Biến & Kiểu dữ liệu (Variables)
- Khai báo bằng từ khóa `var` (phân biệt chữ hoa/thường): `var name = expression;`
- **Loosely typed** (không cần chỉ định kiểu), gồm các kiểu: `Number`, `Boolean`, `String`, `Array`, `Object`, `Function`, `Null`, `Undefined`.
- Kiểm tra kiểu của biến bằng toán tử `typeof`.

```js
var clientName = "Connie Client";
var age = 32;
var weight = 127.4;
```

## 2. Kiểu số (Number) & Đối tượng `Math`
- Số nguyên và số thực dùng chung một kiểu `Number` (không tách `int` và `double`).
- Toán tử tương tự Java: `+`, `-`, `*`, `/`, `%`, `++`, `--`, `=`, `+=`, `-=`, `*=`, `/=`, `%=` (thứ tự ưu tiên tương tự Java).
- Nhiều toán tử tự động ép kiểu: `"2" * 3` → `6`.

```js
var enrollment = 99;
var medianGrade = 2.8;
var credits = 5 + 4 + (2 * 3);
```

- **Đối tượng `Math`**:
  - **Methods**: `abs`, `ceil`, `cos`, `floor`, `log`, `max`, `min`, `pow`, `random`, `round`, `sin`, `sqrt`, `tan`.
  - **Properties**: `E`, `PI`.

```js
var rand1to10 = Math.floor(Math.random() * 10 + 1);
var three = Math.floor(Math.PI);
```

## 3. Chú thích (Comments)
Cú pháp giống Java:
```js
// single-line comment
/* multi-line comment */
```
> Nhắc lại 4 cú pháp comment phổ biến:
> - HTML: `<!-- comment -->`
> - CSS / JS / PHP: `/* comment */`
> - Java / JS / PHP: `// comment`
> - PHP: `# comment`

## 4. Giá trị đặc biệt: `null` & `undefined`
- `undefined`: biến chưa được khai báo hoặc chưa tồn tại.
- `null`: biến đã tồn tại nhưng được gán tường minh giá trị rỗng (`null`).

```js
var ned = null;
var benson = 9;
// ned là null, benson là 9, caroline là undefined
```

## 5. Toán tử logic & So sánh (Logical Operators)
- Toán tử: `>`, `<`, `>=`, `<=`, `&&`, `||`, `!`, `==`, `!=`, `===`, `!==`.
- Hầu hết toán tử tự động ép kiểu:
  - `5 < "7"` → `true`
  - `42 == 42.0` → `true`
  - `"5.0" == 5` → `true`
- **So sánh nghiêm ngặt (`===`, `!==`)**: kiểm tra cả **kiểu dữ liệu** lẫn **giá trị**:
  - `"5.0" === 5` → `false`

## 6. Kiểu Boolean & Câu lệnh điều kiện (`if/else`)
- Cấu trúc `if / else if / else` giống hệt Java; JS cho phép hầu như mọi giá trị làm điều kiện.
- **Falsy values**: `0`, `0.0`, `NaN`, `""`, `null`, `undefined`.
- **Truthy values**: tất cả các giá trị còn lại.
- Ép kiểu sang Boolean tường minh: `Boolean(otherValue)` hoặc `!!(otherValue)`.

```js
var iLike190M = true;
var ieIsGood = "IE6" > 0; // false
if ("web development is great") { /* true */ }
if (0) { /* false */ }

if (condition) {
    statements;
} else if (condition) {
    statements;
} else {
    statements;
}
```

## 7. Vòng lặp (`for`, `while`, `do...while`)
Cú pháp và từ khóa `break`, `continue` hoạt động giống Java.

```js
// for loop
var sum = 0;
for (var i = 0; i < 100; i++) {
    sum = sum + i;
}

var s1 = "hello";
var s2 = "";
for (var i = 0; i < s1.length; i++) {
    s2 += s1.charAt(i) + s1.charAt(i);
}
// s2 = "hheelllloo"

// while & do...while
while (condition) {
    statements;
}

do {
    statements;
} while (condition);
```

## 8. Hộp thoại (Popup Boxes)
```js
alert("message");   // Hiển thị thông báo
confirm("message"); // Trả về true (OK) hoặc false (Cancel)
prompt("message");  // Trả về chuỗi người dùng nhập vào
```

## 9. Mảng (Arrays)
- Có thể dùng như nhiều cấu trúc dữ liệu: list, queue, stack...
- Khai báo và gán phần tử:

```js
var ducks = ["Huey", "Dewey", "Louie"];
var stooges = [];       // length = 0
stooges[0] = "Larry";   // length = 1
stooges[1] = "Moe";     // length = 2
stooges[4] = "Curly";   // length = 5
stooges[4] = "Shemp";   // length = 5
```

- **Methods phổ biến**: `concat`, `join`, `pop`, `push`, `reverse`, `shift`, `slice`, `sort`, `splice`, `toString`, `unshift`.
  - `push` / `pop`: thêm / xóa ở **cuối** mảng.
  - `unshift` / `shift`: thêm / xóa ở **đầu** mảng.
  - `shift` và `pop` trả về phần tử vừa bị xóa.

```js
var a = ["Stef", "Jason"]; // Stef, Jason
a.push("Brian");           // Stef, Jason, Brian
a.unshift("Kelly");        // Kelly, Stef, Jason, Brian
a.pop();                   // Kelly, Stef, Jason
a.shift();                 // Stef, Jason
a.sort();                  // Jason, Stef
```

## 10. Chuỗi (String)
- Khai báo bằng dấu ngoặc kép `""` hoặc ngoặc đơn `''`.
- `length` là **thuộc tính** (property), không phải method như trong Java.
- Nối chuỗi bằng `+`: `1 + 1` → `2`, nhưng `"1" + 1` → `"11"`.
- **Escape sequences** (giống Java): `\'`, `\"`, `\&`, `\n`, `\t`, `\\`.
- **Methods phổ biến**: `charAt`, `charCodeAt`, `fromCharCode`, `indexOf`, `lastIndexOf`, `replace`, `split`, `substring`, `toLowerCase`, `toUpperCase`.
  - `charAt` trả về một `String` độ dài 1 (JS không có kiểu `char`).

```js
var s = "Connie Client";
var fName = s.substring(0, s.indexOf(" ")); // "Connie"
var len = s.length;                         // 13
var s2 = 'Melvin Merchant';

// Truy cập ký tự
var firstLetter = s[0];                  // Lỗi trên IE cũ
var firstLetter = s.charAt(0);           // Hoạt động tốt trên IE
var lastLetter = s.charAt(s.length - 1);
```

- **Chuyển đổi giữa Number và String**:
```js
var count = 10;
var s1 = "" + count;                     // "10"
var s2 = count + " bananas, ah ah ah!";  // "10 bananas, ah ah ah!"
var n1 = parseInt("42 is the answer");   // 42
var n2 = parseFloat("booyah");           // NaN
```

- **Tách và ghép chuỗi (`split` & `join`)**:
  - `split(delimiter)`: tách chuỗi thành mảng theo ký tự phân cách (hỗ trợ cả regex).
  - `join(delimiter)`: ghép mảng thành một chuỗi với ký tự phân cách ở giữa.

```js
var s = "the quick brown fox";
var a = s.split(" "); // ["the", "quick", "brown", "fox"]
a.reverse();          // ["fox", "brown", "quick", "the"]
s = a.join("!");      // "fox!brown!quick!the"
```
