//Loops


// console.log("I want to contribute new concepts in AI");
// console.log("I want to contribute new concepts in AI");
// console.log("I want to contribute new concepts in AI");
// console.log("I want to contribute new concepts in AI");
// console.log("I want to contribute new concepts in AI");
// console.log("I want to contribute new concepts in AI");
// console.log("I want to contribute new concepts in AI");


// For Loop

for (let index = 1; index <= 5; index++) {
    console.log("I want to contribute new concepts in AI")        
}


// caluculate sum of 1 to N

let sum = 0, N = 5;

for(let i = 1; i <= N; i++){
    sum = sum + i;
    console.log("i = ",i);
    
}
console.log("The sum 1 to N = ",sum);

// infinite loops ---> a loop that never ends. ==> never reccomended this loop.



// While Loop

// print 3 table

let mul = 3, j = 1;
while(j <= 10){
    
    console.log("3 * ", + j + " = ", mul);
    mul = mul + 3;
    j++;
}


// do while Loop

let k = 20;
do{
    console.log("Vijayawada.........");
    k++;
    
}while(k <= 10);



let w = 1;
do{
    console.log("w = ",w);
    w++;
}while(w <= 5);


//for of loop

let str = "Andhra Pradesh";
let size = 0;
for(let i of str){
    console.log("i = ",i);
    size++;
    
}
console.log("The size of a String is ", size);

//for in loop

let student = {
    name: "Srikanth",
    age:29,
    cgpa:71,
    location:"vijawada",
    isPass: true
};

for(let key in student){
    console.log("Key = ",key, ": Value = ", student[key]);
    
}

//Practise

// print all odd numbers from 1 to 100

let M = 100;
for (let index = 1; index <= M; index++) {
    
    if(index % 2 !== 0){
        console.log("Odd Numbers from 0 to 100 are : " , index);
    } 
}


// Guess the number

// let gameNum = 25;
// let userNum = prompt("guess the game number : ");

// while (userNum != gameNum) {

//     if(userNum < gameNum){
//        userNum = prompt("You entered lesser number than the game number : ");
//     }else{

//         userNum = prompt("You entered greater number than the game number : ");
//     }
// }
// console.log("Yes it's correct.");
// alert("Congratualations");


















