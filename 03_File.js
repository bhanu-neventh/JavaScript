// Conditional Statements

// if statement

let age = 16;

if(age > 18){
    console.log("You can vote");
    
}

if(age < 18){
    console.log("You can't vote");
    
}


// if else Statement

let number =  5;

if(number % 2 == 0){
    console.log(number ," is even");
    
}else{
    console.log(number ," is odd");
    
}


// else if Statement

let mode = "green";
let color;

if(mode === "dark"){
    color = "black";
}else if(mode === "blue"){
    color = "blue";
}else if(mode === "pink"){
    color = "pink";
}else if(mode === "gray"){
    color = "gray";
}
else{
    color = "white";
}

console.log(color);


//switch statement

let week = "sunday";

switch (week){
    case 'saturday':
        console.log("weekend");
        break;
    case 'sunday':
        console.log("weekend");
        break;
    case 'monday':
        console.log("weeekday");
        break;
    case 'tuesday':
        console.log("weekday");
        break;
    default:
        console.log("Give proper input"); 
        break;       
}