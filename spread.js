const ages = [21,25,12,48,52]
console.log(ages)
console.log(...ages)

// max age 

const max = Math.max(2,24,28,35,40,68, 50,49)
console.log(max)

// push
const marks = [ 78,60,75,80,92,88]
marks.push (99);
console.log(marks)
console.log(...marks)

// pop
marks.pop()
console.log(marks)
console.log(...marks)

// 
const all = [ages, marks]
console.log(all)
const all2 = [...ages, 567 , ...marks]
console.log(all2)


// array copy
const friendAge = [19,21,23,25]
const togetherAges = [18,20,22, ...friendAge, 24,26]
console.log(togetherAges)
console.log(...togetherAges)
