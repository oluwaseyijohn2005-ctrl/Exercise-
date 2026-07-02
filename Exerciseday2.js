let challenge = "30 Days Of JavaScript";
console.log(challenge)
console.log(challenge.length)
console.log(challenge.toUpperCase())
console.log(challenge.toLowerCase())
console.log(challenge.substr( 0, 2))
console.log(challenge.substring(3))
console.log(challenge.includes('string'))
console.log(challenge.split(""))
let social = 'Facebook, Google, Microsoft, Apple, IBM, Oracle, Amazon'
console.log(social.split(" ,"))
console.log(challenge.replace('JavaScript', 'Python'))
console.log(challenge.charAt(15))
console.log(challenge.charCodeAt('J')) 
console.log(challenge.indexOf('a'))
// console.log(challenge.lastindexOf('a'))
let sentence = 'You cannot end a sentence with because because because is a conjunction'
console.log(sentence.indexOf('because'))
console.log(sentence.lastIndexOf('because'))
console.log(challenge.search('because'))
console.log(challenge.trim())
console.log(challenge.startsWith('30 Days Of JavaScript'))
console.log(challenge.endsWith('30 Days Of JavaScript'))
console.log(challenge.match('a'))
let join = '30 days of'
console.log(join.concat(' javascript'))
console.log(join.repeat(10))
let statement = 'There is no exercise better for the heart than reaching down and lifting people up.'
console.log(statement)

let terasa = "Love is not patronizing and charity isn't about pity, it is about love. Charity and love are the same -- with charity you give love, so don't just give money but reach out your hand instead."
console.log(terasa)
 let type = Number('10')
console.log(type === 10)

let value1 = Math.round('9.8')
console.log(value1)

let jar = 'I hope this course is not full of jargon.'
console.log(jar.match('jargon'))

const huh = Math.floor(Math.random() *100)
const nub = Math.floor(Math.random() *(500 - 250 + 1)) + 250
console.log(nub)

const randomNumber = Math.floor(Math.random() * (100 - 50 + 1)) + 50
console.log(randomNumber)

const java = "Javascript"

const javarand = Math.floor(Math.random() * java.length)

const javachar = java[javarand]

console.log(javarand, javachar)

console.log('1 1 1 \n2 1 3\n10 13 35\n2 56 7\n67 89 12')
let phrase = 'You cannot end a sentence with because because because is a conjunction'
let pharse2 = phrase.substr(31, 23) 
console.log(phrase.match('because'))
console.log(pharse2)
let love = 'Love is the best thing in this world. Some found their love and some are still looking for their love.'
console.log(love.match(/love/gi))
const equ = 'He earn 24 dollar a month and 10 in annual and 56'
const dig = equ.match(/\d+/gi).map(Number)
const [h1, h2, h3] = dig
const total = (h1 *2) 
const total2 = (h2 *2)
const total3 = (h3 *2)
const Grandtotal = (total) + (total2) + (total3)
console.log(equ)
console.log(dig)
console.log(total)
console.log(Grandtotal)

    const sentence1 = '%I $am@% a %tea@cher%, &and& I lo%#ve %te@a@ching%;. The@re $is no@th@ing; &as& mo@re rewarding as educa@ting &and& @emp%o@weri@ng peo@ple. ;I found tea@ching m%o@re interesting tha@n any ot#her %jo@bs. %Do@es thi%s mo@tiv#ate yo@u to be a tea@cher!? %Th#is 30#Days&OfJavaScript &is al@so $the $resu@lt of &love& of tea&ching'

    const repla = sentence1.replace(/[^\w\s]/gi, "")
    console.log(repla)