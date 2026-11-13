let score = "884j4"
console.log(typeof score)

//conversion
let score_int = Number(score)

console.log(typeof score_int)
console.log(score_int)  //output: NaN (Not a Number)
// "33" => 33
// "33abc" => NaN

// true => 1; false => 0
let x = 0
console.log(Boolean(x)) //false
x = "Nikhil"
console.log(Boolean(x)) //true
x=""
console.log(Boolean(x)) //false

x = 44
x = String(x)
console.log(x)
console.log(typeof(x)) //string

console.log(2**3) //2^3 = 8
console.log(4**3) //4^3=64