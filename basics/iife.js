// IIFE (Immediately Invoked Function Expressions)


/*
🌵 global scope ke pollution se problem hoti h kai bar to usko hatane ke liye iife ka use kiya
🌵 IIFE function immediately execute ho jata h
*/


// Syntax:-
/*
()()  //one() for declartion one() for execution
*/

(function chai(){
    console.log("DataBase Connected")
})();   // ; func end krne ke liye zruri h idhar wrna error ayega:)

((name) => {
    console.log(`DB CONNECTED TO ${name}`);
    
})("Nikhil");

((x,y) => {   
    console.log("Result : ", x+y)
})(55,7);

(function add(x,y){
    console.log("Result : ", x+y)
})(44,52);  

// console.log("Result : ", add(55,7))
