/*document.querySelector(".send_btn").addEventListener("click", async () => {
  
  // e.preventDefault();
  const name = document.querySelector("input[type='text']").value;
  const email = document.querySelector("input[type='email']").value;
  const message = document.querySelector("textarea").value;
  const response = await fetch("http://localhost:3000/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, message })
  });
  const data = await response.json();
  if (response.ok) {
    alert(data.message);
  } else {
    alert("Error sending message: " + data.message);
  }
})*/


document .querySelector(".contact .btn") .addEventListener("click", async function (e) { e.preventDefault(); const name = document.querySelector('input[type="text"]'); const email = document.querySelector('input[type="email"]'); const message = document.querySelector("textarea"); const response = await fetch("https://brand-backend-nine.vercel.app/api/contact", { method: "POST", headers: { "Content-Type": "application/json", }, body: JSON.stringify({ name: name.value, email: email.value, message: message.value, }), }); const data = await response.json(); if (response.ok) { ((name.value = ""), (email.value = ""), (message.value = ""), alert(data.message)); } else { alert("Error sending message:" + data.message); } });
Spam

