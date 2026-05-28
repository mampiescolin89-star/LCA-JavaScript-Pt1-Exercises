// Week 7 Exercise 03 - Scope and Objects

// TODO: Create a global variable called globalCount.
var globalCount = 0;

// TODO: Create a function that demonstrates local scope.
function localScopeDemo() {
  var localCount = 5;
  console.log('Inside localScopeDemo, localCount =', localCount);
  console.log('Inside localScopeDemo, globalCount =', globalCount);
  return localCount;
}

// TODO: Create a function that tries to modify both variables.
function modifyCounts(newGlobal, newLocal) {
  globalCount = newGlobal;

  // This local variable is only available inside modifyCounts.
  var localCount = newLocal;
  console.log('Inside modifyCounts, localCount =', localCount);
  console.log('Inside modifyCounts, globalCount =', globalCount);
  return localCount;
}

// TODO: Create a Student constructor function.
function Student(firstName, lastName, age, grade) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.age = age;
  this.grade = grade;
  this.getFullName = function () {
    return this.firstName + ' ' + this.lastName;
  };
  this.getSummary = function () {
    return this.getFullName() + ' is ' + this.age + ' years old and is in grade ' + this.grade + '.';
  };
}

// TODO: Create several student instances.
var studentA = new Student('Andre', 'Smith', 18, 12);
var studentB = new Student('Mia', 'Jones', 17, 11);
var studentC = new Student('Noah', 'Brown', 16, 10);

// TODO: Create an object literal with nested properties.
var classroom = {
  roomNumber: 'B12',
  subject: 'JavaScript',
  teacher: {
    firstName: 'Ava',
    lastName: 'Taylor',
    experienceYears: 8,
    contact: {
      email: 'ava.taylor@example.com',
      phone: '555-0123'
    }
  },
  students: [studentA, studentB, studentC],
  schedule: {
    monday: 'Objects and scope',
    wednesday: 'Functions and constructors',
    friday: 'Review and practice'
  }
};

// Example usage and demonstration logs.
console.log('Initial globalCount =', globalCount);
var returnedLocal = localScopeDemo();
console.log('Returned from localScopeDemo =', returnedLocal);
console.log('After localScopeDemo, globalCount =', globalCount);

var returnedModifiedLocal = modifyCounts(7, 12);
console.log('Returned from modifyCounts =', returnedModifiedLocal);
console.log('After modifyCounts, globalCount =', globalCount);

console.log('Attempt to access localCount outside functions:', typeof localCount === 'undefined' ? 'undefined' : localCount);

console.log('Student A summary:', studentA.getSummary());
console.log('Student B summary:', studentB.getSummary());
console.log('Student C summary:', studentC.getSummary());

console.log('Classroom object literal:', classroom);
console.log('Classroom teacher email:', classroom.teacher.contact.email);
console.log('Classroom Friday lesson:', classroom.schedule.friday);
