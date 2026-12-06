//Syntax to store the data in JavaScript 
//Syntax : Declaration Variable = Data ;


//Operators : Operators are all about a set of special characters used in a JavaScript program to perform different types of operations. 

//Based on the nature of the operation that we are going to perform, we can divide these operators into five different categories. 

// 1. Arithmetic operators => Special characters used in mathematical operations 
// 2. Assignment operators => Special characters used to assign a value to the variable 
// 3. Comparison operators => Special characters used to compare two different values 
// 4. Logical operators => Special characters used to build logic by combining more than one condition together 
// 5. Ternary operator => The ternary operator is a special character used to perform a conditional operation. It's a shorthand for an if-else conditional statement. 


// 1. Arithmetic operators => Special characters used in mathematical operations 
console.log('*******1.Arithmetic Operators*********')
//+ (Addition)
//- (Subtraction )
//* (Multiplication )
/// (Division )
//% (Modulus or remainder )
//++ (Increment operator to increase the value by one )
//-- (Decrement operator to decrease the value by one )

console.log(10 % 3); //remainder is 1

let a = 10;
let b = 20;

//a++ ; post-increment => Post execution of the current line, increase the value. 
//++b ; pre-increment => Before execution of the current line, increase the value. 

console.log(a++);
console.log(a);
console.log(++b);

let c = 30;
let d = 40;

console.log(c--);
console.log(c);
console.log(--d);

//2. Assignment operators => Special characters used to assign a value to the variable 
console.log('*******2.Assignment Operators*********');

// =
// +=
// -=
// *=
// /=
// %=

let i = 10;
console.log(i); // 10

i += 5; //i = i+5; i= 15;
console.log(i);

i -= 10; //i=i-10; i= 15-10; i= 5;
console.log(i);

i *= 10;
console.log(i);//50

i /= 5; //i=i/5; i=50/5; i=10;
console.log(i);//10

i %= 2;
console.log(i);//0

// 3. Comparison operators => Special characters used to compare two different values 

// == (Loose equality) => It will compare only data without considering the data type. 
// === (Strict equality) => It will compare both data as well as data types together. 
// >
// <
// >=
// <=
// !=
// !==

let x = 10; // (number)
let y = "10"; //(string) //When we are going to write any value inside the quotes, it will be treated as a string or text value. 
let z = 10;

console.log(x == y); //true
console.log(x === y); //false

console.log(x == z); //true
console.log(x === z); //true

console.log(x != y); //false (opposite to loose equality )
console.log(x !== y); //true (opposite to strict equality )


// 4. Logical operators => Special characters used to build logic by combining more than one condition together 

// &&  => Logical AND => It will return true only if all conditions are true. 
// || => Logical OR => It will return true if at least one condition is true. 
// ! => Logical NOT => It will return the opposite result. 

let p = 10;
let q = 20;
let r = 30;

console.log(p < q && q > r); // true AND false = false
console.log(p < q || q > r); // true OR false = true
console.log(!(p < q && q > r)); // NOT (true AND false) = NOT (false) = true

// 5. Ternary operator => The ternary operator is a special character used to perform a conditional operation. 

// ?

// Syntax : let output = (condition) ? value-if-true : value-if-false ;

let age = 17;

let result = (age >= 18) ? "Eligible" : "Not Eligible" ;
console.log(result);