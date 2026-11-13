const myArr2 = [0, 1,1,2,3,4, true, "nikhil"]
//or
const myArr = new Array(1,2,3,4,5)

//array methods
// myArr.push(6)
// console.log(myArr)
// myArr.pop();
// myArr.pop();
// console.log(myArr)

// console.log(myArr.includes(9)); //returns bool value, checks whether 9 is in array or not.
// console.log(myArr.indexOf(9)); // return the value at that index, -1 if no value.

// const newArr = myArr.join()  
// console.log(myArr)
// console.log(newArr)
// console.log(typeof newArr)  
// console.log(typeof myArr)

// console.log("myArr : ", myArr);

console.log(myArr)
const array_1 = myArr.slice(1,3);
console.log("After slice(), myArr : ",myArr);
console.log(array_1);

const array_2 = myArr.splice(1,3);
console.log("After splice(), myArr : ",myArr);
console.log(array_2);









