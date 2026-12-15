// String , Number , boolean , Array , Object

// String
let name1 = "John";
const idcard = "125";

// Number
let age = 30;
let price = 99.99;

// Boolean
let isActive = true;

name1 = "test";

console.log(name1);

//operators + - * / %

let number1 = 5;
let number2 = 10;

let number3 = number1 + number2;
console.log("number3" + number3);

/*
== คือ เท่ากับ
!= คือ ไม่เท่ากับ
>  คือ มากกว่า
<  คือ น้อยกว่า
>= คือ มากกว่าหรือเท่ากับ
<= คือ น้อยกว่าหรือเท่ากับ
*/

let number4 = 10;
let number5 = 20;
let condition = number4 < number5; // Boolean
console.log(condition);

//if - else condition

if (number4 < number5) {
  console.log("number4 น้อยกว่า number5");
}

//if - else condition

if (number4 > number5) {
  console.log("number4 มากกว่า number5");
} else {
  console.log("number4 น้อยกว่า number5");
}
