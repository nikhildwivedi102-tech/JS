const user = {
    username : "Nikhil",
    price : 100,

    welcomeMessage : function(){
        console.log(`${this.username} , welcome to website`);
        console.log(this)
    }
}
// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

// console.log(this);

function vehicle(){
    let car = "volvo"
    console.log(car); 
    console.log(this.username); //undefined
}
vehicle();  
vehicle2 = function (){
    let car = "skoda"
    console.log(car); 
}
vehicle2();  

 
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// 💀❤️Arrow functions:- 

// const addTwo = (num1, num2) => {
//     return num1+num2;
// }

// const addTwo = (num1, num2) => num1 + num2

// const addTwo = (num1, num2) => (num1 + num2) 

// console.log(addTwo(3,4));

// const addTwo = (num1, num2) => ({username : "Nikhil"})  for objects
