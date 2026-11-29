
console.log("Jitendra kumar")

// innerHTML returns the HTML content inside an element.
console.log(document.querySelector(".box").innerHTML)

// innerText returns the visible text of an element.
console.log(document.querySelector(".box").innerText)

// textContent returns all text content, including hidden text.
console.log(document.querySelector(".box").textContent)

console.log(document.querySelector(".container").innerHTML)
console.log(document.querySelector(".container").innerText)
console.log(document.querySelector(".container").textContent)

// outerHTML includes the element itself along with its inner HTML.
console.log(document.querySelector(".box").outerHTML)
console.log(document.querySelector(".container").outerHTML)

// tagName and nodeName return the element's tag name.
console.log(document.querySelector(".container").tagName)
console.log(document.querySelector(".container").nodeName)

// hidden checks whether the hidden property is enabled.
console.log(document.querySelector(".container").hidden)
// console.log(document.querySelector(".container").hidden = true)

// innerHTML can also be used to change an element's HTML content.
// console.log(document.querySelector(".box").innerHTML = "Hey I am jk")

// Check whether an attribute exists.
console.log(document.querySelector(".box").hasAttribute("style"))

// Get the value of an attribute.
console.log(document.querySelector(".box").getAttribute("style"))

// Set or update an attribute.
console.log(document.querySelector(".box").setAttribute("style", "display:inline"))

// Returns all attributes of an element.
console.log(document.querySelector(".box").attributes)

// Remove an attribute from an element.
console.log(document.querySelector(".box").removeAttribute("style"))

// designMode allows editing the webpage directly in the browser.
console.log(document.designMode = "on")

// dataset provides access to custom data-* attributes as an object.
console.log(document.querySelector(".Box").dataset)

// Remove the selected element from the DOM.
console.log(document.querySelector(".Box").remove())

// classList provides methods to manage an element's CSS classes.
console.log(document.querySelector(".container").classList)

// add() adds a class only if it is not already present.
console.log(document.querySelector(".container").classList.add("jk"))

// remove() removes the specified class.
console.log(document.querySelector(".container").classList.remove("jk"))

// toggle() adds a class if absent and removes it if already present.
console.log(document.querySelector(".container").classList.toggle("jk"))
