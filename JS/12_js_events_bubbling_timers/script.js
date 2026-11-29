let button = document.getElementById("btn")
// List of all mouse events 
// https://developer.mozilla.org/en-US/docs/Web/API/Element#mouse_events

// dblclick event executes the function when the user double-clicks the element.
button.addEventListener("click", ()=>{
    document.querySelector(".box").innerHTML = "<b>Yayy you were clicked</b> Enjoy your click!"
})

// button selects the HTML element on which we want to listen for an event.
// addEventListener() listens for a specific event on the selected element.
// "click" is a built-in event that occurs when the user clicks on the element.
// function() is the event handler that executes when the specified event occurs.

// contextmenu event executes when the user opens the context menu (usually by right-clicking).
button.addEventListener("contextmenu", ()=>{
    alert("Dont hack us by Right click Please")
})

// keydown event executes when a keyboard key is pressed.
// The event object provides information about the pressed key.
document.addEventListener("keydown", (e)=>{
    console.log(e, e.key, e.keyCode)
})
// e.key gives the pressed key's value, while e.keyCode gives its numeric key code (deprecated).