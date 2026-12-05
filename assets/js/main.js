// Demo template configuration: replace with the salon's real WhatsApp number in international format, digits only.
const SALON_WHATSAPP = "2567XXXXXXXX";
document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
document.querySelectorAll(".booking-form").forEach(form=>form.addEventListener("submit",e=>{
 e.preventDefault();
 const data=new FormData(form);
 const fields=[["Name","name"],["Phone","phone"],["Service","service"],["Preferred date","date"],["Preferred time","time"],["Location","location"],["Notes","notes"]];
 const lines=["Hello! I would like to make a salon booking."];
 fields.forEach(([label,key])=>{const value=(data.get(key)||"").toString().trim();if(value)lines.push(label+": "+value)});
 if(SALON_WHATSAPP.includes("X")){alert("This is a demonstration. Add the salon's real WhatsApp number in assets/js/main.js before accepting bookings.");return;}
 window.open("https://wa.me/"+SALON_WHATSAPP+"?text="+encodeURIComponent(lines.join("\n")),"_blank","noopener");
}));
document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());