let form = document.getElementById('form');
let successMessage = document.getElementById('successMessage');
let registrationDetails = document.getElementById('registrationDetails');
let fname = document.getElementById('fname');
let nameError = document.getElementById('nameError');

function validateName() {
    if (fname.value.trim().length >= 3) {
        nameError.textContent = "";
        return true;
    } else {
        nameError.textContent = "Enter a valid name!";
        nameError.style.color = "darkred";
        return false;
    }
}
fname.addEventListener('input', validateName);


let email = document.getElementById('email');
let emailError = document.getElementById('emailError');
let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function validateEmail() {
    if (regex.test(email.value.trim())) {
        emailError.textContent = "";
        return true;
    } else {
        emailError.textContent = "Email invalid!";
        emailError.style.color = "darkred";
        return false;
    }
}
email.addEventListener('input', validateEmail);


let mobile = document.getElementById('tel');
let phonError = document.getElementById('telError');

function validateMobile() {
    if (/^\d{10}$/.test(mobile.value.trim())) {
        phonError.textContent = "";
        return true;
    } else {
        phonError.textContent = "Mobile no must contain exactly 10 digits!";
        phonError.style.color = "darkred";
        return false;
    }
}
mobile.addEventListener('input', validateMobile);


let gender = document.querySelectorAll('input[name="gender"]');
let genderError = document.getElementById('genderError');

function validateGender() {
    let genderSelect = document.querySelector('input[name="gender"]:checked');

    if (!genderSelect) {
        genderError.textContent = "Select a gender!";
        genderError.style.color = "darkred";
        return false;
    } else {
        genderError.textContent = "";
        return true;
    }
}
for (let radio of gender) {
    radio.addEventListener('change', validateGender);
}


let areaOfInterest = document.querySelectorAll('input[name="areaofinterest"]');
let aoIError = document.getElementById('aoIError');

function validateAreaOfInterest() {
    let selectedInterest = document.querySelectorAll('input[name="areaofinterest"]:checked');
    if (selectedInterest.length === 0) {
        aoIError.textContent = "Select an area of interest!";
        aoIError.style.color = "darkred";
        return false;
    } else {
        aoIError.textContent = "";
        return true;
    }
}
for (let checkbox of areaOfInterest) {
    checkbox.addEventListener('change', validateAreaOfInterest);
}


let registrations = JSON.parse(localStorage.getItem("registrations")) || [];
form.addEventListener('submit', function(event) {

    event.preventDefault();

    let nameValid = validateName();
    let emailValid = validateEmail();
    let mobileValid = validateMobile();
    let genderValid = validateGender();
    let aoIValid = validateAreaOfInterest();

    if (!nameValid || !emailValid || !mobileValid || !genderValid || !aoIValid) {
        successMessage.textContent = "";
        registrationDetails.textContent = "";
        return;
    }

    let registrationId = "EVT" + Date.now();
    let name = fname.value.trim();
    let emailValue = email.value.trim();
    let mobileValue = mobile.value.trim();

    let selectedGender = document.querySelector('input[name="gender"]:checked').value;
    let department = document.querySelector('select[name="department"]').value;
    let year = document.querySelector('select[name="yos"]').value;
    let eventName = document.getElementById('event-select').value;

    let selectedInterests = [];
        for (let checkbox of areaOfInterest) {
            if (checkbox.checked) {
                selectedInterests.push(checkbox.value);
            }
        }

    let registrationDate = new Date().toLocaleDateString();

    let registration = {
        id: registrationId,
        name: name,
        email: emailValue,
        mobile: mobileValue,
        gender: selectedGender,
        department: department,
        year: year,
        event: eventName,
        interests: selectedInterests,
        date: registrationDate,
        status: "Active"
    };

    registrations.push(registration);
    localStorage.setItem("registrations",JSON.stringify(registrations));

    successMessage.innerHTML = `
        <h2>Registration Successful!</h2>`;

    registrationDetails.innerHTML = `
        <h3>Registration Details</h3>
        <p><b>Registration ID:</b> ${registrationId}</p>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${emailValue}</p>
        <p><b>Mobile:</b> ${mobileValue}</p>
        <p><b>Gender:</b> ${selectedGender}</p>
        <p><b>Department:</b> ${department}</p>
        <p><b>Year of Study:</b> ${year}</p>
        <p><b>Selected Event:</b> ${eventName}</p>`;

    displayRegistrations();
});


function displayRegistrations() {
    let container = document.getElementById("myRegistrationsTable");
    if (!container) {
        return;
    }
    container.innerHTML = "";
    if (registrations.length === 0) {
        container.innerHTML = "<p>No registrations found!</p>";
        return;
    }
    let table = `
        <table border="1" cellpadding="10" width="100%">
            <tr>
                <th>Registration ID</th>
                <th>Participant Name</th>
                <th>Email Address</th>
                <th>Selected Event</th>
                <th>Registration Date</th>
                <th>Registration Status</th>
                <th>Actions</th>
            </tr>`;

    for (let registration of registrations) {
        table += `
            <tr>
                <td>${registration.id}</td>
                <td>${registration.name}</td>
                <td>${registration.email}</td>
                <td>${registration.event}</td>
                <td>${registration.date}</td>
                <td>${registration.status}</td>
                <td>
                    <button onclick="viewRegistration('${registration.id}')">View</button>
                    <button onclick="cancelRegistration('${registration.id}')">Cancel</button>
                </td>
            </tr>`;
    }

    table += "</table>";
    container.innerHTML = table;
}


function viewRegistration(id) {
    let selected = registrations.find(function(registration) {
        return registration.id === id;
    });

    if (selected) {
        alert(
            "REGISTRATION DETAILS\n\n" +
            "Registration ID: " + selected.id +
            "\nParticipant Name: " + selected.name +
            "\nEmail: " + selected.email +
            "\nMobile: " + selected.mobile +
            "\nSelected Event: " + selected.event +
            "\nRegistration Date: " + selected.date +
            "\nRegistration Status: " + selected.status
        );
    }
}


function cancelRegistration(id) {
    let confirmation = confirm(
        "Are you sure you want to cancel this registration?"
    );
    if (confirmation) {
        let selected = registrations.find(function(registration) {
            return registration.id === id;
        });
        if (selected && selected.status === "Active") {
            selected.status = "Cancelled";

            localStorage.setItem(
                "registrations",
                JSON.stringify(registrations)
            );

            alert("Registration cancelled successfully!");
            displayRegistrations();

        } else {
            alert("This registration is already cancelled!");
        }
    }
}

displayRegistrations();