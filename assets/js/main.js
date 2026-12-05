// Demo template configuration: replace with the salon's real WhatsApp number in international format, digits only.
const SALON_WHATSAPP = "2567XXXXXXXX";

document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

// Add an accessible compact navigation control on small screens.
document.querySelectorAll(".nav-wrap").forEach(nav => {
  const links = nav.querySelector(".nav-links");
  if (!links) return;
  const toggle = document.createElement("button");
  toggle.className = "mobile-menu-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Open navigation menu");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", "site-navigation");
  toggle.innerHTML = "<span></span>";
  links.id = "site-navigation";
  nav.insertBefore(toggle, links);
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    nav.classList.toggle("menu-open", open);
  });
  links.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
  }));
});

document.querySelectorAll(".booking-form").forEach(form => form.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(form);
  const fields = [["Name","name"],["Phone","phone"],["Service","service"],["Preferred date","date"],["Preferred time","time"],["Location","location"],["Notes","notes"]];
  const lines = ["Hello! I would like to make a salon booking."];
  fields.forEach(([label,key]) => {
    const value = (data.get(key) || "").toString().trim();
    if (value) lines.push(label + ": " + value);
  });
  if (SALON_WHATSAPP.includes("X")) {
    alert("This is a demonstration. Add the salon's real WhatsApp number in assets/js/main.js before accepting bookings.");
    return;
  }
  window.open("https://wa.me/" + SALON_WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener,noreferrer");
}));
