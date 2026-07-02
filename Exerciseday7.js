
// function fullName() {
//   console.log("Your Full Name");
// }


// function fullName(firstName, lastName) {
//   return `${firstName} ${lastName}`;
// }


// function addNumbers(num1, num2) {
//   return num1 + num2;
// }
// e
// function areaOfRectangle(length, width) {
//   return length * width;
// }


// function perimeterOfRectangle(length, width) {
//   return 2 * (length + width);
// }


// function volumeOfRectPrism(length, width, height) {
//   return length * width * height;
// }


// function areaOfCircle(r) {
//   return Math.PI * r * r;
// }


// function circumOfCircle(r) {
//   return 2 * Math.PI * r;
// }


// function density(mass, volume) {
//   return mass / volume;
// }


// function speed(distance, time) {
//   return distance / time;
// }


// function weight(mass, gravity) {
//   return mass * gravity;
// }

// function convertCelsiusToFahrenheit(oC) {
//   return (oC * 9/5) + 32;
// }

// // Calculate BMI
// function calculateBMI(weightKg, heightM) {
//   return weightKg / (heightM * heightM);
// }

// function checkBMI(weightKg, heightM) {
//   const bmi = calculateBMI(weightKg, heightM);
//   if (bmi < 18.5) return 'Underweight';
//   if (bmi >= 18.5 && bmi <= 24.9) return 'Normal weight';
//   if (bmi >= 25 && bmi <= 29.9) return 'Overweight';
//   return 'Obese';
// }


// function checkSeason(month) {
//   const m = month.toLowerCase();
//   if (m === 'september' || m === 'october' || m === 'november') return 'Autumn';
//   if (m === 'december' || m === 'january' || m === 'february') return 'Winter';
//   if (m === 'march' || m === 'april' || m === 'may') return 'Spring';
//   if (m === 'june' || m === 'july' || m === 'august') return 'Summer';
//   return 'Invalid month';
// }

// function findMax(a, b, c) {
//   let max = a;
//   if (b > max) max = b;
//   if (c > max) max = c;
//   return max;
// }

// console.log(findMax(0, 10, 5));      // 10
// console.log(findMax(0, "-10", "-2"));  // 0

// // Exercise 2


// function solveLinEquation(a, b, c) {
//     if (a === 0 && b === 0) return c === 0 ? "Infinite solutions" : "No solution";
//     if (a === 0) return { y: -c / b };
//     if (b === 0) return { x: -c / a };
//     return `y = ${-a/b}x + ${-c/b}`;
// }


// function solveQuadratic(a = 0, b = 0, c = 0) {
//     if (a === 0) return b === 0 ? new Set() : new Set([-c / b]);
    
//     let discriminant = b * b - 4 * a * c;
//     if (discriminant < 0) return new Set(); // No real roots
    
//     let root1 = (-b + Math.sqrt(discriminant)) / (2 * a);
//     let root2 = (-b - Math.sqrt(discriminant)) / (2 * a);
//     return new Set([root1, root2]); 
// }


// function printArray(arr) {
//     arr.forEach(item => console.log(item));
// }


// function showDateTime() {
//     let now = new Date();
//     let pad = (num) => String(num).padStart(2, '0');
    
//     let day = pad(now.getDate());
//     let month = pad(now.getMonth() + 1);
//     let year = now.getFullYear();
//     let hours = pad(now.getHours());
//     let minutes = pad(now.getMinutes());
    
//     console.log(`${day}/${month}/${year} ${hours}:${minutes}`);
// }


// function swapValues(x, y) {
//     let temp = x;
//     x = y;
//     y = temp;
//     console.log(`x => ${x}, y => ${y}`);
// }


// function reverseArray(arr) {
//     let reversed = [];
//     for (let i = arr.length - 1; i >= 0; i--) {
//         reversed.push(arr[i]);
//     }
//     return reversed;
// }


// function capitalizeArray(arr) {
//     return arr.map(item => String(item).toUpperCase());
// }


// function addItem(item) {
//     let arr = []; // Assumes a global array or starts empty
//     arr.push(item);
//     return arr;
// }


// function removeItem(arr, index) {
//     let newArr = [...arr];
//     newArr.splice(index, 1);
//     return newArr;
// }


// function sumOfNumbers(num) {
//     let sum = 0;
//     for (let i = 1; i <= num; i++) sum += i;
//     return sum;
// }


// function sumOfOdds(num) {
//     let sum = 0;
//     for (let i = 1; i <= num; i++) {
//         if (i % 2 !== 0) sum += i;
//     }
//     return sum;
// }


// function sumOfEven(num) {
//     let sum = 0;
//     for (let i = 1; i <= num; i++) {
//         if (i % 2 === 0) sum += i;
//     }
//     return sum;
// }


// function evensAndOdds(num) {
//     let odds = 0;
//     let evens = 0;
//     for (let i = 0; i <= num; i++) {
//         if (i % 2 === 0) evens++;
//         else odds++;
//     }
//     console.log(`The number of odds are ${odds}.`);
//     console.log(`The number of evens are ${evens}.`);
// }


// function sum(...args) {
//     return args.reduce((acc, curr) => acc + curr, 0);
// }


// function randomUserIp() {
//     return Array.from({ length: 4 }, () => Math.floor(Math.random() * 256)).join('.');
// }


// function randomMacAddress() {
//     return Array.from({ length: 6 }, () => 
//         Math.floor(Math.random() * 256).toString(16).padStart(2, '0').toUpperCase()
//     ).join(':');
// }


// function randomHexaNumberGenerator() {
//     let hex = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
//     return `#${hex}`;
// }


// function userIdGenerator() {
//     let chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
//     let id = '';
//     for (let i = 0; i < 7; i++) {
//         id += chars.charAt(Math.floor(Math.random() * chars.length));
//     }
//     return id;}

//     function userIdGeneratedByUser() {
//   const charsInput = prompt("Enter the number of characters per ID:");
//   const idsInput = prompt("Enter the number of IDs to generate:");
  
//   const numChars = parseInt(charsInput);
//   const numIds = parseInt(idsInput);
  
//   if (isNaN(numChars) || isNaN(numIds) || numChars <= 0 || numIds <= 0) {
//     return "Invalid input. Please enter numbers greater than 0.";
//   }

//   const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
//   let result = '';

//   for (let i = 0; i < numIds; i++) {
//     let id = '';
//     for (let j = 0; j < numChars; j++) {
//       id += characters.charAt(Math.floor(Math.random() * characters.length));
//     }
//     result += id + (i < numIds - 1 ? '\n' : '');
//   }
  
//   return result;
// }

// function rgbColorGenerator() {
//   const r = Math.floor(Math.random() * 256);
//   const g = Math.floor(Math.random() * 256);
//   const b = Math.floor(Math.random() * 256);
//   return `rgb(${r},${g},${b})`;
// }

// // Returns an array of any number of random hexadecimal colors
// function arrayOfHexaColors(count) {
//   const colors = [];
//   for (let i = 0; i < count; i++) {
//     const hex = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
//     colors.push(`#${hex}`);
//   }
//   return colors;
// }


// function arrayOfRgbColors(count) {
//   const colors = [];
//   for (let i = 0; i < count; i++) {
//     colors.push(rgbColorGenerator());
//   }
//   return colors;
// }


// function convertHexaToRgb(hex) {
//   let cleanHex = hex.replace('#', '');
//   if (cleanHex.length === 3) {
//     cleanHex = cleanHex.split('').map(char => char + char).join('');
//   }
//   const num = parseInt(cleanHex, 16);
//   const r = (num >> 16) & 255;
//   const g = (num >> 8) & 255;
//   const b = num & 255;
//   return `rgb(${r}, ${g}, ${b})`;
// }


// function convertRgbToHexa(r, g, b) {
//   const toHex = (component) => {
//     const hex = Math.max(0, Math.min(255, component)).toString(16);
//     return hex.length === 1 ? '0' + hex : hex;
//   };
//   return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
// }


// function generateColors(type, count) {
//   if (type === 'hexa') {
//     const res = arrayOfHexaColors(count);
//     return count === 1 ? res[0] : res;
//   } else if (type === 'rgb') {
//     const res = arrayOfRgbColors(count);
//     return count === 1 ? res[0] : res;
//   }
//   return [];
// }

// function shuffleArray(array) {
//   const newArray = [...array];
//   for (let i = newArray.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
//   }
//   return newArray;
// }


// function factorial(num) {
//   if (num < 0) return undefined;
//   if (num === 0 || num === 1) return 1;
//   let result = 1;
//   for (let i = 2; i <= num; i++) {
//     result *= i;
//   }
//   return result;
// }


// function isEmpty(param) {
//   if (param === null || param === undefined) return true;
//   if (typeof param === 'string' || Array.isArray(param)) return param.length === 0;
//   if (typeof param === 'object') return Object.keys(param).length === 0;
//   return false;
// }


// function sum(...args) {
//   return args.reduce((acc, curr) => acc + curr, 0);
// }


// function sumOfArrayItems(arr) {
//   if (!Array.isArray(arr)) return "Feedback: Input must be an array.";
//   const allNumbers = arr.every(item => typeof item === 'number' && !isNaN(item));
//   if (!allNumbers) return "Feedback: All items in the array must be valid numbers.";
//   return arr.reduce((acc, curr) => acc + curr, 0);
// }


// function average(arr) {
//   if (!Array.isArray(arr)) return "Feedback: Input must be an array.";
//   if (arr.length === 0) return 0;
//   const allNumbers = arr.every(item => typeof item === 'number' && !isNaN(item));
//   if (!allNumbers) return "Feedback: All items in the array must be valid numbers.";
//   return arr.reduce((acc, curr) => acc + curr, 0) / arr.length;
// }
// function square() {
//   let num = 2
//   let sq = num * num
//   console.log(sq)
// }
// square()
// function sum(){
//     let one = 1
//     let two = 2
//     let add = one * two
//     console.log(add)
// }
// sum()
// function printFullName (){
//       let firstName = 'Asabeneh'
//       let lastName = 'Yetayeh'
//       let space = ' '
//       let fullName = firstName + space + lastName
//       return fullName
// }
// console.log(printFullName())

// function addition(){
//     let name1 = 'John'
//     let name2 = 'Oyewole'
//     let space1 = ' '
//     let fullname = name1 + space1 + name2 
//     return(fullname)
// }
// console.log(addition())

// function mult(){
//     let ten = 10
//     let ele = 30
//     let cal = ten * ele
//     return(cal)
// }
// console.log(mult())

// function areaOfCircle(r) {
//   let area = Math.PI * r * r
//   return area
// }

// console.log(areaOfCircle(10)) // should be called with one argument

// function square(number) {
//   return number * number
// }

// console.log(square(10))

// function multy(){
//   let a = 5
//   let b = 10
//   let ab = a * b
//   console.log(ab)
// }
// multy()

// function add(){
//   let c = 5
//   let e = 10
//   let f = c + e
//   return f
// }
// console.log(add())
// function adding(){
//   let b = 9
//   let r = 10
//   let red = b + r 
//   return red
// }
// console.log(adding())

// function areaofcycycle(r){
//   let area = Math.PI*r*r
//   return area
// }
// console.log(areaofcycycle(10))
// function hmm(a){
//   let area = a + a + a
//   return area
// }
// console.log(hmm(10))

// function name(firstname, lastname){
//   return `${firstname} ${lastname}`
// }
// console.log(name('John', 'Oyewole'))
// function number(numb1, numb2){
//   return `${numb1} + ${numb2} = 30`
// }
// console.log(number(10,20))

// function funk(arr){
//   let multy = 0;
//   for(let a = 0; a < arr.length; a++){
//    multy = multy + arr[a]
//   }
// return multy
// }
//  const number = [1, 2, 3, 4]
// console.log(funk(number))
 
// function love(arr){
//   const mult = []
//   for( let a = 0; a < arr.length; a++){
//     mult.push(arr[a] **2)
//   }
//   return mult
// }
// const Numb = [1, 3, 4, 5]
// console.log(love(Numb))

function sumall(){
  let sum = 0
  for(let a = 0; a < arguments.length; a++){
     sum += arguments[a]
  }
   return sum
}
console.log(sumall(1, 2, 3, 4, 5))

const summer = n =>{
return n + n
}
console.log(summer(2))

function greetings(Name = 'John'){
  return `${Name} is the Name`
}
console.log(greetings())
console.log(greetings('Oyewole'))

function calculatingage(YourYear, currentYear = 2026){
  return currentYear - YourYear
}
console.log(calculatingage(2020))
console.log(calculatingage(1990, 2030))

function myName(){
  let fn = 'John'
  let ln = 'Oyewle'
  return `${fn} ${ln}`
}
// console.log(myName())
// function area(){
//   let length = prompt(`Enter length`)
//   let height = prompt(`Enter height`)
//   let area = length * height
//   return area 
// }
// console.log(area())
// function BMI(){
//   let weight = prompt(`Enter weight`)
//   let h1 = prompt(`Enter height`) 
//   let m2 = h1 * h1
//   let bmi = weight / m2
//   if(bmi < 18.5){
//     console.log('UnderWeight')
//   }else if(bmi < 24.9){
// console.log('Normal Weight')
//   }else if(bmi <29.9){
//     console.log('OverWeight')
//   }else if( bmi > 30){
//     console.log('Obese')
//   }else{
//     console.log('Invalid Entary')
//   }
//   return bmi 
// }
// console.log(BMI())

// function solveinEquation(){
//   let a = prompt(`Enter a`)
//   let b = prompt(`Enter b`)
//   let c = prompt(`Enter c`)
//   let x = prompt(`Enter x`)
//   let y = prompt(`Enter y`)
//   let qua = a*x + b*y + c 
//   return qua
// }
// console.log(solveinEquation())
// function ex(){
//   let a = '20x'
//   return a
// }
// console.log(a)
// x = b2 + 4ac
function solveQuadEquation(a= 0, b= 0, c= 0){
   let b2 = b **2
   let mult = 4 * a * c
  let qua = b2 + mult 
  return qua
}
console.log(solveQuadEquation())

function reverseitems(a, b, c){
  return `${c} ${b} ${a}`
}

console.log(reverseitems(1, 2, 3))

const countries = ['Finland', 'Sweden', 'Norway', 'Denmark', 'Iceland']
const myItems = ['Mango', 'Orange', 'Pineapple','Watermellon']

// function items(tems){
// const newItems = []
// for(const it of tems){
//  newItems.push(it.toUpperCase())
//  newItems.push('Apple')
//  newItems.unshift('Grape')
// }
// return newItems
// }

// console.log(items(myItems))

const count = countr =>{
  const newArr = []
  for(const country of countr){
    newArr.push(country.toUpperCase(), country.length)
    
  }
  return newArr
}
console.log(count(countries))
console.log(count(myItems))