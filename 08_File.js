// Functions


//First Function

//function definition
function myFirstFunction(){
    console.log("Welcome to Functions Topic!!!!!!");
    console.log("We are Learning this topic now....");  
}

//function call
myFirstFunction();



//Second Function

function mySecondFunction(msg){
    //parameter -> input //variable inside a function
    console.log(msg);  
}


mySecondFunction("I Love JavaScript.."); //argument ---> variable inside a functionn call

//sum of two numbers
function myThirdFunction(a,b) {
    console.log(a+b);    
}

myThirdFunction(2,302);


//multiplication of two numbers

function myFourthFunction(c,d) {

    //local variables c,d ---> scope : inside a block of this function only
    e = c * d;
    console.log("Before return statement");
    return e; 
    console.log("after return statement");
    // after return statement no lines of code will be execute.
}

let mult = myFourthFunction(2,3);
console.log(mult);


// division function

/*
function myFifthFunction(f,g){
    return f % g;
}

function mySixthFunction(f,g) {
    return f / g;
}

*/

// the above function can be written in compacted form.

function myFifthFunction(f,g){
    return f % g;
}

//arrow function part of modern javascript
const arrowDivision = (f,g) => {
    console.log(f % g);    
}

arrowDivision(70,20);

function mySixthFunction(f,g) {
    return f / g;
}


let arrowMultiplication = (f,g) => {
   console.log(f / g);
   
}

arrowMultiplication(70,20);


// retrun number of vowes

function countVowels(sentence) {

    let count = 0;
    for (const word of sentence) {
            if(word === 'a' || word=== 'e'|| word=== 'i'|| word=== 'o'|| word=== 'u')
                count++;  
    }
    console.log(count);

    
}

countVowels("Bhanu Neventh");

// create the above fucntion with arrow function.

const countVowelss = (sentence) =>{
    let count = 0;
    for (const word of sentence) {
            if(word === 'a' || word === 'e'|| word === 'i'|| word === 'o'|| word === 'u')
                count++;  
    }
    console.log(count);
}

countVowelss("Bhanu Neventh");



//forEach Loop in Array  is a method. 

function abcd() {
    console.log("Hello");
    
}
function myFunct(abcd) {
    return abcd;
}



let arrrrrrrrrrr = [1,2,3,4,5];

    arrrrrrrrrrr.forEach(function printVal(val){
        console.log(val);   

})


let arr = ["pune","mumbai","delhi"];

arr.forEach((val) => {
    console.log(val.toUpperCase());
    
})

//callback functions

let nums = [2,4,7];

let calSquare = (num) => {
    console.log(num * num);
    
};

nums.forEach(calSquare);

//  important array methods

//map:

let num = [67,53,39];

let newArr = num.map((val) => {
    return val * 2;
});

console.log(newArr);

//filter:

let evennumbers = [1,2,34,45,5,6,7,8,9];

let evenArr = evennumbers.filter((val) => {
    return val % 2 === 0;
});

console.log(evenArr);

//reduce :

let arrn = [1,2,3,4,5];

const otp = arrn.reduce((res,cur) => {
    return res + cur;
});
console.log(otp);

let arrnn = [1,2,3,4,5];
const lar = arrnn.reduce((res, cur) => {
    return res > cur ? res:cur;
});
console.log(lar);





let markss = [89,94,39,23,82];

const toopers = markss.filter((val) => {

    return val > 80;
});

console.log(toopers);



let mem = prompt("enter a number : ");

let myArrys = [];

for(let i = 1; i <= mem; i++){
    myArrys[i - 1] = i;
}

console.log(myArrys);

let add = myArrys.reduce((res,cur) => {
    return res + cur;
});

console.log("SUM ",add);


let fct = myArrys.reduce((res,cur) => {
    return res * cur;
});

console.log("PROD ", fct);

