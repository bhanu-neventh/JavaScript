// ARRAYS:


// let marks_student1 = 97;
// let marks_student2 = 97;

// let marks = {

//     stud1 : 97,
//     stud2 : 98,

// }

    // Array is usefull for linear type of values.

    // Array is internally an Object only inside JS.

let marks = [97,98,95,92,93,91];
console.log(marks);
console.log(marks.length);
marks[2] = 59;
console.log(marks);
   

let heroes = ["Shaktiman","hulk","Bhanu","Allu Arjun"];
console.log(heroes);
console.log(typeof heroes);

console.log(heroes[1]);
console.log(heroes[5]);
heroes[2] = "Neventh";
console.log(heroes);

// Arrays are muttable.


// Looping : print all elements of an array

for(let idx = 0; idx < heroes.length; idx++){

    console.log(heroes[idx]);
    
} 

//for of

for(let ele of heroes){
    console.log(ele);
    
}

let cities = ["Delhi", "Mumbai","Hyderabad", "Vizag"];
for(let city of cities){
    console.log(city);
    
}



//Average of marks of the entire class

let marks1 = [85,34,98,79,23];

let sum1 = 0;

for(let val of marks1){

    sum1 = sum1 + val;
   
    
}

let avg = sum1 / marks1.length;
console.log(`avg marks of a class = ${avg}`);

// methods

let foodItems = ["potato", "apple", "litchi", "tomato"];

console.log(foodItems);


//push
foodItems.push("chips");

console.log(foodItems);

foodItems.push("Onions", "Drumsticks");

console.log(foodItems);

//pop

foodItems.pop();

console.log(foodItems);

let deleted = foodItems.pop();

console.log(deleted);

// toString

console.log(foodItems);

console.log(foodItems.toString());

console.log(foodItems);

// concat : joins multiple arrays into single  result

let marvel = ["Thor", "Spiderman", "Ironman"];
let rajmouli = ["Ram","NTR","pk","MB"];

let heros = marvel.concat(rajmouli);
console.log(heros);

// unshift(): add to start = push

marvel.unshift("Jagan Anna");
console.log(marvel);



// shift : delete from start & return = pop.

let dlt = rajmouli.shift();
console.log("Deleted", dlt);

//slice:returns a piece of array --->can't change original array


console.log(rajmouli.slice(1,2));

//splice:change original array. add,remove,replace

marvel.splice(2,2,"Bhanu","Nandhu");
console.log(marvel);

//replace element
marvel.splice(2,1,"Neventh");
console.log(marvel);

//delete element

marvel.splice(0,1);
console.log(marvel);

marvel.splice(2);
console.log(marvel);

