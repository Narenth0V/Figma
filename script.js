
const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    const message = document.getElementById("message");

    message.innerHTML =
        "Thank you, " + name +
        "! Your registration was successful.";

    form.reset();

});
