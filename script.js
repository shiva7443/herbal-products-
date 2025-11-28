function buyNow() {
  alert("Thank you for choosing Herbal Life 🌿. We will contact you soon!");
}

function sendMessage(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;

  alert("Thank you " + name + "! Your message has been sent successfully 🌿");

  document.querySelector("form").reset();
}
