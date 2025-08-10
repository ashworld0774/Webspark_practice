// alert("Hey! You are hacked") //alert message
// console.log(prompt("Enter Your name")); //i/o of the name on console
// console.log(prompt("Enter Your Age"));  //i/o of the age on console
// /*console.log(prompt("Enter Your Age"));  
// console.log(prompt("Enter Your Age"));  
// console.log(prompt("Enter Your Age"));  
// console.log(prompt("Enter Your Age"));

// firstName = "Aishwarya"
// console.log(firstName);
// secondName = "Dhole"
// console.log(secondName);

 //let
// let firstName = "Webspark - Spark1"
// firstName = "Webspark - Spark1 "
// console.log(firstName);
// //block code in let 
// {
//     firstName = ("AshKetchum")
//     console.log(firstName);
// }

//const 
// const pi = 3.14;

//pi = 564 will show error as it is a constant value
// console.log(pi);

//datatypes

// let age = 20;  number  
// let name = "Aishwarya";  string
// let value = true;  boolean
// let x = false;
// let y;   undefined

/*console.log(typeof age);
console.log(typeof name);
console.log(typeof x);
console.log(typeof y);*/

//Task 1
/*let age = 21;
const pi= 3.14;   //this is just for reference and not a constant in js
var x = 675;
let student = {  
    rollNo: 301,
    branch: "CE",
    firstName: "Aishwarya",
    secondName: "Niranjan",
    lastName: "Dhole",
    Hobby: "Dancing"
}

console.log(age);
console.log(pi);
console.log(x);
console.log(student);
console.log(typeof age);
console.log(typeof firstName);*/

//Task 2
/*let age = 20;  //number  
let name = "Aishwarya";  //string
let value = true; // boolean
let x = null;
let y;   undefined

console.log("Age:",age,"==","Datatype:",typeof age);
console.log("Name:",name,"==","Datatype:",typeof name);
console.log("Value:",value,"==","Datatype:",typeof value);
console.log("X:",x,"==","Datatype:",typeof x);
console.log("Y:",y,"==","Datatype:",typeof y);*/

//Type conversion

/*let age = "20"
console.log(typeof age);
age = Number(age);
console.log(typeof age);*/

//Type coercion and arithmetic operators

/*let a = 10;
let b = 20;
console.log(a+b);

let c = "10";
let d = 20;
console.log(a+b);

let e = "20";
let f = 10;
console.log(a-b);

let g = "20";
let h = 10;
console.log(a*b);

let i = "20";
let j = 10;
console.log(a/b);

let k = "20";
let l = 10;
console.log(a%b);

let m = "20";
let n = 2;
console.log(a**b);


// Unary operator / Increament and decreament

let A = 10;
console.log(A++);
console.log(A);

let B = 50;
console.log(++B);

let C = 20;
console.log(C--);
console.log(C);

let D = 10;
console.log(--D); */

//Assignment operator 

/*let a = 10;
let b = 12;
a==b;
console.log(a);

a += 12 
console.log(a);

let age = 21;
age += 4;
console.log(age);

let chocolates = 50;
chocolates -= 19;
console.log(chocolates);

let students = 52;
students *= 50;
console.log(students);

let fruits = 25;
fruits /= 5;
console.log(fruits);

let toys = 20;
toys%=2;
console.log(toys);*/

//Comparison Operator
/*
let a = 10;
let b = 30;
let c = "10";

console.log(a===b);
console.log(a!=b);
console.log(a!=c);
console.log(a!==c);*/

//Logical Operator
// let a =34;
// b=23;

// cond1 = a>b;
// cond2 = a<b;
// console.log(cond1 && cond2);
// console.log(cond1 || cond2);
// console.log(!cond1);

//String Concatenate

let firstName = "AISHWARYA";
let secondName = "NIRANJAN";
let lastName = "DHOLE";
let fullName = firstName + " " + secondName + " " + lastName;
console.log(fullName);


//Task 3
//Conditional statements
/*let age = 14;
if(age >= 18){
    console.log("You can Drive")
}
else{
    console.log("You can't Drive");
}*/

//if else if statement

// let marks=86;

// if(marks>=85){
//     console.log("A+");
// }
// else if("marks>=60"){
//     console.log("B+");
// }
// else{
//     console.log("C grade");
// }

//loops
//for loop

// for(let i=1; i<=10; ++i){
//     console.log(i*2);
// }

// while loop
// let i=1
// while(i<=10){
//     console.log(i);
//     i++;
// }

//do While loop
// i=1;
// do {
//     console.log("Webspark",i);
//     i++;
// } while(i<=10);


// for(i=1; i<=5; i++){
//     console.log(`You have finished ${i} glass of Water`);
// }
// console.log("Water drinking goal is completed using for loop!");

// let j=1
// while(j<=5){
//     console.log(`You have finished ${j} glass of Water`);
//     j++;
// }
// console.log("Water drinking goal is completed using while loop!");

//  let a=1
// do{
//   console.log(`You have finished ${a} glass of Water`); 
//   a++; 
// }while(a<=5);
// console.log("Water drinking goal is completed using do while loop!");

//Task 4
/*for(i=1; i<=10; i++){
    console.log(i);
    if(i%2==0){
        console.log(`Number ${i} is Even`);
    }
}
    console.log("Loop with condition completed!");*/

    //Strings in JS
    let name= "Ash";
    let str = 'Webspark';
    let str1= "Webspark name";
    let str2= `Webspark ${name}`;
    console.log(str2);
    console.log(str2[5]);
    console.log(str2[3]);
    console.log(str2[11]);


