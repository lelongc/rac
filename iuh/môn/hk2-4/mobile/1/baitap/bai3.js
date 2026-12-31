var readline = require("readline");
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function laSoNguyenTo(n) {
    if (isNaN(n) || !Number.isInteger(n) || n < 2) return false;
    for (var i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

rl.question("Nhap day so (cach nhau boi dau cach hoac dau phay): ", function (input) {
    var raw = input.trim();
    if (raw === "") {
        console.log("Ban chua nhap day so nao!");
        rl.close();
        return;
    }

    var arr = raw.split(/[\s,]+/);
    var kq = [];

    for (var i = 0; i < arr.length; i++) {
        var num = Number(arr[i]);
        if (laSoNguyenTo(num)) {
            kq.push(num);
        }
    }

    console.log("Cac so nguyen to:", kq);
    rl.close();
});
