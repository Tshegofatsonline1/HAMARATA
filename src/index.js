//STAFF DATA //
 
let staff = [
    {
        id: 1,
        name: "Modikoe Moithupi",
        job: "Chaiperson"
    },
    {
        id: 2,
        name: "Tirelo Mokwena",
        job: "Q-marshal"
    },
    {
        id: 3,
        name: "Mitchelle Ramonyai",
        job: "Clerk"
    },
    {
        id: 4,
        name: "Lebogang Masango",
        job: "Q-Marshal"
        

    },

];

// select items
let names = document.getElementById("names");
let job = document.getElementById("job");

let prevBtn = document.querySelector('.prev-btn')
let nextBtn = document.querySelector('.next-btn')

// starting item
let currentItem = 1;
 
// Set initial item
window.addEventListener("DOMContentLoaded", function {
    let item = staff[currentItem];
    names.textContent = item.names;

});
