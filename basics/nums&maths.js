const hundreds = 1000000
console.log(hundreds)
console.log(hundreds.toLocaleString("en-IN"))

// ++++++++++Maths+++++++++++++
// console.log(Math)
// console.log("abs : ", Math.abs(-4))  //4 (converts -ve to +ve)
// console.log(Math.round(4.6))//5  (normal round-off)
// console.log("ceil : ", Math.ceil(4.1)) //5  (ceil = top value chooses)
// console.log("floor : ", Math.floor(4.9)) //4 (floor = low value chooses)
// console.log("Minimum: ", Math.min(4,6,2,9,6))
// console.log("Maximum: ", Math.max(4,6,2,9,6))

console.log(Math.random());  //random value btw 0 to 1
console.log((Math.random()*6) + 1)  // random value btw 1.00 to 6.99
console.log("Random value btw 1 to 6 : ", Math.floor((Math.random()*6)+1))  // gives random value btw 1 to 6 (integer)
 
const min = 10
const max = 20

console.log(Math.floor(Math.random()*(max - min + 1) + min));