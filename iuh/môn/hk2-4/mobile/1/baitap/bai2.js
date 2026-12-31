var readline = require("readline");
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Nhap n: ", function (input) {
    var raw = input.trim();
    var n = Number(raw);

    if (raw === "" || isNaN(n) || !Number.isInteger(n) || n < 0) {
        console.log("Vui long nhap mot so nguyen khong am (n >= 0)!");
        rl.close();
        return;
    }

    var gt = 1;
    for (var i = 1; i <= n; i++) {
        gt = gt * i;
    }

    console.log(n + "! = " + gt);
    rl.close();
});
