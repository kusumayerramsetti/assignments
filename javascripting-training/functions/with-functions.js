// Test Case 1: verify the home page.
console.log("******************TEST CASE 1: VERIFY THE HOME PAGE******************");

launchBrowserAndLogin("Chrome");
console.log("Verify the home page is displayed or not");
logoutAndCloseBrowser();

// Test Case 2: verify the account balance
console.log("******************TEST CASE 2: VERIFY THE ACCOUNT BALANCE******************");

launchBrowserAndLogin("Edge");
console.log("Verify the home page is displayed");
console.log("Verify the account balance is displayed as " + getAccountBalance());
logoutAndCloseBrowser();

// Test Case 3: verify the account statement
console.log("******************TEST CASE 3: VERIFY THE ACCOUNT STATEMENT******************");

launchBrowserAndLogin("Firefox");
console.log("Verify the home page is displayed");
console.log("Navigate to the account statement page");
console.log("Verify the account statement is displayed with the following details:");
logoutAndCloseBrowser();

//Steps to create functions 

//1. Identify the duplicate code and separate the same from the actual program. 
//2. Copy the duplicate code and add it inside the block or curly braces. 
//3. Update unique name along with the keyword function to each and every block. 


function launchBrowserAndLogin(browser) {
    console.log(`Launch the ${browser} Browser`);
    console.log("Enter the URL: https://www.uat.icici.com/");
    console.log("Enter the username as 'Bharath' and password as 'Bharath@123'");
    console.log("Click on the login button");
}


function logoutAndCloseBrowser() {
    console.log("Logout from the application");
    console.log("Close the browser");
}

function getAccountBalance() {
    console.log("Navigate to the account balance page");
    let accountBalance = 100000; //local variable
    return accountBalance;
}

function getAccountInfo() {
    console.log("Navigate to the account balance page");
    let accountInfo = ["Bharath", "Savings", 100000]; //local variable
    return accountInfo;
}