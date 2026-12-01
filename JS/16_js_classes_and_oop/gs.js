
// A class is a blueprint for creating objects.
class User {

    constructor(name) {
        // Assigning a value to this.name invokes the setter automatically.
        this.name = name;
    }

    // Getter: Runs automatically when we access user.name.
    // Returns the value stored in _name.
    get name() {
        return this._name;
    }

    // Setter: Runs automatically when we assign a value to user.name.
    // Used to validate a value before storing it.
    set name(value) {

        // Checking whether the name contains at least 4 characters.
        if (value.length < 4) {
            console.log("Name is too short.");
            return;
        }

        // Stores the valid name in _name.
        this._name = value;
    }

}

// Creating an object and passing "John" to the constructor.
let user = new User("John");

// Getter is automatically called to retrieve the name.
console.log(user.name); // John

// Setter is automatically called to validate the new name.
// "Harry" has 5 characters, so it is valid.
user.name = "Harry";

// Getter returns the updated name.
console.log(user.name); // Harry
