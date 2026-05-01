console.log("hire-worker.js loaded");

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("jobForm");
  if (!form) return;

  const button = form.querySelector("button");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Disable button + show loading
    button.disabled = true;
    button.innerHTML = `<span class="spinner"></span> Posting...`;

    try {

      const { data: { user }, error: userError } =
        await supabaseClient.auth.getUser();

      if (userError || !user) {
        showError("Please login first.");
        resetButton();
        return;
      }

      const jobData = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        job_type: document.getElementById("job_type").value,
        location: document.getElementById("location").value,
        employer_id: user.id,
        weekly_hours: document.getElementById("weekly_hours").value,
        weekly_holiday: document.getElementById("weekly_holiday").value,
        salary: document.getElementById("salary").value,
        contact_number: document.getElementById("contact_number").value,
        payment_type: document.getElementById("payment_type").value
      };

      const { error } = await supabaseClient
        .from("job")
        .insert([jobData]);

      if (error) {
        showError("Failed to post job. Try again.");
        resetButton();
        return;
      }

      form.reset();
      showSuccess("Job posted successfully!");

    } catch (err) {
      showError("Something went wrong.");
    }

    resetButton();
  });

});


/* ---------- UI FUNCTIONS ---------- */

function showSuccess(message) {
  const modal = document.getElementById("successModal");
  modal.querySelector("p").innerText = message;
  modal.classList.add("active");
}

function showError(message) {
  const modal = document.getElementById("errorModal");
  modal.querySelector("p").innerText = message;
  modal.classList.add("active");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
}

function resetButton() {
  const button = document.querySelector("#jobForm button");
  button.disabled = false;
  button.innerHTML = "Post Job";
}