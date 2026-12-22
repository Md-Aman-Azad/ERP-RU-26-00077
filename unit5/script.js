// Reading student details from the JSON file.

fetch("student.json")
    .then(function(response) {
        return response.json();
    })
    .then(function(student) {
        document.getElementById("aboutText").innerHTML = student.about;
    })
    .catch(function() {
        console.log("Student details could not be loaded.");
    });
