
const saloonCard = document.getElementById("saloonCard");
const services = document.querySelector(".services");

saloonCard.addEventListener(
  "click",
  () => console.log("Saloon Card - Capturing"),
  true
);

services.addEventListener(
  "click",
  () => console.log("Services Section - Capturing"),
  true
);


saloonCard.addEventListener("click", () =>
  console.log("Saloon Card - Bubbling")
);

services.addEventListener("click", () =>
  console.log("Services Section - Bubbling")
);


saloonCard.addEventListener("click", (event) => {
  if (event.target.classList.contains("service-btn")) {
    console.log("Delegated Click:", event.target.textContent);
    alert(`${event.target.textContent} booked successfully!`);
  }
});
