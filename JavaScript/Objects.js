// Creat a simple object

const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
};

// Accessing object properties

// With dot notation
car.brand;

// With bracket notation

car["year"];

// Construct an object

function Player(name, marker) {
  this.name = name;
  this.marker = marker;
}

const player = new Player("Andres", "O");
console.log(player.name); // 'Andres'
console.log(player.marker); // 'O'

// Add a method to an object

function Human(name, age) {
  this.name = name;
  this.age = age;
  this.sayHello = function () {
    console.log("Hello, my name is " + this.name);
  };
}

const Human1 = new Human("Alice", 30);
const Human2 = new Human("Bob", 25);
Human1.sayHello(); // "Hello, my name is Alice"
Human2.sayHello(); // "Hello, my name is Bob"

// Constructor with new.target

function Animal(typeAninmal) {
  if (!new.target) {
    throw Error("You must use the new operator to call the Animal constructor");
  }

  this.typeAninmal = typeAninmal;
  this.sayWhatAnimalIs = function () {
    console.log("I am a " + this.typeAninmal);
  };
}

function Book(title, ayhtor, pages, read) {
  this.title = title;
  this.ayhtor = ayhtor;
  this.pages = pages;
  this.read = read;

  this.info = function () {
    if (this.read) {
      return `${this.title} by ${this.ayhtor}, ${this.pages} pages, already read`;
    } else {
      return `${this.title} by ${this.ayhtor}, ${this.pages} pages, not read yet`;
    }
  };
}


const Book1 = new Book("The Hobbit", "J.R.R. Tolkien", 295, true);

console.log(Book1.info()); // "The Hobbit by J.R.R. Tolkien, 295 pages, already read"

// "The Hobbit by J.R.R. Tolkien, 295 pages, already read

// Prototype

function Dog(name) {
    this.name = name;
}

Dog.prototype.bark = function() {
    return "Woof! My name is " + this.name;
}

Dog.prototype.eat(food) = function() {
    return this.name + " is eating " + food;
}


const Dog1 = new Dog("Buddy");
const Dog2 = new Dog("Max");

console.log(Dog1.bark == Dog2.bark); // "Woof! My name is Buddy"

Dog1.valueOf();


// Inheritance with prototype 

function Person(name) {
    this.name = name;
}

Person.prototype.sayName = function() {
    return "My name is " + this.name;
}

function Player(name, marker) {
    this.name = name;
    this.marker = marker;
}

Player.prototype.getMarker = function() {
    return 'My marker is ' + this.marker;
}


Object.setPrototypeOf(Player.prototype, Person.prototype);


const player1 = new Player("Alice", "X");

player1.sayName(); // "My name is Alice"
player1.getMarker(); // "My marker is X"


