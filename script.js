// 1. An object is a collection of Key-value pairs.
let student = {
    name : "Muzamil",
    age : 21,
    email : "karbalaimuzammil50@gmail.com",
    isStudent : true,
    country : "Pakistan",
    city : "Quetta"
};

// 2. How to print Object Values?
// There are two main ways to print object value:
// 1. Dot Notation 
// 2. Bracket Notation 

// Dot Notation
console.log(student);
console.log(student.name);
console.log(student.age);
console.log(student.email);
console.log(student.country);
console.log(student.city);
console.log(student.isStudent);

// Bracket Notation
console.log(student["name"]);
console.log(student["age"]);
console.log(student["isStudent"]);
console.log(student["email"]);
console.log(student["country"]);
console.log(student["city"]);

// Both Methods Work 

// 3. Function inside an object
// When you create a function inside an Object, that function is called a method.
let obj = {
    name : "Ali",
    email : "kingalifighter@gmail.com",
    greet : function () {
        console.log("Hello, I'm Ali.");
    }
}
obj.greet();


// You can also access object properties inside a method using this.
// like greet : function () {
//     console.log("Hello, I'm ", this.name) 
// }

let std = {
    fullName : "Syed Selfie",
    email : "selfieagha@gmail.com",
    greetUser : function () {
        // console.log(`Hello, my name is ${this.fullName}`);
        console.log("Hello, my name is " + this.fullName);
        console.log(`My email is ${this.email}`);
    }
}
std.greetUser();


// create an object name, email, age, greetuser after this add firstname and lastname and delete the name. Return " greet the user Hello their first name and last name" and call the GreetUser function.
let objBananaHaa = {
    name : "Rehman Ali",
    email : "rehmanali0011@gmail.com",
    age : 23,
    greetUser : function () {
        return `Hello, ${this.firstName} ${this.lastName}`;
    }
}
console.log(objBananaHaa);
// objBananaHaa.firstName = "Jawad";
// objBananaHaa.lastName = "Ali";
// console.log(objBananaHaa);
// delete objBananaHaa.name;
// console.log(objBananaHaa);

// let returnHelloGreet = objBananaHaa.greetUser();
// console.log(returnHelloGreet);


let inputName = document.querySelector("#name");
let div = document.querySelector(".container");
// let inputEmail = document.querySelector("#email");
// let inputAge = document.querySelector("#age");
// let inputCity = document.querySelector("#city");
// let formUser = document.querySelector("#");
function submited() {
    // console.log(inputName.value)
    div.textContent = inputName.value
}
// let objectFunction = {
    
// }