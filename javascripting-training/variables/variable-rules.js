//Rules of variables in JavaScript 

let empName = "Bharath";

//1. Variable must not be a reserved keyword. 
// let const = "Bharath";

//2. Variable must not be literal. (true, false, null, undefined)
// let true = "Bharath";

//3. Variables must not contain white space. 
//let emp Name = "Bharath";

//4. Variable must not begin with a number. 
//let 1empName = "Bharath";

//5. Variable must not contain any special characters except ($)dollar and (_)underscore symbols. 
// let emp@Name = "Bharath";

//6. Variable must be unique always. 
// let empName = "Sarath";

let empNaMe = "Sarath"; //It is allowed because the variable is case-sensitive. 

console.log(empName);
console.log(empNaMe);

// Standards to be followed 

//1. Variable should be meaningful and self-explanatory. 
let carNumber = 2324 ;

//2. Variable name must follow the standard naming convention. 

//Regular variables, methods, or functions to be declared with camel case 
let carNumberPlate = "AB1234";

//Whenever we are going to store constant values, we are going to use uppercase letters along with an underscore to separate each and every word. 
const MAX_SPEED = 120;

//Whenever we are going to declare the classes, we are going to use Pascal case. (Starts with an uppercase letter followed by camel case. )
class PlaywrightCommonMethods {

}