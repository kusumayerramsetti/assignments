function isPrime(n: number) : boolean {
    //Numbers less than or equal to 1 are not prime
    if (n <= 1) {
        return false;
    }
    // 2 and 3 are prime numbers
    if (n <= 3) {
        return true;
    }
    //Eliminate multiples of 2 and 3 early
    if (n % 2 ===0 || n % 3 ===0) {
        return false;
    }
    // Check divisions up to the square root of n
    for (let i = 5; i * i <= n; i += 6) {
        if(n % i === 0 || n % (i + 2) === 0) {
            return false;
        }
    }
    return true;
}

console.log(isPrime(7)); //output: true
console.log(isPrime(25)); // output: false
console.log(isPrime(1)); // output: false.