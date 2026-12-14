
function shareTokenOnWhatsApp() {

    const queue = JSON.parse(
        localStorage.getItem("smartClinicQueue")
    );

    if (!queue || !queue.lastToken) {
        alert("Please book your token first.");
        return;
    }

    const token = Number(
        document.getElementById("bookingResult")
        .dataset.token
    );

    if (!token) {
        alert("Please book your token first.");
        return;
    }

    const ahead = Math.max(
        0, token - queue.currentToken
    );

    const wait = ahead * 5;

    const message = `
SMART CARE CLINIC

Digital Token Booking

Token Number: #${token}
Patients Ahead: ${ahead}
Estimated Waiting Time: ${wait} minutes

Track Your Token:
https://kulkarniaarya.github.io/smart-clinic/

Demo Booking Only
Waiting time may vary.

Thank you!
    `;

    const url =
        "https://wa.me/?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank", "noopener");
}

const bookingResult =
    document.getElementById("bookingResult");

const observer = new MutationObserver(() => {

    if (
        !bookingResult.hidden &&
        !document.getElementById("whatsappBtn")
    ) {

        const queue = JSON.parse(
            localStorage.getItem("smartClinicQueue")
        );

        if (!queue || !queue.lastToken) return;

        bookingResult.dataset.token =
            queue.lastToken;

        const button = document.createElement("button");

        button.id = "whatsappBtn";
        button.type = "button";

        button.textContent =
            "Share Token on WhatsApp";

        button.style.background = "#25D366";
        button.style.color = "#ffffff";

        button.onclick = shareTokenOnWhatsApp;

        bookingResult.appendChild(button);
    }
});

observer.observe(bookingResult, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["hidden"]
});
