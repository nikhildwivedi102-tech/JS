
// 2 ways of declaring object : literals and constructors 
//singleton : when object is created by constructor
/*
object.create
*/

//object literals

const mySymbol = Symbol("key1")  //declaring a symbol

const jsUser = {
    name: "NIKHIL",
    [mySymbol] : "mykey1",  // for symbol type [] is required
    age : 20,
    location : "Dewas",
}
// 2ways of accessing element in object :=

console.log(jsUser.name)
console.log(jsUser["name"])  //better way (for symbols only this syntax works)
console.log(jsUser[mySymbol])

jsUser.name = "Nikhil Dwivedi"
console.log(jsUser);
Object.freeze(jsUser);  // object modification wont work
jsUser.name = "Unknown"
console.log(jsUser)


// jsUser.greeting = function(){     //error ayega yaha par coz of freeze
//     console.log("Hello JS user")
// }
// console.log(jsUser.greeting())
// jsUser.greeting2 = function(){
//     console.log(`Hello JS user, ${this.name}`)
// }
// console.log(jsUser.greeting2())
