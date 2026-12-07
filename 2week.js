let myAge = 17;
const myName = "Leyla";
const isStudent = true;
let city = "Taraz";
city = "Almaty";

console.log(myAge, myName, isStudent, city);

//   сан

let price = 1200;
const a = 3;
console.log(price * a);

const c = 17;
const b = 5;
console.log(c % b);

const y = 17;
const u = 5;
console.log(y / u);

let age = 16;
let d = age >= 18;
console.log(d);
age++;
console.log(age);

const n = 10 === "10";
console.log(n);
const m = 10 === 10;
console.log(m);

let lives = 3;
lives++;
console.log(lives);
lives--;
console.log(lives);

let money = 100;
money += 50;
money -= 30;
console.log(money);

let x = 5;
x *= 10;
x /= 2;
console.log(x);

//   if else

const Age = 12;
if (Age < 18) {
  console.log("Камелет жаска толмаган");
} else {
  console.log("Ересек");
}

const score = 85;
if (score >= 90) {
  console.log("Ote jaksy");
} else if (score >= 70) {
  console.log("Jaksy");
} else if (score >= 50) {
  console.log("Kanagatty");
} else {
  console.log("Dayndalu kerek");
}

let agee = 19;
let hasTiket = true;

if (agee >= 18 && hasTiket === true) {
  console.log("You can get");
} else {
  console.log("You can not get");
}

const isStudentt = "work";

if (
  isStudentt === "school" ||
  isStudentt === "university" ||
  isStudentt === "collage"
) {
  console.log("Is Student");
} else {
  console.log("Isn't Student");
}

//   цикл for

for (let i = 1; i <= 5; i++) {
  console.log(i);
}

for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0 && i % 2 !== 0) {
    console.log(i);
  }
}

sum = 0;
for (let i = 1; i <= 100; i++) {
  console.log((sum = sum + i));
}

// Function

function hello(name) {
  console.log("hello" + " " + name);
}

Hello("Leyla");
Hello("Kundyz");

function add(q, w) {
  console.log(q + w);
}
add(5, 3);

function add(q, w) {
  return q + w;
}
const result = add(5, 3);
console.log(result);

function add(a, b) {
  return a + b;
}

console.log(add(2, 3));
console.log(add(10, 20));

//   function multiply(a, b) {
//     return a * b;
//   }
const multiply = (a, b) => {
  return a * b;
};

console.log(multiply(4, 5));

//   Final

function add(a, b) {
  return a + b;
}

console.log(add(5, 3));
console.log(add(10, 20));

function checkAge(age) {
  if (age >= 18) {
    return "Ересек";
  } else {
    return "Кәмелетке толмаған";
  }
}

console.log(checkAge(20));
console.log(checkAge(15));

const multiplyy = (a, b) => {
  return a * b;
};

console.log(multiplyy(4, 5));

// 2week

const schools = ["KTL", "Darn", "Nish"];
schools.push("Tilu");
console.log(schools);

const school = ["KTL", "Darn", "Nish"];
school.push("Tilu");
console.log(school[school.length - 1]);

// const numbers = (1, 2, 3, 4, 5);
// numbers.push(6);
// console.log(numbers[numbers.length - 1]);

const Worker = {
  name: "Leyla",
  age: 17,
  city: "Taraz",
};
Worker.age = 18;
console.log(Worker.age);

const phone = {
  firma: "samsung",
  model: "A55",
  price: 160000,
};

phone.price = 150000;
console.log((phone.price *= 0.5));

// forEach, map
const students = ["Leyla", "Kundyz", "Ainur"];

students.forEach(function (student) {
  console.log(student);
});

students.forEach((eachoher) => console.log(eachoher));

const myNumbers = [1, 2, 3, 4, 5];
const dubeled = myNumbers.map((myNumber) => {
  return myNumber * 2;
});
console.log(dubeled);

const san = [3, 6, 9, 12, 15];
const esep = san.map((esepteu) => {
  return esepteu * 3;
});

console.log(esep);

const citys = ["Almaty", "Astana", "Shymkent"];
citys.push("Taraz");
// console.log(citys);
const upperName = citys.map((upper) => {
  return upper.toUpperCase();
});

console.log(upperName);

// 1 task

const teachers = [
  { name: "Aruzhan", subjekt: "Web", age: 22 },
  { name: "Galymjan", subjekt: "Design", age: 27 },
];

teachers.forEach(function (teacher) {
  console.log(teacher.name);
});

const teacherS = teachers.map((teacher) => {
  return teacher.name.toUpperCase();
});
console.log(teacherS);

const AGE = teachers.map((agee) => {
  return agee.age * 2;
});
console.log(AGE);

console.log(teachers[0]);

const Actors = [
  { name: "asdfg", surName: "asdfghj", age: 33 },
  { name: "qwert", surName: "asdfghj", age: 12 },
  { name: "zxcvbn", surName: "asdfghj", age: 23 },
];

const older = Actors.filter((old) => {
  return old.age >= 18;
});
console.log(older);
const old = Actors.find((fold) => {
  return fold.age >= 18;
});
console.log(old);

const products = [
  { name: "Phone", price: 150000 },
  { name: "Mouse", price: 5000 },
  { name: "Laptop", price: 350000 },
  { name: "Keyboard", price: 15000 },
];
const expensive = products.filter((exp) => {
  return exp.price >= 10000;
});
console.log(expensive);
const chiper = products.find((chip) => {
  return chip.price <= 10000;
});
console.log(chiper);

const name = "Leyla";
const jasy = 17;
console.log("Menyn atym " + name + ", jasym " + jasy + "de");
console.log(`Menym atym ${name}, jasym ${jasy}`);

const o = 12;
const p = 34;
console.log(`Equal= ${o * p}`);

const Workerr = {
  namee: "Aza",
  ageee: 23,
  cityy: "Almaty",
};
const { namee, ageee, cityy } = Workerr;
console.log(namee);
console.log(ageee);

const phonee = {
  marka: "apple",
  gb: 256,
  year: 2026,
  from: "USA",
};
const jsonData = JSON.stringify(phonee);
console.log(jsonData);
console.log(typeof jsonData);

let mean = "";

for (let i = 0; i <= 5; i++) {
  mean += "*";
  console.log(mean);
}

const number = [1, 2, 3, 4, 5];
let meean = "";
number.forEach(() => {
  meean += "*";
  console.log(meean);
});

const semya = [
  { name: "1", jas: 4 },
  { name: "2", jas: 6 },
  { name: "3", jas: 8 },
  { name: "4", jas: 16 },
];
console.log(semya);
const wert = semya.map((school) => {
  return (school.jas += 3);
});
console.log(wert);

const qwert = wert.filter((school) => {
  return school >= 7 && school <= 18;
});
console.log(qwert);
