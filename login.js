document.getElementById("loginBtn").addEventListener("click", async () => {

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const messageBox = document.getElementById("loginMessage");

  messageBox.className = "form-message";
  messageBox.innerText = "";

  if (!email || !password) {
    messageBox.classList.add("error");
    messageBox.innerText = "Please enter email and password.";
    return;
  }

  document.getElementById("loginBtn").innerText = "Logging in...";

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password,
  });

  if (error) {
    messageBox.classList.add("error");
    messageBox.innerText = error.message;
    document.getElementById("loginBtn").innerText = "Login";
    return;
  }

  if (data.session) {
    messageBox.classList.add("success");
    messageBox.innerText = "Login successful! Redirecting...";
    setTimeout(() => {
      window.location.href = "home.html";
    }, 1000);
  }
});
