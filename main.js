// scrollHeight : entire content & padding height (visible + hidden)
// clientHeight : visible content & padding height (without scrollbar)
// scrollTop : distance from top of the element to the top of the visible content
let element = document.querySelector(".scroller");

let height = document.documentElement.scrollHeight - document.documentElement.clientHeight; 
// height of the entire document minus the visible part

console.log(`Document all scroll height: ${document.documentElement.scrollHeight}`); // for testing
console.log(`Document all client height: ${document.documentElement.clientHeight}`); // for testing
console.log(`Total scrollable height: ${height}`); //  for testing

// use the scroll event to track scrolling
window.addEventListener("scroll", () => {
    let scrollTop = document.documentElement.scrollTop; // how much we've scrolled from the top
     //console.log(`Current scrollTop: ${scrollTop}`); // for testing
    let scrollPercent = (scrollTop / height) * 100; // calculate scroll percentage
    //console.log(`Scroll Percentage: ${scrollPercent.toFixed(2)}%`); // for testing
    element.style.width = scrollPercent + "%"; // set the width of the element based on scroll percentage
    //console.log(`Element width set to: ${element.style.width}`); // for testing
    

});

