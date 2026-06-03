/* ==================================================
   Exercise 1 - JavaScript Basics
   ================================================== */

console.log("Welcome to the Community Portal");

window.addEventListener("load", () => {
    alert("Community Portal Loaded Successfully!");
});

/* ==================================================
   Exercise 2 - Data Types
   ================================================== */

const eventName = "Music Festival";
const eventDate = "2026-06-15";
let seats = 50;

console.log(
    `Event: ${eventName},
    Date: ${eventDate},
    Seats: ${seats}`
);

function decreaseSeats() {
    seats--;
}

/* ==================================================
   Exercise 5 - Class and Prototype
   ================================================== */

class Event {
    constructor(name, category, seats, date) {
        this.name = name;
        this.category = category;
        this.seats = seats;
        this.date = date;
    }
}

Event.prototype.checkAvailability =
function () {
    return this.seats > 0;
};

/* ==================================================
   Exercise 6 - Arrays
   ================================================== */

let events = [

    new Event(
        "Music Festival",
        "Music",
        20,
        "2026-06-15"
    ),

    new Event(
        "Food Fair",
        "Food",
        15,
        "2026-07-01"
    ),

    new Event(
        "Baking Workshop",
        "Workshop",
        25,
        "2026-08-01"
    )
];

events.push(
    new Event(
        "Community Marathon",
        "Sports",
        40,
        "2026-09-15"
    )
);

const musicEvents =
events.filter(
    event => event.category === "Music"
);

console.log(musicEvents);

const displayNames =
events.map(
    event => `Workshop on ${event.name}`
);

console.log(displayNames);

/* ==================================================
   Exercise 3 - Conditions & Error Handling
   ================================================== */

events.forEach(event => {

    if (
        event.seats > 0 &&
        new Date(event.date) > new Date()
    ) {
        console.log(event.name);
    }

});

function safeRegister(eventObj) {

    try {

        if(eventObj.seats <= 0) {
            throw new Error(
                "No seats available"
            );
        }

        eventObj.seats--;

    }
    catch(error) {

        console.error(
            error.message
        );

    }
}

/* ==================================================
   Exercise 4 - Functions & Closures
   ================================================== */

function addEvent(event) {
    events.push(event);
}

function registerUser(eventName) {
    console.log(
        `Registered for ${eventName}`
    );
}

function filterEventsByCategory(
    category,
    callback
){

    const filtered =
    clonedEvents.filter(event => {

        if(!category) return true;

        return (
            event.category === category ||
            event.name === category
        );

    });

    callback(filtered);
}

function registrationCounter() {

    let count = 0;

    return function() {
        count++;
        return count;
    };

}

const musicCounter =
registrationCounter();

const totalRegistrationCounter =
registrationCounter();

/* ==================================================
   Exercise 7 - DOM Manipulation
   ================================================== */

const eventSection =
document.querySelector("#events");

function isUpcomingEvent(event) {

    return (
        event.checkAvailability() &&
        new Date(event.date) > new Date()
    );

}

function renderEvents(eventList = events) {

    if(!eventSection) return;

    eventSection.innerHTML =
    "<h2>Upcoming Events</h2>";

    const visibleEvents =
    eventList.filter(event =>
        isUpcomingEvent(event)
    );

    if(visibleEvents.length === 0) {

        eventSection.innerHTML +=
        "<p>No upcoming events with available seats.</p>";

        return;

    }

    visibleEvents.forEach(event => {

        const card =
        document.createElement("div");

        card.classList.add(
            "event-card",
            "eventCard"
        );

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p>${event.category}</p>
            <p>Seats:
            ${event.seats}</p>

            <button
            onclick="registerEvent('${event.name}')">
            Register
            </button>

            <button
            onclick="cancelRegistration('${event.name}')">
            Cancel
            </button>
        `;

        eventSection.appendChild(card);

    });
}

/* ==================================================
   Exercise 8 - Event Handling
   ================================================== */

function registerEvent(name) {

    try {

        const selectedEvent =
        events.find(event =>
            event.name === name
        );

        if(!selectedEvent) {

            throw new Error(
                "Event not found"
            );

        }

        safeRegister(selectedEvent);

        totalRegistrationCounter();

        alert(
            `Registered for ${name}`
        );

        renderEvents();

    }
    catch(error) {

        console.error(
            error.message
        );

    }

}

function cancelRegistration(name) {

    const selectedEvent =
    events.find(event =>
        event.name === name
    );

    if(!selectedEvent) return;

    selectedEvent.seats++;

    console.log(
        `Cancelled registration for ${name}`
    );

    renderEvents();

}

function submitRegistration(event) {

    event.preventDefault();

    formChanged = false;

    const formElement =
    event.target;

    const result =
    document.querySelector("#result");

    const nameValue =
    formElement.elements["name"].value;

    const emailValue =
    formElement.elements["email"].value;

    const eventValue =
    formElement.elements["eventType"].value;

    if(!nameValue || !emailValue || !eventValue) {

        if(result) {

            result.style.color =
            "red";

            result.textContent =
            "Please complete name, email, and event type.";

        }

        return;

    }

    if(result) {

        result.style.color =
        "green";

        result.textContent =
        `Thank you, ${nameValue}. Your registration for ${eventValue} is confirmed.`;

    }

    sessionStorage.setItem(
        "registrationStarted",
        "true"
    );

    console.log(
        "Submitting registration payload",
        {
            name:nameValue,
            email:emailValue,
            event:eventValue
        }
    );

    sendRegistration({
        name:nameValue,
        email:emailValue,
        event:eventValue
    });

}

function validatePhone() {

    const phone =
    document.querySelector("#phone");

    const phoneMsg =
    document.querySelector("#phoneMsg");

    if(!phone || !phoneMsg) return;

    const validPhone =
    /^[0-9]{10}$/.test(phone.value);

    phoneMsg.textContent =
    validPhone
    ? "Valid phone number"
    : "Enter a 10 digit phone number";

}

function showFee(value) {

    const fee =
    document.querySelector("#fee");

    if(!fee) return;

    fee.textContent =
    value
    ? `Event fee: Rs. ${value}`
    : "";

}

function countChars() {

    const feedbackText =
    document.querySelector("#feedbackText");

    const count =
    document.querySelector("#count");

    if(!feedbackText || !count) return;

    count.textContent =
    `Characters: ${feedbackText.value.length}`;

}

function enlargeImage(image) {

    if(!image) return;

    image.style.width =
    image.style.width === "320px"
    ? "200px"
    : "320px";

    image.style.height =
    "auto";

}

function submitFeedback() {

    alert(
        "Feedback submitted successfully!"
    );

}

function videoReady() {

    const videoMessage =
    document.querySelector("#videoMessage");

    if(videoMessage) {

        videoMessage.textContent =
        "Video ready to play";

    }

}

function savePreference(value) {

    if(!value) return;

    localStorage.setItem(
        "preferredEvent",
        value
    );

    sessionStorage.setItem(
        "lastSelectedEvent",
        value
    );

    const preferenceMessage =
    document.querySelector("#preferenceMessage");

    if(preferenceMessage) {

        preferenceMessage.textContent =
        `Preference saved: ${value}`;

    }

}

function clearPreferences() {

    localStorage.clear();

    sessionStorage.clear();

    const preferredEvent =
    document.querySelector("#preferredEvent");

    const preferenceMessage =
    document.querySelector("#preferenceMessage");

    if(preferredEvent) {

        preferredEvent.value = "";

    }

    if(preferenceMessage) {

        preferenceMessage.textContent =
        "Preferences cleared";

    }

}

function findLocation() {

    const locationOutput =
    document.querySelector("#locationOutput");

    if(!locationOutput) return;

    if(!navigator.geolocation) {

        locationOutput.textContent =
        "Geolocation is not supported by this browser.";

        return;

    }

    locationOutput.textContent =
    "Finding your location...";

    navigator.geolocation.getCurrentPosition(

        position => {

            const latitude =
            position.coords.latitude.toFixed(4);

            const longitude =
            position.coords.longitude.toFixed(4);

            locationOutput.textContent =
            `Latitude: ${latitude}, Longitude: ${longitude}`;

        },

        error => {

            if(error.code === error.PERMISSION_DENIED) {

                locationOutput.textContent =
                "Location permission denied.";

            }
            else if(error.code === error.TIMEOUT) {

                locationOutput.textContent =
                "Location request timed out.";

            }
            else {

                locationOutput.textContent =
                "Unable to retrieve location.";

            }

        },

        {
            enableHighAccuracy:true,
            timeout:5000,
            maximumAge:0
        }

    );

}

const categorySelect =
document.querySelector(
    "#preferredEvent"
);

if(categorySelect){

    categorySelect.onchange =
    function(){

        savePreference(
            this.value
        );

        filterEventsByCategory(
            this.value,
            result =>
            console.log(result)
        );

    };
}

const searchBox =
document.querySelector(
    "#searchBox"
);

if(searchBox){

    searchBox.addEventListener(
        "keydown",
        function(event){

            console.log(
                event.key
            );

            const query =
            this.value.toLowerCase();

            const searchedEvents =
            events.filter(item =>
                item.name.toLowerCase().includes(query)
            );

            renderEvents(searchedEvents);

        }
    );
}

/* ==================================================
   Exercise 9 - Async JS
   ================================================== */

function fetchEventsThen(){

    fetch(
    "https://jsonplaceholder.typicode.com/posts"
    )

    .then(response =>
        response.json()
    )

    .then(data =>
        console.log(data)
    )

    .catch(error =>
        console.error(error)
    );
}

async function fetchEventsAsync(){

    try{

        if(eventSection) {

            eventSection.innerHTML =
            `<h2>Upcoming Events</h2>
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>`;

        }

        const response =
        await fetch(
        "https://jsonplaceholder.typicode.com/posts"
        );

        const data =
        await response.json();

        console.log(data);

        renderEvents();

    }

    catch(error){

        console.error(error);

        renderEvents();

    }
}

/* ==================================================
   Exercise 10 - Modern JS
   ================================================== */

function createEvent(
    name="Default Event"
){
    console.log(name);
}

const [firstEvent] = events;

const {
    name,
    category
} = firstEvent;

console.log(
    Object.entries(firstEvent)
);

const clonedEvents =
[...events];

/* ==================================================
   Exercise 11 - Forms
   ================================================== */

const form =
document.querySelector(
"#registrationForm"
);

if(form){

    form.addEventListener(
    "submit",

    function(event){

        event.preventDefault();

        const name =
        this.elements["name"].value;

        const email =
        this.elements["email"].value;

        const selectedEvent =
        this.elements["eventType"].value;

        const result =
        document.querySelector("#result");

        if(
            name === "" ||
            email === "" ||
            selectedEvent === ""
        ){

            if(result) {

                result.style.color =
                "red";

                result.textContent =
                "Fill all required fields";

            }

            return;
        }

        console.log(
            name,
            email,
            selectedEvent
        );

    });

}

const savedPreference =
localStorage.getItem(
    "preferredEvent"
);

if(categorySelect && savedPreference) {

    categorySelect.value =
    savedPreference;

}

let formChanged = false;

document
.querySelectorAll(
    "#registrationForm input, #registrationForm select, #registrationForm textarea"
)
.forEach(field => {

    field.addEventListener(
        "input",
        () => {
            formChanged = true;
        }
    );

});

window.addEventListener(
    "beforeunload",
    function(event) {

        if(!formChanged) return;

        event.preventDefault();

        event.returnValue =
        "You have unfinished form changes.";

    }
);

/* ==================================================
   Exercise 12 - AJAX
   ================================================== */

function sendRegistration(userData = {
    name:"Resident",
    event:"Music Festival"
}){

    const result =
    document.querySelector("#result");

    setTimeout(() => {

        fetch(
        "https://jsonplaceholder.typicode.com/posts",

        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:
            JSON.stringify(userData)
        })

        .then(response =>
            response.json()
        )

        .then(data =>
            {

                console.log(
                    "Success",
                    data
                );

                if(result) {

                    result.style.color =
                    "green";

                    result.textContent =
                    "Registration sent successfully.";

                }

            }
        )

        .catch(error => {

            console.error(error);

            if(result) {

                result.style.color =
                "red";

                result.textContent =
                "Registration could not be sent.";

            }

        });

    },2000);
}

/* ==================================================
   Exercise 13 - Debugging
   ================================================== */

console.log(
    "Form Submission Started"
);

console.log(events);

/* ==================================================
   Exercise 14 - jQuery
   ================================================== */

$(document).ready(function(){

    $("#registerBtn").click(
    function(){

        $(".event-card")
        .fadeOut(500)
        .fadeIn(500);

    });

});

/* ==================================================
   Load Functions
   ================================================== */

renderEvents();

fetchEventsThen();

fetchEventsAsync();
