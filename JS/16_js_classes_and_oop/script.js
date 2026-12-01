
// Objects can inherit properties and methods from other objects
// through their prototype.

// let animal = {
//     eats: true
// };

// let rabbit = {
//     jumps: true
// };

// Sets animal as the prototype of rabbit.
// rabbit.__proto__ = animal;

// Now rabbit can access both its own and inherited properties.
// console.log(rabbit.eats);  // true
// console.log(rabbit.jumps); // true


// Parent class
class Animal {

    constructor(name) {
        // Stores the name in the newly created object.
        this.name = name;

        // Executes whenever an Animal object is created.
        console.log("Object is created...");
    }

    // Method inherited by child classes.
    eats() {
        console.log("Kha raha hoon");
    }

    jumps() {
        console.log("Kood raha hoon");
    }
}


// Lion inherits properties and methods from Animal.
class Lion extends Animal {

    constructor(name) {

        // Calls the parent class constructor.
        // Passes name to Animal's constructor.
        // super() must be called before using this in a derived constructor.
        super(name);

        console.log("Object is created and he is a lion...");
    }

    // Overrides the eats() method of the parent class.
    eats() {

        // Calls the parent class's eats() method.
        super.eats();

        // Executes additional functionality of the child class.
        console.log("Kha raha hoon roar");
    }
}


// Creates an object of Animal class.
let a = new Animal("Bunny");
console.log(a);


// Creates an object of Lion class.
// First Animal constructor executes through super(),
// then the Lion constructor continues.
let l = new Lion("Shera");
console.log(l);


// instanceof checks whether an object belongs to a class
// or inherits from its prototype chain.

console.log(l instanceof Lion);   // true
console.log(l instanceof Animal); // true
console.log(a instanceof Lion);   // false
console.log(a instanceof Animal); // true
