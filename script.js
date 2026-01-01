function openBooking(trip) {
  document.getElementById("tripName").value = trip;
  document.getElementById("bookingForm").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const trip = document.getElementById("tripName").value;

  const whatsappNumber = "917875301029"; 

  const message =
`Hello Explore Nation 👋

I want to book a trip.

📍 Trip: ${trip}
👤 Name: ${name}
📞 Phone: ${phone}
📧 Email: ${email}

Please share further details.`;

  const whatsappURL =
    "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);

  window.open(whatsappURL, "_blank");
});
const bookingSection = document.getElementById("booking");

document.querySelectorAll('a[href="#booking"]').forEach(link => {
  link.addEventListener("click", () => {
    setTimeout(() => {
      bookingSection.classList.add("highlight");

      setTimeout(() => {
        bookingSection.classList.remove("highlight");
      }, 2000);
    }, 600);
  });
});

