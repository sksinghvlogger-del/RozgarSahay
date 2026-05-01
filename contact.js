document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const { data: { user } } = await supabaseClient.auth.getUser();

  if (!user) {
    window.location.href = "login.html";
    return;
  }

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  const { error } = await supabaseClient
    .from("contact")
    .insert([
      {
        user_id: user.id,
        name: name,
        email: email,
        message: message
      }
    ]);

  const status = document.getElementById("status");

  if (error) {
    status.innerText = "❌ Failed to send message.";
    status.style.color = "red";
  } else {
    status.innerText = "✅ Message sent successfully!";
    status.style.color = "green";
    document.getElementById("contactForm").reset();
  }
});