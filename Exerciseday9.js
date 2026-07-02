const showElement = (el) => console.log(el);

countries.forEach(showElement);
names.forEach(showElement);
numbers.forEach(showElement);
const toUpper = (str) => str.toUpperCase();
const getLength = (str) => str.length;
const square = (num) => num ** 2;
const getPrice = (item) => item.price;


const countriesUpper = countries.map(toUpper);


const countriesLengths = countries.map(getLength);


const numbersSquare = numbers.map(square);

const namesUpper = names.map(toUpper);


const productsPrices = products.map(getPrice);
const containsLand = (str) => str.toLowerCase().includes('land');
const exact6Chars = (str) => str.length === 6;
const atLeast6Chars = (str) => str.length >= 6;
const startsWithE = (str) => str.toLowerCase().startsWith('e');
const validPrice = (item) => typeof item.price === 'number' && item.price !== '';

const countriesWithLand = countries.filter(containsLand);
const countriesExactly6 = countries.filter(exact6Chars);
const countriesAtLeast6 = countries.filter(atLeast6Chars);
const countriesStartsE = countries.filter(startsWithE);
const filteredProducts = products.filter(validPrice);
const getStringLists = (arr) => arr.filter((item) => typeof item === 'string');
const sumReducer = (acc, curr) => acc + curr;
const countryReducer = (acc, curr, index, arr) => {
  if (index === arr.length - 1) return `${acc}and ${curr} are north European countries`;
  return `${acc}${curr}, `;
};


const totalSum = numbers.reduce(sumReducer, 0);


const countrySentence = countries.reduce(countryReducer, 'Estonia, ');
const isLengthGreaterThan7 = (name) => name.length > 7;
const checkLand = (country) => country.includes('land');

const hasLongNames = names.some(isLengthGreaterThan7);
const doAllContainLand = countries.every(checkLand);
const is6Letters = (str) => str.length === 6;
const isNorway = (str) => str === 'Norway';
const isRussia = (str) => str === 'Russia';

const first6LetterCountry = countries.find(is6Letters);
const first6LetterCountryIndex = countries.findIndex(is6Letters);
const norwayIndex = countries.findIndex(isNorway); 
const russiaIndex = countries.findIndex(isRussia); 

const totalPriceChained = products
  .map(p => Number(p.price) || 0)
  .filter(price => price > 0)
  .reduce((sum, price) => sum + price, 0);
const totalPriceReduceOnly = products.reduce((sum, p) => {
  const price = Number(p.price) || 0;
  return sum + price;
}, 0);
const categorizeCountries = (pattern) => {
  return countries.filter(country => 
    country.toLowerCase().includes(pattern.toLowerCase())
  );
};
const getStartingLettersCount = () => {
  const counts = countries.reduce((acc, country) => {
    const firstLetter = country[0].toUpperCase();
    acc[firstLetter] = (acc[firstLetter] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts).map(([letter, count]) => ({ letter, count }));
};
const getFirstTenCountries = () => {
  return countries.filter((_, index) => index < 10);
};
const getLastTenCountries = () => {
  return countries.slice(-10);
};
const getMostFrequentInitial = () => {
  const counts = countries.reduce((acc, country) => {
    const firstLetter = country[0].toUpperCase();
    acc[firstLetter] = (acc[firstLetter] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts).reduce((max, current) => 
    current[1] > max[1] ? current : max
  )[0];
};