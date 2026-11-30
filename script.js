const eventDate = document.getElementById("date");
const dateMessage = document.getElementById("dateMessage");
const quoteForm = document.querySelector(".quoteForm");

function toInputValue(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
}

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
eventDate.min = toInputValue(tomorrow);

function validateDate() {

    if (!eventDate.value) {
        dateMessage.textContent = "";
        eventDate.setCustomValidity("");
        return true;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(eventDate.value + "T00:00:00");

    if (selectedDate > today) {
        dateMessage.textContent = "Valid date!";
        dateMessage.style.color = "green";
        eventDate.setCustomValidity("");
        return true;
    }

    dateMessage.textContent = "Please select a future date. Today and past dates are not valid.";
    dateMessage.style.color = "red";
    eventDate.setCustomValidity("Please select a future date.");
    return false;
}

eventDate.addEventListener("change", validateDate);
eventDate.addEventListener("input", validateDate);

quoteForm.addEventListener("submit", function (event) {
    if (!validateDate()) {
        event.preventDefault();
        eventDate.focus();
    }
});
