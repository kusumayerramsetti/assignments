//stored all transcations in an array
let transcations: number[] = [50000, -2000, 3000, -15000, -200, -300, 4000, -3000];

//variables to track counts and totals
let creditCount: number = 0;
let debitCount: number = 0;
let totalCredited: number = 0;
let totalDebited: number = 0;
let suspiciousCount: number = 0;

//use loop statement
for (const amount of transcations) {
    if (amount > 0) {
        creditCount++; //positive value = credit
        totalCredited += amount;
        if ( amount > 10000) { //if credit exceed +10000
            console.log(`Suspicious credit transcation with Amount: ${amount}`);
            suspiciousCount++;
        }
    } else if (amount < 0 ) {
        debitCount++; //negative valuse = Debit
        totalDebited += amount; //keeps debit sum as a negative value for positive

        //check if debit exceeds -10000
        if (amount < -10000) {
            console.log(`Suspicious debit transcation with Amount: ${amount}`);
            suspiciousCount++;
        }
    }   
}
//calculate remaining balance
let remainingBalance: number = totalCredited + totalDebited;

console.log(`Total Credit Transcations Completed: ${creditCount}`);
console.log(`Total Debit Transcations Completed: ${debitCount}`);
console.log(`Total Amount Credited: ${totalCredited}`);
console.log(`Total Amount Debited: ${totalDebited}`);
console.log(`Total Amount Remaining in Bank Account: ${remainingBalance}`);
console.log(`Ttoal Number of Suspicious Transcations: ${suspiciousCount}`);
