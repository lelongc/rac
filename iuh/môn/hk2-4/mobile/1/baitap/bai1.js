var arr = [];

for (var i = 0; i < 3; i++) {
    var num = Math.floor(Math.random() * (5000 - 100 + 1)) + 100;
    arr.push(num);
}

console.log(arr);
