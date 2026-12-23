console.log("This is V.Bhanu Neventh");

console.log("I Love javaScript");

console.log('Learning react is imp')



// VARIABLES

fullName = "Bhanu Neventh";
console.log(fullName);

age = 25;
console.log(age);

height = 6;
console.log(height);

x = null; 
console.log(x);  // knows it null value 

y = undefined; 
console.log(y);  // don't know what is there 


// boolean value

isFollow = false;
console.log(isFollow);

// ---> Java script is a dynamically typed programmong language

// ---> we can store any value inside any variable, compiler

weight = "NintyFive";

weight = 100;

console.log(weight);

// '=' is an Assignment operator

// case sensitive

firstName = 'Bhanu';
firstname = 'Neventh';

console.log(firstName);
console.log(firstname);


let city = "Hyderabad";
let state = "Telangana";

console.log(city);
console.log(state);

// --->var is not a good prgming practise since in es6 has some new rules.

var years = 25;
var years = 26;
var years = 27;

console.log(years);

let old = 25;
// let old =26;  // let variable can't be re declare.
old = 26;  // let variable can be updated.
old = 27;
console.log(old);

const aadharNumber = 34768184;
// const aadharNumber = 34768185; // const variable can't be re declared.
// aadharNumber = 345665432; //const variable cant be updated.
console.log(aadharNumber);

let d;  // let variable need not be initialise.
console.log(d);

// const e; // const variables must be initialise
// console.log(e);


{
    let i = 5;
    console.log(i);

    // let i = 10; // can't redefine inside a block.

}

{
    let i = 10;
    console.log(i); // but can  redefine in another block.
    
}


//DATA TYPES

//number

let n = 19;
console.log(n);
console.log(typeof(n));

let m = 18.50;
console.log(m);
console.log((typeof m));


//string

let o = "Kajal";
console.log(o);
console.log(typeof(o));


//boolean

let p = true;
console.log(p);
console.log(typeof(p));

//bigint

let q = BigInt("12345567");
console.log(q);
console.log(typeof(q));

let r = Symbol("Hello!");
console.log(r);
console.log(typeof(r));

// Non - Primitives

// Objects

const Student = {
    fullName : "Vengala Bhanu Neventh",
    age : 25,
    cgpa : 7.1,
    isPass : true
};

console.log(Student);
console.log(typeof(Student));


console.log(Student.age);
console.log(Student["cgpa"]);


Student["cgpa"] = Student["cgpa"] + 1.5; // we can updarte the key values in const obj but we can't update the values in const variables.
console.log(Student.cgpa);





