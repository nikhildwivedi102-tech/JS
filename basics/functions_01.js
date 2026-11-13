
// function saymyname() {
//     console.log("Nikhil");
// }

//saymyname  //reference
// saymyname();    //execution

function addnum(num1, num2){
    console.log(num1+num2)
}
addnum(3,4)
console.log("Result : ", addnum(55,7))

function add(num1, num2){
    return num1+num2;
}
console.log("Result : ", add(55,7))

function loginMsg(username){
    if(username === undefined){  // or if(!username){}
        console.log('please enter a username')
        return
    }
    return `${username} just logged in`
}
console.log(loginMsg("NikhilDw"))
console.log(loginMsg())






