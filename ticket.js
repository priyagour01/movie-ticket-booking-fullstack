const url = "http://127.0.0.1:8000/api/bookings/"; // base URL

const bookingForm = document.getElementById("bookingform");
const bookingList = document.getElementById("booking-list");

// POST new booking
bookingForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const person = parseInt(document.getElementById("person").value);
    const class_category = document.getElementById("select").value;
    const meal = document.getElementById("meals").value;
    const rate = parseInt(document.querySelector(`#select option[value="${class_category}"]`).dataset.rate || 0);
    const price = rate * person;

    try {
        const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, contact, person, class_category, meal, rate, price })
        });

        if (res.ok) {
            alert("Booking Successful!");
            bookingForm.reset();
            fetchData();
        } else {
            alert("Booking failed!");
        }
    } catch (err) {
        console.error("Error creating booking:", err);
    }
});

// FETCH all bookings
async function fetchData() {
    bookingList.innerHTML = "";

    try {
        const res = await fetch(url);
        const bookings = await res.json();

        if (!bookings.length) {
            bookingList.innerHTML = "<p>No bookings found.</p>";
            return;
        }

        bookings.forEach(b => {
            const card = document.createElement("div");
            card.className = "booking-card";
            card.dataset.id = b.id;

            card.innerHTML = `
                <p><strong>Name:</strong> <span class="name">${b.name}</span></p>
                <p><strong>Email:</strong> <span class="email">${b.email}</span></p>
                <p><strong>Contact:</strong> <span class="contact">${b.contact}</span></p>
                <p><strong>Persons:</strong> <span class="person">${b.person}</span></p>
                <p><strong>Meal:</strong> <span class="meal">${b.meal}</span></p>
                <p><strong>Class:</strong> <span class="class">${b.class_category}</span></p>
                <p><strong>Rate:</strong> ₹<span class="rate">${b.rate}</span></p>
                <p><strong>Total:</strong> ₹<span class="price">${b.price}</span></p>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            `;

            bookingList.appendChild(card);

            card.querySelector(".delete-btn").addEventListener("click", () => deleteBooking(b.id));
            card.querySelector(".edit-btn").addEventListener("click", () => editBooking(card, b));
        });

    } catch (err) {
        console.error("Error fetching bookings:", err);
    }
}

// DELETE Booking
async function deleteBooking(id) {
    if (!confirm("Are you sure you want to delete this booking?")) return;

    try {
        const res = await fetch(`${url}${id}/`, { method: "DELETE" });
        if (res.ok) fetchData();
        else alert("Delete failed!");
    } catch (err) {
        console.error("Error deleting booking:", err);
    }
}

// EDIT Booking
function editBooking(card, b) {
    card.innerHTML = `
        <input class="name" value="${b.name}">
        <input class="email" value="${b.email}">
        <input class="contact" value="${b.contact}">
        <input class="person" type="number" value="${b.person}">
        <select class="class">
            <option value="silver" ${b.class_category=="silver"?"selected":""}>Silver</option>
            <option value="gold" ${b.class_category=="gold"?"selected":""}>Gold</option>
            <option value="platinum" ${b.class_category=="platinum"?"selected":""}>Platinum</option>
        </select>
        <select class="meal">
            <option value="None" ${b.meal=="None"?"selected":""}>None</option>
            <option value="popcorn" ${b.meal=="popcorn"?"selected":""}>Pop Corn</option>
            <option value="cold_drink" ${b.meal=="cold_drink"?"selected":""}>Cold Drink</option>
            <option value="water_bottle" ${b.meal=="water_bottle"?"selected":""}>Water Bottle</option>
        </select>
        <button class="save-btn">Save</button>
        <button class="cancel-btn">Cancel</button>
    `;

    card.querySelector(".cancel-btn").addEventListener("click", fetchData);
    card.querySelector(".save-btn").addEventListener("click", () => saveBooking(card, b.id));
}

// SAVE Edited Booking
async function saveBooking(card, id) {
    const name = card.querySelector(".name").value.trim();
    const email = card.querySelector(".email").value.trim();
    const contact = card.querySelector(".contact").value.trim();
    const person = parseInt(card.querySelector(".person").value);
    const class_category = card.querySelector(".class").value;
    const meal = card.querySelector(".meal").value;
    const rate = parseInt(card.querySelector(`.class option[value="${class_category}"]`).dataset.rate || 0);
    const price = rate * person;

    try {
      const res = await fetch(`${url}${id}/`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, contact, person, class_category, meal, rate, price })
    });

        if (res.ok) {
            alert("Booking updated successfully!");
            fetchData();
        } else {
            alert("Update failed!");
            console.error("Update failed with status:", res.status);
        }
    } catch (err) {
        console.error("Error updating booking:", err);
    }
}

// Initialize booking list on page load
fetchData();
