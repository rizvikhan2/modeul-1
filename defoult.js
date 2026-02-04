function sum(num1, num2){
    const total  = num1 + num2
    console.log(total)
}

sum(65, 35)

// aikhane num1, num2..2 tar ee man lagbe nahole NaN asbe
// kintu defoult number set korle r airokom Nan asbe na

function sub(price1,price2 = 0){
    const subtotal = price1 + price2 ;
    console.log(subtotal)
}
// aikhane Price1 er man dilew ans asbe,,caile parice1 and price2  2 tar ee man dite pari  
sub(500)
sub(500, 200)