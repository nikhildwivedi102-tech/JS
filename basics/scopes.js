function one(){
    const username = "Nikhil";
    function two(){
        const surname = " Dwivedi";
        console.log(username+surname);
    }
    two();
}
one()


// 💀🌵💀🌵 Imp 💀🌵💀🌵

console.log(addone(5)); // this won't give error
function addone(num){
    return num+1;
}

console.log(addtwo(5));  //but this will give error!
const addtwo = function(num){
    return num+2;
}
