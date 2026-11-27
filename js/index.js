function updateDashboard() {

    let registrations = JSON.parse(
        localStorage.getItem("registrations")
    ) || [];

    let totalEvents = events.length;
    let totalRegistrations = registrations.length;

    let technicalEvents = 0;
    let culturalEvents = 0;
    let cancelledRegistrations = 0;

    for (let event of events) {

        if (event.category === "Technical Workshop") {
            technicalEvents++;
        }

        if (event.category === "Cultural Event") {
            culturalEvents++;
        }

    }

    for (let registration of registrations) {

        if (registration.status === "Cancelled") {
            cancelledRegistrations++;
        }

    }

    document.getElementById("totalEvents").textContent = totalEvents;

    document.getElementById("totalRegistrations").textContent = totalRegistrations;

    document.getElementById("technicalEvents").textContent = technicalEvents;

    document.getElementById("culturalEvents").textContent = culturalEvents;

    document.getElementById("cancelledRegistrations").textContent = cancelledRegistrations;

}

updateDashboard();