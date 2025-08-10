// let webspark = ["ash","piyush","sinchan","oggy"];
// console.log(webspark);
// console.log(webspark.length);
// let arr = [];
// let nums = [1,2,3,4,5,];
// console.log(nums);
// let mix = [1, 'two', 3, 'four'];
// console.log(mix);
// nums.push(7);
// mix.shift(86);

//====================================================

//forEach()function
/*let arr1 = [1,2,3,4]

arr1.forEach(function(num)
{
    console.log(num+500);
});

//=====================================================

//arr.map(function(item))
let arr2 = [2,4,6,8,10]
console.log(arr2);

let arr3 = arr2.map(function(item)
{
    return 25;
});
console.log(arr3);

//======================================================


//filter()
let arr4 = [1,3,5,7,9]
let arr5 =arr4.filter (function(val)
{
    return val>2;
});
console.log(arr5);

//============================================================


//reduce()------TO GET THE TOTAL OF THE ARRAY ELEMENTS

let arr6 = [1,2,3,4,5,6,7,8]
let arr7 = arr6.reduce(function(accumulator,val)
{
    return accumulator + val;
    },0);
    console.log(arr7);

//================================================================


//find()

let arr8 = [1,2,3,4,5,6,7,8,9]
let arr9 = arr8.find(function(val)
{
    return arr8%2==0
});
console.log(arr9);

//=================================================================

//some()
let arr10 = [1,2,3,4,5,6,7,8]
let arr11 = arr10.some(function(val)
{
    return val>6
});
console.log(arr11);

//===================================================================


//every()
let arr12 = [1,2,3,4,5,6,7,8]
let arr13 = arr12.every(function(val)
{
    return val>5
});
console.log(arr13);

//===================================================================

//function declaration
    function add(a,b){
console.log("adding numbers");
return a+b ;
    }
    console.log(add(5,4));

//===============================================================================

//array function--> simply executes you logic
let fnc =() => {
    console.log("hey! how are you");
}

fnc();

//================================================================

//default parameters--> assign default value to parameters if no arguements are passed

function greet(name = "Kakashi"){
    console.log(`hello ${name}`);
}
console.log(greet());

//===================================================================

//rest operator--> collects all remaining arguements into an array

function func(...val){
    console.log(val);

}
func(1,2,3,4,5,6);

//===============================================================

//return statement-->used to send value back to the caller of the function


//=============================================================

let outside = "I am outside the function";

function sayHello(){
    let inside = "I am inside the function";
    console.log(outside);
    console.log(inside);
}

sayHello();

console.log(outside);   //accessible from outside the function
console.log(inside);    //not accessible from outside the function*/

//===================================================================

//task 1
const square = (num) => num*num;
console.log(square(5)); //output: 25

//task 2
let getFullName = (firstname, lastname) => {
    return`${firstname} ${lastname}`;
};
console.log("FullName:",getFullName("Aishwarya", "Dhole")); //output: Aishwarya Dhole