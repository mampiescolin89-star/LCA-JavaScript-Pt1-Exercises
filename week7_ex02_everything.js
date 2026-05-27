// Week 7 Exercise 02 - Everything

if (typeof console === 'undefined') {
  console = {};
}
if (typeof console.log !== 'function') {
  console.log = function () {
    var args = Array.prototype.slice.call(arguments);
    WScript.Echo(args.join(' '));
  };
}

function sum(value) {
  if (typeof value !== 'number' || !isFinite(value)) {
    return 'The value passed is not a number';
  }

  if (value % 1 !== 0) {
    return 'The value passed is not an integer';
  }

  var total = 0;
  for (var i = 0; i <= value; i += 1) {
    total += i;
  }
  return total;
}

function factorial(number) {
  if (typeof number !== 'number' || !isFinite(number) || number % 1 !== 0 || number < 0) {
    return 'Please provide a non-negative integer';
  }

  var result = 1;
  var steps = [];
  for (var i = number; i > 0; i -= 1) {
    result *= i;
    steps.push(i);
  }

  var expression = steps.join('*') + ' = ' + result;
  console.log(expression);
  return result;
}

function funkyMath() {
  var args = Array.prototype.slice.call(arguments);

  if (args.length === 2) {
    return args[1] - args[0];
  }

  if (args.length === 3) {
    return args[0] + args[1] + args[2];
  }

  if (args.length === 4) {
    var firstPair = args[0] + args[1];
    var secondPair = args[2] + args[3];
    return firstPair / secondPair;
  }

  return 'funkyMath requires 2, 3, or 4 arguments';
}

var numbers = [1, 2, 33, 45, 6, 44];
var oddNumbers = [];

for (var i = 0; i < numbers.length; i += 1) {
  if (numbers[i] % 2 !== 0) {
    oddNumbers.push(numbers[i]);
  }
}

oddNumbers.sort(function (a, b) {
  return a - b;
});

var me = {
  firstName: 'Andre',
  lastName: 'Smith',
  age: 30,
  favouriteColour: 'blue',
  dreamCar: 'Tesla Model S'
};

me.favouriteFood = 'pizza';

delete me.age;

console.log('sum(5) =>', sum(5));
console.log('sum(4.5) =>', sum(4.5));
console.log('sum("hello") =>', sum('hello'));
console.log('factorial(4) =>', factorial(4));
console.log('funkyMath(8, 2) =>', funkyMath(8, 2));
console.log('funkyMath(1, 2, 3) =>', funkyMath(1, 2, 3));
console.log('funkyMath(8, 2, 3, 5) =>', funkyMath(8, 2, 3, 5));
console.log('oddNumbers =>', oddNumbers);
console.log('me =>', me);
