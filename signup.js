document.getElementById("signupBtn").addEventListener("click", async (e) => {
  e.preventDefault();

  const role = document.getElementById("role").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const phone = document.getElementById("phone").value;
  const fullName = document.getElementById("fullName").value;

  // Sign up user in Supabase Auth
  const { data, error } = await supabaseClient.auth.signUp({
    email: email,
    password: password,
  });

  if (error) {
    alert(error.message);
    return;
  }

  if (data.user) {
    // Insert into users table
    const { error: insertError } = await supabaseClient
      .from("users")
      .insert([{
        id: data.user.id,
        email: email,
        role: role,
        phone: phone,
        "Full name": fullName
      }]);

    if (insertError) {
      console.log("User table insert error:", insertError);
    }
  }

  alert("Signup successful! Please check your email to confirm.");
  window.location.href = "login.html";
});