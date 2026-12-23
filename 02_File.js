// Comments

// console.log("Hello Techie, What's searching?");


/*
    console.log("I am Javascript Developer");
    console.log("How can i help you...");
*/

// Operator

// 1.Arithemtic Operators

let a = 5;
let b = 2;
let c = 3;

console.log("a + b = ", a + b);
console.log("a - b = ", a - b);
console.log("a * b = ", a * b);
console.log("a / b = ", a / b);
console.log("a % b = ", a % b);
console.log("a ** b = ", a ** b);

// 2. Unary Operators 

a = a + 1;

console.log("a = ", a);



a++;     //post increment

console.log("a = ", a);

b--;

console.log("b = ", b);


//pre increment

console.log("++a = ", ++a);

//post increment

console.log("a++ = ", a++);

console.log("a = ", a);


//pre decrement

console.log("--a = ", --a);

console.log("a = ", a);

//post decrement

console.log("a-- = ", a--);

console.log("a = ", a);


// 3.Assaignment Operators

let e = 6;

e += 4; // e = e + 4
console.log("e = ",e);

e -= 2; // e = e - 2
console.log("e = ",e);

e %= 3; // e = e % 3
console.log("e = ",e);

e **= 4; // e = e ** 4
console.log("e = ",e);

// 4.Comparision Operators

let x = 5;
let y = 2;
let z = "5";  // String is converted into a number implicitly by JS.

console.log("5 == 2", x == y);
console.log("5 == 2", x != y);
console.log("5 != 5", x == z);

console.log("5 === 5", x === z);
console.log("5 !== 5", x !== z);

console.log(" 5 > 2 ", x > y);
console.log(" 5 < 2 ", x < y);

console.log(" 5 <= 2 ", x <= y);
console.log(" 5 <= 2 ", x <= y);

// 5. Logical Operators

let s = 6;
let t = 5;

let cond1 = s > t; //true
let cond2 = s === 6; // true

console.log("cond1 && cond2 = ", cond1 && cond2);





let cond3 = s < t; //false
let cond4 = s === 6; // true

console.log("cond1 && cond2 = ", cond3 && cond4);

console.log(" s || t = ",  s < t || s == 6);
console.log(" s || t = ",  s < t || s == 5);
console.log(" s || t = ",  s > t || s == 6);

console.log("!(6 < 5) = ", !(6 < 5));
console.log("!(6 > 5) = ", !(6 > 5));
console.log("!(s == 6) = ", !(s == 6));




// 6. Ternanry Operators


let man = 18;

let res = man >= 18 ? "adult" : "not adult";
console.log(res);














