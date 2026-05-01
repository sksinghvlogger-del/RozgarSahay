document.addEventListener("DOMContentLoaded", () => {
  loadJobs();
});

async function loadJobs() {
  const container = document.getElementById("jobsContainer");
  if (!container) return;

  container.innerHTML = "Loading jobs...";

  const { data, error } = await supabaseClient
    .from("job")           // Table name must match exactly
    .select("*")
   

  if (error) {
    container.innerHTML = "Error loading jobs";
    console.error(error);
    return;
  }

  if (!data || data.length === 0) {
    container.innerHTML = "No jobs available.";
    return;
  }

  container.innerHTML = ""; // Clear loader

  data.forEach(job => {
    container.innerHTML += `
      <div class="job">
        <h3>${job.title}</h3>
        <p><strong>Description:</strong> ${job.description}</p>
        <p><strong>Location:</strong> ${job.location}</p>
        <p><strong>Salary:</strong> ${job.salary}</p>

        <div id="contact-${job.id}" style="display:none;">
          <p><strong>Contact:</strong> ${job.contact_number}</p>
        </div>

        <button onclick="applyJob('${job.id}')">Apply</button>
      </div>
    `;
  });
}

async function applyJob(jobId) {
  const { data: { user } } = await supabaseClient.auth.getUser();

  if (!user) {
    alert("Please log in to apply!");
    window.location.href = "login.html";
    return;
  }

  const { error } = await supabaseClient
    .from("job_application")
    .insert([{ job_id: jobId, worker_id: user.id }]);

  if (error) {
    alert("You already applied or something went wrong");
    console.error(error);
  } else {
    alert("Application submitted successfully!");
    const contactDiv = document.getElementById(`contact-${jobId}`);
    if (contactDiv) contactDiv.style.display = "block";
  }
}