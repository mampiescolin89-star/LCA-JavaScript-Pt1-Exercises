// Exercise 05 - Template Literals and Arrow Functions

// TODO: Create a multiline string using template literals.
const welcomeMessage = `
Welcome to Modern JavaScript!
This is a multiline string using template literals.
It allows us to write multiple lines without concatenation.
We can also include variables: ${new Date().getFullYear()}
`;

console.log(welcomeMessage);

// TODO: Create a function that uses template literals for HTML generation.
const generateUserCard = (name, email, age) => {
  return `
    <div class="user-card">
      <h2>${name}</h2>
      <p>Email: <a href="mailto:${email}">${email}</a></p>
      <p>Age: ${age} years old</p>
    </div>
  `;
};

const userHTML = generateUserCard('John Doe', 'john@example.com', 28);
console.log(userHTML);

// TODO: Convert regular functions to arrow functions.
// Regular function (converted to arrow function):
// function double(x) {
//   return x * 2;
// }

// Arrow function version:
const double = (x) => x * 2;
const triple = (x) => x * 3;
const add = (a, b) => a + b;
const greet = (name) => `Hello, ${name}!`;

console.log('Double of 5:', double(5));
console.log('Triple of 5:', triple(5));
console.log('Add 3 + 7:', add(3, 7));
console.log(greet('Alice'));

// TODO: Use arrow functions with array methods.
const numbers = [1, 2, 3, 4, 5];
const names = ['John', 'Jane', 'Bob', 'Alice'];

// Using map with arrow function
const doubled = numbers.map((num) => num * 2);
console.log('Doubled numbers:', doubled);

// Using filter with arrow function
const evenNumbers = numbers.filter((num) => num % 2 === 0);
console.log('Even numbers:', evenNumbers);

// Using reduce with arrow function
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log('Sum of numbers:', sum);

// Using forEach with arrow function
console.log('Names:');
names.forEach((name) => console.log(`  - ${name}`));

// Using find with arrow function
const firstEven = numbers.find((num) => num % 2 === 0);
console.log('First even number:', firstEven);

// Using some with arrow function
const hasNumberGreaterThanThree = numbers.some((num) => num > 3);
console.log('Has number greater than 3:', hasNumberGreaterThanThree);

// Using every with arrow function
const allPositive = numbers.every((num) => num > 0);
console.log('All numbers positive:', allPositive);

// Combining template literals with array methods
const userList = names.map((name) => `<li>${name}</li>`).join('\n');
const userListHTML = `
  <ul>
    ${userList}
  </ul>
`;
console.log('User list HTML:', userListHTML);
