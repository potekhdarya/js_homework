// 1

let university = 'HSE';

alert(`hello ${1}`);

alert(`hello ${'university'}`);

alert(`hello ${university}`);

// скрипт выводит во всех случаях интерполяцию ${}
// в первой строке просто число, во второй текст, в третьей переменная, которую задали

// 2

let userColor = prompt('Какой твой любимый цвет?');
alert(`${userColor}? Мой тоже!`);

// 3

console.log(6 / '3');
console.log('2' * '3');
console.log('2' + '3');
console.log(4 + 5 + 'px');
console.log('px' + 4 + 5);
console.log(4 + 5 + 'px' + 4 + 5);
console.log('4' - 2 / 2);
console.log('4px' - 2);
console.log('-9' - 5);
console.log(null + 1);
console.log(undefined + 1);

//  2
//  6
//  23
//  9px
//  px45
//  9px45
//  3
//  NaN (минус рабоает только с числами)
//  -14
//  1 (null == 0)
//  NaN (undefined == значение не определено, невозможно выполнить операцию)

// джс может преобразовать число в кавычках (строку) в обычное число, но в случае с + он выполняет склеивание
// если цепочке операций + появляется строка, всё что после неё тоже становится строками и склеивается

// 4

console.log(5 > 4); // true
console.log('ананас' > 'яблоко'); // false — сравнение лексикографически (по юникоду), а < я
console.log('2' > '12'); // true — сравнение строк, а не чисел
console.log(undefined == null); // true — при нестрогом сравнении
console.log(undefined === null); // false — при строгом сравнении, разные типы

// 5

checkYear();

function checkYear() {
  let year = prompt('Какой сейчас год?');

  if (year == '2024') {
    alert('Верно!');
  } else {
    alert('Не знаете? 2024!');
  }
}

// 6

alert(null || 2 || undefined); // 2 — среди ложных значений выявлено истинное и возвращено с оператором ИЛИ ||
alert(1 && null && 2); // null — среди истинных значений вернул ложное с помощью оператора И &&

// 7

userAge();

function userAge() {
  let age = prompt('Сколько вам лет?');

  if (age >= 14 && age <= 90) {
    alert('Ваш возраст в диапазоне от 14 до 90');
  } else {
    alert('Ваш возраст вне диапазона');
  }
} // (age >= 14 && age <= 90) оба условия должны быть истинными одновременно

// 8

checkLogin();

function checkLogin() {
  let login = prompt('Кто там?');

  if (login === 'Админ') {
    let password = prompt('Пароль?');

    if (password === 'Я главный') {
      alert('Здравствуйте!');
    } else if (password === '' || password === null) {
      alert('Отменено');
    } else {
      alert('Неверный пароль');
    }
  } else if (login === '' || password === null) {
    alert('Отменено');
  } else {
    alert('Я вас не знаю');
  }
}
