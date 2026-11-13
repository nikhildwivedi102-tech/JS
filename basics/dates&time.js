//Dates
let myDate = new Date()
console.log(myDate);
console.log(typeof myDate);

console.log("toString() : ",myDate.toString());
console.log("toDateString() : ",myDate.toDateString());
console.log("toISOStrinng() : ",myDate.toISOString());
console.log("toJSON() : ",myDate.toJSON());
console.log("toLocaleDateString() : ",myDate.toLocaleDateString());   
console.log("toLocaleString() : ",myDate.toLocaleString());

console.log("getDate() : ",myDate.getDate());
console.log("getDay() : ",myDate.getDay());
console.log("getFullYear() : ",myDate.getFullYear());
console.log("getHours() : ",myDate.getHours());

let myCreatedDate = new Date(2026, 0, 28);  //month 0 se start hota h
//console.log(myCreatedDate.toDateString())
let myTimeStamp = Date.now()
//console.log(myTimeStamp)
//console.log(myCreatedDate.getTime())
console.log(Math.floor(Date.now()/1000))  //to get seconds as of 1 jan 1970 to now












