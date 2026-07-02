// let firstName = 'John'
//  let lastName = 'Deo'
//   let country = 'canada'
//    let city = 'Toronoto'
//     let age = '28'
//     let isMarried = true
//     let  year = '25'
//     console.log(typeof(firstName, lastName, country, city, age, isMarried, year))

//     let Nub = '10'
//     console.log(typeof(Nub) == '10')
//     console.log(typeof(9.8) == '10')
// console.log(4 > 3)
// console.log(4 >= 3)
// console.log(4 < 3)
// console.log(4 <= 3)
// console.log(4 == 4)
// console.log(4 === 4)
// console.log(4 != 4)
// console.log(4 !== 4)
// console.log(4 != '4')
// console.log(4 == '4')
// console.log(4 === '4')

// let py = 'Python'
// let ja = 'JavaScript'
// console.log(py.length, ja.length)
// console.log(py < ja)

// console.log(4 > 3 && 10 < 12)
// console.log(4 > 3 && 10 > 12)
// console.log(4 > 3 || 10 < 12)
// console.log(4 > 3 || 10 > 12)
// console.log(!(4 > 3))
// console.log(!(4 < 3))
// console.log(!(false))
// console.log(!(4 > 3 && 10 < 12))
// console.log(!(4 > 3 && 10 > 12))
// console.log(!(4 === '4'))
// console.log("dragon".includes("on"), "python".includes("on"))

// // Exercise 2

// let height = prompt('Enter Height')
//  let base = prompt('Enter Base')
//  let area = 0.5*height*base
//  console.log(area)

//  let a = prompt('Enter Side a', 'E.g 2')
//  let b = prompt('Enter side b', 'E.g 3')
//  let c = prompt('Enter side c', 'E.g 4')
//  let perimiter = a+b+c
//  console.log(perimiter)

//  let length = prompt('Enter Length')
//  let width = prompt('Enter Width')
//  let area = length*width
//  let perimiter = 2*area
//  console.log(perimiter)

// let hours = prompt('Enter Hours')
// let rate = prompt('Enter Rates')
// let Earn = hours*rate
// console.log(`Your Weekly Earning is ${Earn}`)

// let myName = prompt('Enter Frist Name')
// let mySurname = prompt('Enter Surname')
// let con = myName < mySurname
// ? console.log(`Yor Frist name "${myName}" is less than your Surname ${mySurname}`)
// : console.log(`Yor Frist name "${myName}" is longer than your Surname ${mySurname}`)

const nowYear = new Date().getFullYear() 
let yourYear = prompt('Enter Your Name')
let calcu = nowYear - yourYear
 calcu > 18
? console.log(`Your are ${calcu}, Your old Enough to Drive`)
: console.log(`Your are ${calcu}, Your are not old Enough to Drive`)

