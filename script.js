const $ = (id) => document.getElementById(id);
$("year").textContent = new Date().getFullYear();

$("menuBtn").addEventListener("click", () => $("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a => a.addEventListener("click", () => $("nav").classList.remove("open")));

const dialog = $("adminDialog");
$("adminBtn").addEventListener("click", () => {
  const settings = JSON.parse(localStorage.getItem("zeSettings") || "{}");
  $("waNumber").value = settings.whatsapp || "";
  $("welcomeText").value = settings.welcome || "Your ideas, our digital space.";
  dialog.showModal();
});
$("saveSettings").addEventListener("click", () => {
  const settings = {whatsapp: $("waNumber").value.trim().replace(/\D/g, ""), welcome: $("welcomeText").value.trim()};
  localStorage.setItem("zeSettings", JSON.stringify(settings));
  $("saveStatus").textContent = "Settings saved on this device.";
  $("formHint").textContent = settings.whatsapp ? "Messages will open in WhatsApp." : "Add a WhatsApp number in Admin settings.";
});
$("resetSettings").addEventListener("click", () => {
  localStorage.removeItem("zeSettings");
  $("waNumber").value = "";
  $("welcomeText").value = "";
  $("saveStatus").textContent = "Local settings cleared.";
});
$("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const settings = JSON.parse(localStorage.getItem("zeSettings") || "{}");
  if (!settings.whatsapp) {
    $("formHint").textContent = "Please add your WhatsApp number in Admin settings first.";
    $("adminBtn").focus();
    return;
  }
  const message = `Hello ZAMIIR EID!%0AName: ${encodeURIComponent($("visitorName").value)}%0AMessage: ${encodeURIComponent($("visitorMessage").value)}`;
  window.open(`https://wa.me/${settings.whatsapp}?text=${message}`, "_blank", "noopener");
});
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
