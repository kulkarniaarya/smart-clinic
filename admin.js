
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

function updateDashboard() {

    const queue = getQueue();

    const total = queue.patients.length;

    const completed = queue.patients.filter(
        p => p.status === "Completed"
    ).length;

    const active =
        queue.currentToken <= queue.lastToken;

    const waiting = Math.max(
        0, total - completed - (active ? 1 : 0)
    );

    document.getElementById("totalPatients")
        .textContent = total;

    document.getElementById("waitingPatients")
        .textContent = waiting;

    document.getElementById("completedPatients")
        .textContent = completed;

    document.getElementById("adminCurrentToken")
        .textContent = active
        ? "#" + String(queue.currentToken).padStart(2, "0")
        : "--";

    document.getElementById("nextToken")
        .textContent =
        queue.currentToken < queue.lastToken
        ? "Next Token: #" + (queue.currentToken + 1)
        : "No next patient";

    document.getElementById("nextPatientBtn")
        .disabled = !active;

    displayPatients(queue);
}

function nextPatient() {

    const queue = getQueue();

    if (queue.currentToken > queue.lastToken) {
        return;
    }

    const patient = queue.patients.find(
        p => p.token === queue.currentToken
    );

    if (patient) {
        patient.status = "Completed";
    }

    queue.currentToken++;

    saveQueue(queue);
    updateDashboard();
}

function addWalkIn() {

    const queue = getQueue();

    queue.lastToken++;

    const token = queue.lastToken;

    queue.patients.push({
        token: token,
        status: "Waiting",
        bookingTime: new Date().toISOString()
    });

    saveQueue(queue);

    document.getElementById("walkInResult")
        .innerHTML = `
        <div style="background:#e0f2f1;
                    padding:15px;
                    margin-top:15px;
                    border-radius:10px;
                    text-align:center;">
            <h3>Token Generated Successfully!</h3>
            <h1 style="color:#00897b;">
                #${token}
            </h1>
        </div>
    `;

    updateDashboard();
}

function displayPatients(queue) {

    const list = document.getElementById("patientList");

    if (queue.patients.length === 0) {
        list.textContent = "No patients available.";
        return;
    }

    list.innerHTML = "";

    queue.patients.forEach(patient => {

        let status = "Waiting";
        let statusClass = "status";

        if (patient.status === "Completed") {

            status = "Completed";
            statusClass += " completed";

        } else if (
            patient.token === queue.currentToken
        ) {

            status = "Consulting";
            statusClass += " consulting";
        }

        list.innerHTML += `
            <div class="patient-row">
                <strong>Token #${patient.token}</strong>
                <span class="${statusClass}">
                    ${status}
                </span>
            </div>
        `;
    });
}

function resetQueue() {

    const confirmed = confirm(
        "Are you sure you want to reset the entire queue?"
    );

    if (!confirmed) {
        return;
    }

    saveQueue({
        currentToken: 1,
        lastToken: 0,
        patients: []
    });

    document.getElementById("walkInResult")
        .innerHTML = "";

    updateDashboard();

    alert("Daily queue reset successfully!");
}

window.addEventListener("storage", updateDashboard);

setInterval(updateDashboard, 3000);

updateDashboard();
