const userEmail = "nikhil@gmail.com"
// const userEmail = ""

if (userEmail){
    console.log("Got user email");
}
else{
    console.log("Don't have user email")
}

//falsey values: -
// false, 0, -0, BigInt, "", null, undefined, NaN


// truthy values: -
// true, "0", "false", " ", [], {}, function(){}


const emptyobj = {}
if(Object.keys(emptyobj).length === 0){
    console.log("Object is empty");
}


// Nullish Coalescing Operator (??): null undefined

let val1;
// val1 = 5 ?? 7
// val1 = null ?? 10
// val1 = undefined ?? 15
val1 = undefined ?? 15 ?? 20

console.log(val1)  


// Ternary operator

// condition ? true : false

const price = 100
price > 80 ? console.log("more that 80rs.") : console.log("less that 80rs.") 

