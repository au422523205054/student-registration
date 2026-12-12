const form = document.getElementById("studentForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const department = document.getElementById("department").value;
    const year = document.getElementById("year").value;

    const message = document.getElementById("message");

    message.textContent = "Registration successful! Welcome, " + name + "!";

    message.style.color = "green";

    console.log({
        name,
        email,
        department,
        year
    });

    form.reset();
});