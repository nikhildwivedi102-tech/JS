 // Destructuring of object
const course = {
    coursename:"js in hindi", 
    price : "999",
    courseInstructor : "Codnik"
}
// console.log(course.courseInstructor) doing this each time is long.so,
const {courseInstructor} = course   //Destructuring
console.log(courseInstructor)
//or
const{courseInstructor : x} = course //shortname x de diya 
console.log(x)