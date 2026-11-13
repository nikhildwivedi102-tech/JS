                        //func with 0bjects and array

function calculateCartPrice(num1){
    return num1;
}
console.log(calculateCartPrice(200,300,50))   //calculation failed(Output:200) coz we dont know how many values user will input
//so, 

function calculateAnotherCartPrice(...num1){  
    return num1;
}
console.log(calculateAnotherCartPrice(200,300,50)) //output an array of arguments, use loop to add then.
//another ex:-
function calculateAnotherCartPrice2(val1, val2,...num1){  
    return num1;
}
console.log(calculateAnotherCartPrice2(200,300,50,70,77))

//-> using object
const obj1 = {
    username: "Nikhil", 
    prices: 10,
}
function handleObjects(anyobj){
    console.log(`Username is ${anyobj.username} and price is ${anyobj.prices}.`);
}
// 2 ways to call: -
handleObjects(obj1)
handleObjects({     //obj banake pass krne ki jrurt nhi h
    username : "Codnik", 
    prices : 44,
})

// func with array: -
const myarr = [100,34,20,66,10]
function returnSecValue(arr){
    return arr[1];
}
// 2 ways to call: -
console.log(returnSecValue(myarr));
console.log(returnSecValue([50,70,40,90]));
 




