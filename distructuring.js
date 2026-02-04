// shoe calculate
const shoe = {name: 'Jordan-1', price: 3500, size:41}
// way 1
const discountPrice = shoe.price*25/100
const youPay = shoe.price - discountPrice;
const vat = shoe.price *5/100
const totalPrice = youPay + vat;
console.log(totalPrice)

// way 2
const price = shoe.price;
const discountPrice2 = price*25/100
const youPay2 = price - discountPrice;
const vat2 = price *5/100
const totalPrice2 = youPay + vat;
console.log(totalPrice2)
// -----------------------------------


// pc price calculate
const pc = {name:'Rizvi PC', cost: 200000, }
// way1
const prices = pc.cost
const discount = pc.cost*10/100;
const mustPay = prices - discount;
console.log(mustPay)
// way2
const amount = pc.cost;
const discount2 = amount*10/100;
const payableAmount = amount - discount2;
console.log(payableAmount)


