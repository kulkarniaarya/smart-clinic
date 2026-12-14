
const STORAGE_KEY = "smartClinicQueue";

function getQueue() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
        currentToken: 1,
        lastToken: 0,
        patients: []
    };
}

function saveQueue(queue) {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(queue)
    );
}

function updateCurrentToken() {
    const queue = getQueue();

    document.getElementById("currentToken").textContent =
        queue.currentToken <= queue.lastToken
        ? "#" + String(queue.currentToken).padStart(2, "0")
        : "No Queue";
}

document.getElementById("bookingForm")
    .addEventListener("submit", function(event) {

    event.preventDefault();

    const queue = getQueue();

    queue.lastToken++;

    const token = queue.lastToken;

    queue.patients.push({
        token: token,
        status: "Waiting",
        bookingTime: new Date().toISOString()
    });

    saveQueue(queue);

    const ahead = Math.max(
        0, token - queue.currentToken
    );

    const waitingTime = ahead * 5;

    const result = document.getElementById("bookingResult");

    result.hidden = false;

    result.innerHTML = `
        <h2>Booking Successful!</h2>
        <p>Your Token Number</p>
        <h1 style="font-size:48px;">#${token}</h1>
        <p>Patients Ahead: ${ahead}</p>
        <p>Estimated Wait: ${waitingTime} minutes</p>
        <p>Please save your token number.</p>
        <button type="button"
    style="background:#25D366;color:white;"
    onclick="shareWhatsApp(${token})">
    Share Token on WhatsApp
</button>
    `;

    this.reset();

    updateCurrentToken();
});

function trackBooking() {

    const token = Number(
        document.getElementById("trackToken").value
    );

    const queue = getQueue();

    const result = document.getElementById("trackingResult");

    const patient = queue.patients.find(
        p => p.token === token
    );

    if (!patient) {
        result.textContent =
            "Invalid token. Please check your token number.";
        return;
    }

    if (
        patient.status === "Completed" ||
        token < queue.currentToken
    ) {
        result.textContent =
            "Your consultation is completed.";
        return;
    }

    if (token === queue.currentToken) {
        result.innerHTML = `
            <h2>It's Your Turn!</h2>
            <p>Please contact the receptionist.</p>
        `;
        return;
    }

    const ahead = token - queue.currentToken;

    result.innerHTML = `
        <h2>Token #${token}</h2>
        <p>Status: Waiting</p>
        <p>Patients Ahead: ${ahead}</p>
        <p>Estimated Wait: ${ahead * 5} minutes</p>
    `;
}

window.addEventListener("storage", updateCurrentToken);

setInterval(updateCurrentToken, 3000);

updateCurrentToken();
function shareWhatsApp(token) {

    const queue = getQueue();

    const ahead = Math.max(
        0, token - queue.currentToken
    );

    const message =
        "SMART CARE CLINIC\n\n" +
        "Token Number: #" + token + "\n" +
        "Patients Ahead: " + ahead + "\n" +
        "Estimated Wait: " + (ahead * 5) +
        " minutes\n\n" +
        "Demo Booking Only\n\n" +
        "Clinic App:\n" +
        "https://kulkarniaarya.github.io/smart-clinic/";

    window.open(
        "https://wa.me/?text=" +
        encodeURIComponent(message),
        "_blank",
        "noopener"
    );
}
