const url = "http://127.0.0.1:8000/api/bookings/";

let insert = function () {
  // Get the form data
  let inpname = document.querySelector("#name").value.trim();
  let inpemail = document.querySelector("#email").value.trim();
  let inpcontact = document.querySelector("#contact").value.trim();
  let inpperson = parseInt(document.querySelector("#person").value.trim());
  let selectMeals = document.querySelector("#meals").value;
  let selectClass = document.querySelector("#select").value;
  let error = document.querySelector(".show_error");

  // Form validation
  if (!inpname || !inpemail || !inpcontact) {
    error.innerHTML = "Please, fill out required fields";
    error.style.color = "red";
    return false;
  }
  if (!inpemail.includes("@") || !inpemail.endsWith(".com")) {
    error.innerHTML = "Invalid email format";
    error.style.color = "red";
    return false;
  }
  if (isNaN(inpcontact) || inpcontact.length !== 10) {
    error.innerHTML = "Please, enter a valid contact number";
    return false;
  }
  if (isNaN(inpperson) || inpperson < 1 || inpperson > 10) {
    error.innerHTML = "Number of person can range from 1-10";
    error.style.color = "red";
    return false;
  }
  if (!selectClass) {
    alert("Please, select class category first to proceed");
    return false;
  }
  error.innerHTML = "";

  // Get rate
  const selectedOption = document.getElementById("select").selectedOptions[0];
  let rate = parseInt(selectedOption.dataset.rate);
  let price = rate * inpperson;

  // POST request
  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: inpname,
      email: inpemail,
      contact: inpcontact,
      person: inpperson,
      class_category: selectClass,
      meal: selectMeals,
      rate: rate,
      price: price
    })
  })
  .then(response => {
    if(!response.ok) throw "Booking failed!";
    return response.json();
  })
  .then(data => {
    alert("Booking Successful");
    location.href = "ticket.html"; // Redirect to ticket page
  })
  .catch(err => console.error("Error:", err));

  return false;
};
