const accountId = 135459
let accountEmail = "nikhil@google.com"
var accountPassword = "5739"
accountCity = "Dewas"  //dont use
let accountState;

//accountId = 997783 not allowed
accountEmail = "dks@09.com"
accountPassword = "77849"
accountCity = "Gwalior"
/*
Prefer not to use var, only const and let.
*/
console.table([accountEmail,accountPassword, accountCity])
console.table([accountEmail,accountPassword, accountCity, accountState])

// *****important*****

console.log("Hello , account id is ", accountId , "and account city is ", accountCity);
//Modern way:-
console.log(`Hello, account id is ${accountId} and account city is ${accountCity}`);
/*  
    -> backtick (``) is used instead of "" and , 
    -> ${} is used for variable.  
*/