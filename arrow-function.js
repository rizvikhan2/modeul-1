// function decaretion
 function add(num1, num2){
    return num1 + num2
 }

//  function expretion

const adding = function(num1, num2){
    return num1 + num2
}

const result = adding(25, 75)
console.log(result)

// arrow function

// example1
const sum = (sum1 , sum2) => sum1 + sum2
const total = sum(66,24)
console.log(total)

// example2
const multypie = (x,y) => x * y
const multypieTotal = multypie(7,8)
console.log(multypieTotal)

// multi line arrow function

const addingAll = (a, b) =>{
    const doubleitA = a*2
    const doubleitB = b*2
    const totalItAll = doubleitA + doubleitB
    console.log(totalItAll)
}
addingAll(3,4)