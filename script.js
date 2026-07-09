// ===========================
// BOOKING FORM VALIDATION
// ===========================

const bookingForm = document.getElementById("bookingForm");
const message = document.getElementById("message");

bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get Values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const event = document.getElementById("event").value;
    const tickets = document.getElementById("tickets").value;

    // Regular Expressions
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10,15}$/;

    // Validation
    if (name === "") {
        alert("Please enter your full name.");
        return;
    }

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    if (!phonePattern.test(phone)) {
        alert("Please enter a valid phone number (10-15 digits).");
        return;
    }

    if (event === "") {
        alert("Please select an event.");
        return;
    }

    if (tickets === "" || tickets <= 0) {
        alert("Please enter a valid number of tickets.");
        return;
    }

    // Success Message
    message.innerHTML = `
        <div class="success-message">
            <h3>🎉 Booking Successful!</h3>
            <p>Thank you, <strong>${name}</strong>.</p>
            <p>Your booking for <strong>${event}</strong> has been confirmed.</p>
            <p>Tickets Booked: <strong>${tickets}</strong></p>
            <p>A confirmation email will be sent to <strong>${email}</strong>.</p>
        </div>
    `;

    // Reset Form
    bookingForm.reset();

    // Scroll to Success Message
    message.scrollIntoView({
        behavior: "smooth"
    });
});

// ===========================
// BOOK EVENT BUTTONS
// ===========================

const bookButtons = document.querySelectorAll(".book-btn");

bookButtons.forEach(button => {

    button.addEventListener("click", function () {

        const card = this.parentElement;
        const eventName = card.querySelector("h3").textContent;

        document.getElementById("event").value = eventName;

        document.getElementById("booking").scrollIntoView({
            behavior: "smooth"
        });

    });

});

// ===========================
// NAVBAR ACTIVE LINK
// ===========================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => item.classList.remove("active"));

        this.classList.add("active");

    });

});

// ===========================
// CURRENT YEAR IN FOOTER
// ===========================

const footer = document.querySelector("footer p");
const year = new Date().getFullYear();

footer.innerHTML = `© ${year} EventBook. All Rights Reserved.`;