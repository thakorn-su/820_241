/*
*&&
*||
*! not
* /

let number1 = 10;
let number2 = 20; 

// true || false
let result = !(number1 > 5) || (number2 < 10);
console.log(result);

//loop while for
/*
let counter = 0;
while (counter <= 9) {
    console.log("HI");
    counter++;
}

for (let i = 0; i <= 9; i++) {
    console.log("HI");
}
*/
//array
let age = [10, 20, 30, 40, 50];
console.log(age[0]);
console.log(age[2]);

//แทนที่
age[0] = 15;
console.log(age[0]);

//ต่อ array
age.push(60);
console.log(age);

age.pop();
console.log(age);

let ages = [30, 10, 20, 50, 40];
ages.sort();
console.log(ages);

let name_list = ["john", "mike","jane"];
console.log(name_list);

name_list.push("peter");
console.log(name_list);

console.log(name_list.length);
console.log(name_list[0]);

//object

let age1 = 20;
let name1 = "john";
let grade1 = "A";

let age2 = 22;
let name2 = "jane";
let grade2 = "B";

let student1 = [{
    age: 20,
    name: "john",
    grade: "A"
},{
    age: 22,
    name: "jane",
    grade: "B"
}];

for (let i = 0; i < student1.length; i++) {
    console.log(student1[i].name);
    console.log(student1[i].age);
    console.log(student1[i].grade);
}

student1.push({
    age: 21,
    name: "mike",
    grade: "C"
});

//array + object

let score= 50
let grade = ''

function calculateGrade(score) {
if (score >= 90) {
    grade = 'A';
} else if (score >= 80) {
    grade = 'B';
} else if (score >= 70) {
    grade = 'C';
} else if (score >= 60) {
    grade = 'D';
} else {
    grade = 'F';
}   
return grade;
}
let grade15 = calculateGrade(score);
console.log(`Score: ${score}, Grade: ${grade15}`);

let score2 = [85, 95, 75, 65];

for (let i = 0; i < score2.length; i++) {
    console.log('Score',score2[i])
}

score2.forEach((s) => {
    console.log('Score',s)
});

score2 = score2.map((s) => {
    return s * 2;
});
console.log('Doubled Scores:', score2);