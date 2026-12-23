// Strings

//create:

let str1 = "Machine Learning";

let str2 = 'Artificial Inteligence';


console.log("The length of the String is " + str1.length);

console.log(str1[1]);

// Template Literals

let sentences = `This is a template literal and it is a special types string..`
console.log(sentences);

console.log(typeof sentences);


let obj = {
    item : "pen",
    price : 10,
};

console.log("the cost of ", obj.item, "is", obj.price, "rupees");


console.log(`the cost of  ${obj.item} is ${obj.price} rupees`);


console.log("Telangana \n \t is the capital of India");

// STRING METHODS 

let str3 = "Nandhu Gunna";
console.log(str3);

console.log(str3.toUpperCase());
console.log(str3.toLowerCase());
console.log(str3.trim()); //removes white spaces of starting and ending places.
console.log(str3.slice(3,8)); //returns part of a string
console.log(str3.concat(str1));
console.log(str3.replace("n", "m"));
console.log(str3.replaceAll("n", "m"));
console.log(str3.charAt(3));



