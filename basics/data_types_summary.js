// Primitive  (call by value)
/* 7 types
string , number, boolean, null, undefined, symbol, bigint
*/

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id == anotherId);

// reference type(Non primitive)
/*
arrays , objects,functions

*/

//array
// const myArr = [1,3,5,6,3,8,0];
// console.log(typeof(myArr)) //object
// console.log(myArr[2]);


//objects
let myObj = {
    name : "Nikhil",
    age: 20
}
console.log(typeof(myObj)) //object
console.log(myObj);
console.log(myObj.name)


//Functions
const myFunc = function(){
    console.log("Hello World");
}
myFunc()
console.log(typeof(myFunc)) //function

//+++++++++++++++++++++++++++++++++++++++++++

//MEMORY (L-10)
/*
    Stack (primitive) , Heap(Non Primitve)

*/
//Stack ex:-
let myname = "blue"
let another_name = myname;  //call by value
another_name = "red"
console.log(myname); //blue
console.log(another_name); //red
 
// Heap ex:-
let user1 = {
    var1 : "ocean",
    var2 : "mobile"
}
let user2 = user1;   //call by reference
user2.var1 = "land";

console.log(user1.var1);
console.log(user2.var1);



