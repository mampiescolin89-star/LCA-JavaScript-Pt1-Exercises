// Week 7 Exercise 04 - Error Handling and Helper Functions

// Validate user input and throw custom errors for invalid data.
function validateUserInput(user) {
  if (typeof user !== 'object' || user === null || Array.isArray(user)) {
    throw new TypeError('Input must be a plain object.');
  }

  var requiredFields = ['name', 'email', 'age'];
  requiredFields.forEach(function (field) {
    if (!user.hasOwnProperty(field)) {
      throw new Error('Missing required field: ' + field);
    }
  });

  if (typeof user.name !== 'string' || user.name.trim().length === 0) {
    throw new TypeError('Name must be a non-empty string.');
  }

  if (typeof user.email !== 'string' || !user.email.includes('@')) {
    throw new Error('Email must be a valid string containing "@".');
  }

  if (typeof user.age !== 'number' || Number.isNaN(user.age)) {
    throw new TypeError('Age must be a number.');
  }

  if (user.age < 0 || user.age > 120) {
    throw new RangeError('Age must be between 0 and 120.');
  }

  return {
    name: user.name.trim(),
    email: user.email.trim(),
    age: user.age
  };
}

// Demonstrate multiple error types using try-catch and specific error classes.
function demonstrateMultipleErrorTypes(rawInput) {
  try {
    if (rawInput === undefined) {
      throw new ReferenceError('Input is undefined.');
    }

    if (typeof rawInput !== 'string') {
      throw new TypeError('Expected a string input.');
    }

    var parsed = rawInput.trim();
    if (parsed.length === 0) {
      throw new Error('Input cannot be an empty string.');
    }

    if (parsed.length > 100) {
      throw new RangeError('Input is too long; maximum length is 100 characters.');
    }

    return 'Processed value: ' + parsed.toUpperCase();
  } catch (error) {
    console.error('demonstrateMultipleErrorTypes caught:', error.name + ':', error.message);
    return null;
  }
}

// String manipulation helper functions.
var stringHelpers = {
  capitalize: function (text) {
    if (typeof text !== 'string') {
      throw new TypeError('capitalize expects a string.');
    }
    if (text.length === 0) {
      return '';
    }
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  },

  reverseString: function (text) {
    if (typeof text !== 'string') {
      throw new TypeError('reverseString expects a string.');
    }
    return text.split('').reverse().join('');
  },

  isPalindrome: function (text) {
    if (typeof text !== 'string') {
      throw new TypeError('isPalindrome expects a string.');
    }
    var normalized = text.toLowerCase().replace(/[^a-z0-9]/g, '');
    return normalized === normalized.split('').reverse().join('');
  },

  truncate: function (text, maxLength) {
    if (typeof text !== 'string') {
      throw new TypeError('truncate expects a string.');
    }
    if (typeof maxLength !== 'number' || maxLength < 0) {
      throw new TypeError('truncate expects a non-negative number for maxLength.');
    }
    if (text.length <= maxLength) {
      return text;
    }
    return text.slice(0, maxLength).trim() + '...';
  }
};

// Array operation helper functions.
var arrayHelpers = {
  sumArray: function (values) {
    if (!Array.isArray(values)) {
      throw new TypeError('sumArray expects an array.');
    }
    return values.reduce(function (sum, value) {
      if (typeof value !== 'number' || Number.isNaN(value)) {
        throw new TypeError('sumArray expects only numbers.');
      }
      return sum + value;
    }, 0);
  },

  averageArray: function (values) {
    if (!Array.isArray(values)) {
      throw new TypeError('averageArray expects an array.');
    }
    if (values.length === 0) {
      return 0;
    }
    return arrayHelpers.sumArray(values) / values.length;
  },

  findMaxValue: function (values) {
    if (!Array.isArray(values)) {
      throw new TypeError('findMaxValue expects an array.');
    }
    if (values.length === 0) {
      throw new RangeError('findMaxValue requires at least one element.');
    }
    return values.reduce(function (max, value) {
      if (typeof value !== 'number' || Number.isNaN(value)) {
        throw new TypeError('findMaxValue expects only numbers.');
      }
      return value > max ? value : max;
    }, values[0]);
  },

  uniqueValues: function (values) {
    if (!Array.isArray(values)) {
      throw new TypeError('uniqueValues expects an array.');
    }
    return values.filter(function (value, index) {
      return values.indexOf(value) === index;
    });
  }
};

// Example usage.
console.log('--- Error Handling and Helper Functions Demo ---');

var validUser = {
  name: 'Andre',
  email: 'andre@example.com',
  age: 22
};

try {
  var cleanedUser = validateUserInput(validUser);
  console.log('Validated user:', cleanedUser);
} catch (error) {
  console.error('Validation failed:', error.name + ':', error.message);
}

console.log(demonstrateMultipleErrorTypes('  strong input example  '));
console.log(demonstrateMultipleErrorTypes('')); // should show a handled error
console.log(demonstrateMultipleErrorTypes(undefined)); // handled ReferenceError
console.log(demonstrateMultipleErrorTypes(42)); // handled TypeError

console.log('Capitalize:', stringHelpers.capitalize('javascript'));
console.log('Reverse:', stringHelpers.reverseString('helper'));
console.log('Is palindrome:', stringHelpers.isPalindrome('Race car'));
console.log('Truncate:', stringHelpers.truncate('This sentence is too long to display fully.', 20));

var numbers = [8, 16, 4, 23, 16, 42];
console.log('Sum:', arrayHelpers.sumArray(numbers));
console.log('Average:', arrayHelpers.averageArray(numbers));
console.log('Max value:', arrayHelpers.findMaxValue(numbers));
console.log('Unique values:', arrayHelpers.uniqueValues(numbers));
