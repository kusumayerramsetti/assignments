//conditional statements.

function evaluateLoan(
    customerName: string,
    creditScore: number,
    income: number,
    isEmployed: boolean,
    debtToIncomeRatio: number 
): void {
    //display intial message
    console.log("Loan Evaluation Result for: " +customerName);

    //check credit score
    if(creditScore >= 720){
        //if credit score is above 720, the loan is approved automatically.
        console.log("loan approved: great credit score.");
    } else if (creditScore>=650){
        //if credit score is between 720 and 650, needed further checking
        //check income
        if (income >= 50000) {
            //if income is 50000,check employment status.
            if (isEmployed) {
                //check debt-to-income ratio
                if (debtToIncomeRatio < 40.0) {
                    //if debit toincome ratio is less than 40%,approve the loan
                    console.log("loan approved: meets all criteria.");
                } else{
                    //if debit toincome ratio is 40% or greater,decline the loan
                    console.log("loan denied: debt-to-income ratio is too high.");
                }
            } else {
                // if the customer is unemployed, decline the loan
                console.log("loan denied: customer is not employed.");
            }
        } else {
            //if credit score is below 650.deny the loan
            console.log("loan denied: credit score is too low.");
        }
    }
}

evaluateLoan(
    "John Doe", //customername
    720, //creditscore
    55000.0, //income
    true, //isemployed
    45.0 //debttoincomeratio
);