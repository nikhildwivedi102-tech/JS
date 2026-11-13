//const user = new Object()  // singleton object
const instaUser = {} //singleton object
instaUser.instaid = "453"
instaUser.name = "nolan"
console.log(instaUser)

const regularUser = {
    email : "anemail@gmail.com",
    fullname : {
        username : {
            firstname : "Nikhil",
            lastname : "Dwivedi"
        }
    }
}
console.log(regularUser.fullname.username.firstname)

//     merging objects: -
const obj1 = {1:"a" , 2:"b"}
const obj2 = {3 : "a", 4 : "b"}

// const obj3 = {obj1 , obj2}
//const obj3 = Object.assign({},obj1, obj2)  // 1st value target value h input list me usi me sare object copy hote h

const obj3 = {...obj1, ...obj2}   //good way
console.log(obj3)
  
//   IMPORTANT

// const database_users = [{instaUser}, {obj1}, {obj2}, {obj3}]

console.log(Object.keys(instaUser))
console.log(Object.values(instaUser))

console.log(instaUser.hasOwnProperty("IsLoggedIn"))  //false
console.log(instaUser.hasOwnProperty("instaid"))  //true



