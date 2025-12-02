// ===========================
// MOBILE MENU TOGGLE
// ===========================
const menuButton = document.getElementById('menu-button');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
    navLinks.classList.toggle('open');

    const isOpen = navLinks.classList.contains('open');
    menuButton.textContent = isOpen ? '✕' : '☰';
});


// ===========================
// FORM VALIDATION
// ===========================
const form = document.querySelector("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

// Message display element
const messageBox = document.createElement("p");
messageBox.style.marginTop = "10px";
messageBox.style.fontWeight = "600";
form.appendChild(messageBox);

form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop real submission

    // Reset previous styles
    messageBox.textContent = "";
    messageBox.style.color = "red";

    [nameInput, emailInput, messageInput].forEach(input => {
        input.style.borderColor = "#ccc";
    });

    // Basic validation
    if (
        nameInput.value.trim() === "" ||
        emailInput.value.trim() === "" ||
        messageInput.value.trim() === ""
    ) {
        messageBox.textContent = "⚠ Please fill in all fields.";

        if (nameInput.value.trim() === "") nameInput.style.borderColor = "red";
        if (emailInput.value.trim() === "") emailInput.style.borderColor = "red";
        if (messageInput.value.trim() === "") messageInput.style.borderColor = "red";

        return;
    }

    // Email format check
    if (!emailInput.value.includes("@") || !emailInput.value.includes(".")) {
        messageBox.textContent = "⚠ Please enter a valid email.";
        emailInput.style.borderColor = "red";
        return;
    }

    // SUCCESS
    messageBox.style.color = "green";
    messageBox.textContent = "✔ Message submitted successfully!";

    form.reset();
});
