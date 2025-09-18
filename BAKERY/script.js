const form = document.getElementById("form");
const toast = document.getElementById("toast");

function showToast(message, type = "success") {
  // Apply type class
  toast.className = `toast-${type}`;
  toast.textContent = message;

  // Show toast
  toast.style.visibility = "visible";
  toast.style.opacity = "1";
  toast.style.bottom = "50px";

  // Hide after 4 seconds
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.bottom = "30px";
    setTimeout(() => {
      toast.style.visibility = "hidden";
    }, 500);
  }, 4000);
}

form.addEventListener("submit", function(event) {
  event.preventDefault();
  showToast("✅ Thank you! Your message has been sent.", "success");
  form.reset();
});
