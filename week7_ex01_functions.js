// TODO: Create a function called 'multiply' that will take in 3 parameters and multiply all 3 numbers
// together. Note: The argument passed must NOT be the same number.
function multiply(a, b, c) {
  return a * b * c;
}

// TODO: Create a function expression called 'convertToSeconds' that takes in a number of minutes
// as an argument and returns the amount in seconds. Do not use a console.log() inside of the function.
const convertToSeconds = function(minutes) {
  return minutes * 60;
};

// TODO: Create a function called fahrenheitToCelsius that takes the temperature as a parameter and
// returns the equivalent temperature in Celsius. Do not use a console.log() inside of the function.
function fahrenheitToCelsius(fahrenheit) {
  return (fahrenheit - 32) * 5/9;
}

// TODO: Create a function that takes a string as a parameter and returns the reverse of the string.
// Do not use a console.log() inside of the function.
function reverseString(str) {
  return str.split('').reverse().join('');
}

// TODO: Create a function that takes in a string and returns the number of vowels in the sentence.
// Example: countVowels('Javascript') returns 3. Do not use a console.log() inside of the function.
function countVowels(str) {
  const vowels = 'aeiouAEIOU';
  let count = 0;
  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

// TODO: Create an 'isPrime' function that takes a number as a parameter and returns true if the
// number is prime, and false otherwise. Make sure to test your code with 4 numbers.
function isPrime(num) {
  if (num <= 1) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

// ============================================
// Testing the functions
// ============================================

// Test multiply
console.log('multiply(2, 3, 4):', multiply(2, 3, 4)); // 24
console.log('multiply(5, 6, 2):', multiply(5, 6, 2)); // 60

// Test convertToSeconds
console.log('convertToSeconds(5):', convertToSeconds(5)); // 300

// Test fahrenheitToCelsius
console.log('fahrenheitToCelsius(32):', fahrenheitToCelsius(32)); // 0
console.log('fahrenheitToCelsius(212):', fahrenheitToCelsius(212)); // 100

// Test reverseString
console.log('reverseString("hello"):', reverseString('hello')); // "olleh"
console.log('reverseString("Javascript"):', reverseString('Javascript')); // "tpircSavaJ"

// Test countVowels
console.log('countVowels("Javascript"):', countVowels('Javascript')); // 3
console.log('countVowels("Hello World"):', countVowels('Hello World')); // 3

// Test isPrime with 4 numbers
console.log('isPrime(4):', isPrime(4)); // false
console.log('isPrime(7):', isPrime(7)); // true
console.log('isPrime(11):', isPrime(11)); // true
console.log('isPrime(15):', isPrime(15)); // false
