do {
    var num = +prompt("Введите число");
    if (isNaN(num) || num < 0) {
      alert("Ошибка ввода");
    }
} while (isNaN(num) || num < 0);

let sum = 0; 
if (num % 2 == 0) {
    for (let i = 0; i <= num; i += 2) {
        sum += i;   
    }
} else {
    num = num - 1;
    for (let i = 0; i <= num; i += 2) {
        sum += i;   
    }
}
console.log("Сумма четных чисел равна " + sum);


