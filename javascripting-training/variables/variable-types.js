//Variable : A variable is all about the name of the memory location where we are going to store the data. At a later point in time, this variable is going to act like a reference to access the data. 

//In JavaScript, variables are divided into two different categories. 

//1. Local Variable => The variable declared inside the block => It can be accessed only inside that block. 
//2. Global Variable => The variable declared outside of the block => It can be accessed inside the block, outside of the block, throughout the file. 


let empName = "Bharath"; //Global

{
    let empAge = 35; //local

    //Access the variables inside the block. 
    console.log(empName); //A global variable can be accessed inside the block. 
    console.log(empAge);//A local variable can be accessed inside the block. 
}


//Access the variables outside of the block. 
console.log(empName); //A global variable can be accessed outside the block. 
console.log(empAge);//A local variable cannot be accessed outside the block. 