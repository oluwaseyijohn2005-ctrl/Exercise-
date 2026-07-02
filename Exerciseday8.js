// a = 'John'
// b = 'Oyewole'
// c = '!'
// function name(){
// if(true){
//     console.log(a, b, c)
// }
// }
// console.log(a, b, c)


// d = 'Gan'
// e = 'z'
// function gen(){
//     if(true){
//         console.log(d, e)
//         d = 10
//         e = 10
//         console.log(d, e)
//     }
// }
// console.log(gen(d, e))
// console.log(d,e)
// const person = {
//   firstName: 'Asabeneh',
//   lastName: 'Yetayeh',
//   age: 250,
//   country: 'Finland',
//   city: 'Helsinki',
//   skills: [
//     'HTML',
//     'CSS',
//     'JavaScript',
//     'React',
//     'Node',
//     'MongoDB',
//     'Python',
//     'D3.js'
//   ],
//    getname: function(){
//     return `${this.firstName} ${this.lastName}`
//    } 
// }
// console.log(person.getname())
//   console.log(person.skills)
  const person = {
  firstName: 'Asabeneh',
  age: 250,
  country: 'Finland',
  city:'Helsinki',
  skills: ['HTML', 'CSS', 'JS'],
  title: 'teacher',
  address: {
    street: 'Heitamienkatu 16',
    pobox: 2002,
    city: 'Helsinki'
  },
//   getPersonInfo: function() {
//     return `I am ${this.firstName} and I live in ${this.city}, ${this.country}. I am ${this.age}.`
//   }
}

//Object methods: Object.assign, Object.keys, Object.values, Object.entries
//hasOwnProperty

const copyPerson = Object.assign({}, person)
console.log(copyPerson)
const key = Object.keys(person)
console.log(key)
