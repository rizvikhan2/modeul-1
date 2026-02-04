// **1---let variable is changeble
let name = 'rizvi';
name = 'khan';
console.log(name)

//**2--- */ const variable is not changeble
const name1 = 'rizvi';
// name1 = 'khan';
// this console will give you an error cz const is not changeble
console.log(name1)

//**3--- function a defoult perametar set
// (price2 = 5) it's call a defoult perametar

function total(price1,price2 = 5){
    const allTootal = price1 + price2;
    console.log(allTootal)
}
total(25)

// **4--- templet string use korle multiline text ke sohoje text decorotion kora jay
// ex-1
const multilineText = `This is Rizvi Khan.
I'm a student. Now I'm learning webdevolopment.
My father is a privet job holder.`
console.log(multilineText)

// ex-2
function sum(orangePrice, applePrice){
    const totalPrice = orangePrice + applePrice
    const outPut = `1 kg orange price is ${orangePrice} & 1 kg apple price is ${applePrice} and the total price is ${totalPrice}`
    console.log(outPut)
}
sum(200,300)

// ex-3
const bagPrice = 921;
const discountPrice = `After 25% Discount the price will be ${bagPrice *75/100} `
console.log(discountPrice)

// **5 --- arrow function
// kono function k sohoje lekhar jonno arrow function use kora hoy 

//double peramitar arrow function
// ex-1  ++
const add = (a,b) => a + b;
const aftarAdding = add(13,17);
console.log(aftarAdding)
// ex-2 **
const multi = (x,y) => x*y;
const valueis = multi(4,5)
console.log(valueis) 

// single peramitar arrow function
// ex-1
const getSquer = x => x*x;
console.log(getSquer(5))
// ex-2 
const getDouble = y => y*2;
console.log(getDouble(10))


// multi line arrow function

const addingAll = (a, b) =>{
    const doubleitA = a*2
    const doubleitB = b*2
    const totalItAll = doubleitA + doubleitB
    console.log(totalItAll)
}
addingAll(3,4)


// **6 ---spread
// it will remove the number from the array
// ex1
const marks = [68,70,75,77,80,90]
console.log(...marks)

// /push--ex2
const phnPrices = [10000,12000,15000,20000,40000]
phnPrices.push(56000)
console.log(phnPrices)
console.log(...phnPrices)
// pop--ex3
const keyBoardPrice = [2500,2700,3500,5000]
keyBoardPrice.pop()
console.log(keyBoardPrice)
console.log(...keyBoardPrice)

// array copy--ex4
const friendsAge = [22,22,24,23,25,19]
const newArry = [15,17,16, ...friendsAge, 27,30,32]
console.log(newArry)
console.log(...newArry)


// **7--- keys,value,entries,add,delete,freez
// ex1 keys
const profile = {name:'Rizvi',age:22, hight:5.5, status: 'student',}
const keys = Object.keys(profile)
console.log(keys)

// ex2 values
const profile1 = {name:'Rizvi',age:22, hight:5.5, status: 'student',}
const values = Object.values(profile)
console.log(values)

// ex3 entries
const profile2 = {name:'Rizvi',age:22, hight:5.5, status: 'student',}
const entries = Object.entries(profile)
console.log(entries)

// ex4 add
const profile3 = {name:'Rizvi',age:22, hight:5.5, status: 'student',}
profile3.hight = profile3.hight + 0.1
console.log(profile3)

// ex5 delete
const profile4 = {name:'Rizvi',age:22, hight:5.5, status: 'student',}
delete profile4.status
console.log(profile4)

