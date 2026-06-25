function showMessage() {
    showToast(
        "🚀 Welcome to Web Development!"
    );
}
function showToast(message, type = "success") {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.innerHTML = message;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}
const contactForm =
    document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener(
        "submit",
        function (e) {
            e.preventDefault();
            showToast(
                "✅ Form submitted successfully. We will get back to you soon!"
            );
            contactForm.reset();
        });
}