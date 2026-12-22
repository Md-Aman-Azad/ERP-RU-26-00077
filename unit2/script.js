// This function shows a message after the form is submitted.

var form = document.getElementById("eventForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    var studentName = document.getElementById("name").value;
    var selectedEvent = document.querySelector('input[name="event"]:checked').value;

    document.getElementById("message").innerHTML =
        "Thank you " + studentName + ". You have registered for " + selectedEvent + ".";
});
