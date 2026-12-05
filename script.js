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

What is this?

this refers to the current object when the method is called as student.greet().
4. Array inside an Object
Now let's learn something interesting.

You can store an array inside an object.
let student = {
    name: "Ali",
    email: "ali@gmail.com",

    subjects: ["HTML", "CSS", "JavaScript", "React"]
};

console.log(student.subjects);


Output:
["HTML", "CSS", "JavaScript", "React"]


How to print individual array values?
console.log(student.subjects[0]);
console.log(student.subjects[1]);
console.log(student.subjects[2]);
console.log(student.subjects[3]);


Output:
HTML
CSS
JavaScript
React


Remember:
- student is an object.
- subjects is an array inside the object.
- [0], [1], etc. access array elements.
5. Loop through an Array inside an Object
Suppose you want to print all subjects without writing console.log() four times.

Use a loop!
let student = {
    name: "Ali",
    subjects: ["HTML", "CSS", "JavaScript", "React"]
};

for (let i = 0; i < student.subjects.length; i++) {
    console.log(student.subjects[i]);
}


Output:
HTML
CSS
JavaScript
React


6. Array of Objects
This is another very important concept.

You can create multiple objects inside an array.
let students = [
    {
        name: "Ali",
        age: 20
    },
    {
        name: "Sara",
        age: 22
    },
    {
        name: "Ahmed",
        age: 21
    }
];

console.log(students[0].name);
console.log(students[1].name);
console.log(students[2].name);


Output:
Ali
Sara
Ahmed


Notice this:
students[0].name


- students[0] accesses the first object.
- .name accesses its name property.
You can also loop through all students:
for (let i = 0; i < students.length; i++) {
    console.log(students[i].name);
}


7. Object inside an Object
Yes! An object can also contain another object.
let student = {
    name: "Ali",
    email: "ali@gmail.com",

    address: {
        city: "Quetta",
        country: "Pakistan"
    }
};

console.log(student.address.city);
console.log(student.address.country);


Output:
Quetta
Pakistan
