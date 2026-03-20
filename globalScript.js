
document.addEventListener("submit", async (e) => {
  if (e.target && e.target.id === "main-contact-form") {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    const success = await sendContactUsData(data);
    if (success) {
      form.reset();
      console.log("Form cleared");
      Toastify({
        text: "Message sent successfully",
        duration: 3000,
        gravity: "top",
        position: "right",
        close: true,
        stopOnFocus: true,
        progressBar: true,
        style: {
          background:
            "linear-gradient(135deg, #2563eb, #64748b)",
          color: "#1e293b",
          border: "1px solid #e2e8f0",
          boxShadow: "0 8px 20px #ffffff",
        },
      }).showToast();
    }
  }
});
const sendContactUsData = async (data) => {
  const response = await fetch("http://app.rangeros.com/api/fb8c1094-c2ad-4e5b-960a-d949b38e7ffc/contact-us", {
    method: "POST",
    headers: {"Content-Type": "application/json",},
    body: JSON.stringify(data),
  });
  const res = await response.json();
  console.log("res", res);
  console.log("Data has been saved");
  return res;
};
  