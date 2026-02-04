// 5% tax calculate with arrow-function
// it's a multipul perametar arrow function
const payTax = (amount,payTax) => amount * payTax/100
const taxWillBe = payTax(4200,5)
console.log(taxWillBe)


// Now try single perametar arrow function
const getDouble = (x) => x +x;
const getSquer = (y) => y*y;
const getnothing = (z) => z-z;
const divaideBy = (a) => a/a;
const getFristElement = number => number[2];

console.log(getFristElement([24,23,25,70,40]))
console.log(getDouble(20)) 
console.log(getSquer(5))
console.log(getnothing(10))
console.log(divaideBy(70))
