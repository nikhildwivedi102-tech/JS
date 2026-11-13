const gameName = new String("ShooterX")
//some string functions:-  (L-10)
console.log(gameName[0]);
console.log(gameName.length);
console.log(gameName.toUpperCase());    
console.log(gameName.charAt(7));   //X
console.log(gameName.indexOf("o"));    //2

const newString = gameName.substring(0,4);
console.log(newString)     // Shoo

let anotherString = gameName.slice(0,4);  
/* in slice we can give negative number also instead(0,4) and it takes reverse then*/
console.log(anotherString);  //Shoo

const word = "   nikhil   "
console.log(word.trim())     // removes unnecessary spaces in a string in start & end.
console.log(word.replace("il" , "ar")); 