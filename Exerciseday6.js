

for (let a = 1 ; a < 10; a++){
console.log('#'.repeat(a))
}
// for(let i = 0; i <= 10; i++){
//     console.log(`${i} * ${i} = ${i * i}`)
// }
// console.log(`i i^2 i^3`)
// for(let i = 1; i<= 10; i++){
    
//     console.log(`${i} ${i**2} ${i **3}`)
// }
// for(let a = 0; a <= 100; a++){
//     if(a / 2 == 0){
//         continue
//     }   
//     console.log(a)
// }
// for(let a = 0; a <= 100; a++){
//     if(a <= 1){
//         continue
//     }
//     console.log(a)
// }
// const num = []
// for(let a = 0; a <= 100; a++){
// num.push[a] = (console.log(a))
// }

// for(let i = 0; i <= n; i++){
//     console.log(i)
// }
// for(let i = )
// let sum = 0 
// for(let a = 0; a <= 100; a++){
// sum += a
// }
// console.log(`The Total Number of 0 to 100 is ${sum} `)

// let odd = 0
// let even = 0
// for(let a = 0; a <= 100; a++){
//     if(a % 2 == 0)
//         continue
//     odd += a
// }
// console.log(odd)
// for(let a = 0; a <= 100; a++){
//     if(a % 2 !== 0)
//         continue
//     even += a
// }
// console.log(even)

// let addition = odd + even
// console.log([odd, even])
// console.log(`The sum of all evens from 0 to 100 is ${even}. And the sum of all odds from 0 to 100 is ${odd}.`)
const rand = []
for(let a = 1; a <= 5; a++){
    let num = Math.floor(Math.random(a) * 100) +1
    rand.push(num)
}
console.log(rand)
let unique = ' '
let  character = 'ABCDEFGHJIKLMNOPQRSTUVWSYZabcdefghijklmnopqrstuvwxyz0123456789'
for(let a = 0; a <=6; a++){
    let gen = Math.floor(Math.random(a) *character.length)
unique += character.charAt(gen)
}
console.log(unique)
let anynum = ' '
let chart = 'ABCDEFGHJIKLMNOPQRSTUVWSYZabcdefghijklmnopqrstuvwxyz0123456789'
for (let a = 0; a <= 7; a++){
    numb = Math.floor(Math.random(a) *chart.length)
    anynum += chart.charAt(numb) 
}
console.log(anynum)

let decimal = '#'
let hexa = '012345678ABCDEF'
for(let a = 0; a < 6; a++){
    num = Math.floor(Math.random(a) *hexa.length)
    decimal += hexa.charAt(num)
}
console.log(`'${decimal}'`)
const countries = [
  'Albania',
  'Bolivia',
  'Canada',
  'Denmark',
  'Ethiopia',
  'Finland',
  'Germany',
  'Hungary',
  'Ireland',
  'Japan',
  'Kenya'
]
// const count = []
// for(let a = 0; a < countries.length; a++){
//     count.push(countries[a].length)
// }
// console.log(count)
// const idk = []
// for(const count of countries){
//     console.log([count.toUpperCase(), count.toUpperCase().slice(0, 3), count.length])
// }
// const country = [] 
// for( const count of countries){
//     if(count.includes('land')){
//             country.push(count)
//     }
// }
// console.log(country)

//  const like = []
//  for(const count of countries){
//     if(count.includes('ia')){
//         like.push(count)
//     }
//  }
//  console.log(like)

 const counting = []

 for(let a = 0; a = 5; a++){
        counting.push(countries[a])
 }
 console.log(counting)

