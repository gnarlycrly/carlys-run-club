/*
this file is is my main entry point to the application and contains the main startup function
It asynchronously calls loadEvents to fetch the event data from my backend. 
I wrap it in a try/catch so if the API is down or returns an error, I don’t break the page;
I show a friendly error message inside the events grid instead.
*/

// Run the app once the page has fully loaded
document.addEventListener('DOMContentLoaded', initApp);

// Start the app by loading all events
async function initApp() {
    try {
        await loadEvents();
    } catch (error) {
        document.getElementById('eventsGrid').innerHTML = 
            '<div class="error">Error loading events: ' + error.message + '</div>';
    }
}

// Get events from the API and show them on the page
async function loadEvents() {
    const events = await fetchEvents();
    displayEvents(events);
}