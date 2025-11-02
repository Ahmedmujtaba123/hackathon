// Smooth scroll button
document.getElementById("scrollBtn").addEventListener("click", () => {
  document.getElementById("generate").scrollIntoView({ behavior: "smooth" });
});

// Dummy pitch generation animation
const generateBtn = document.getElementById("generateBtn");
const ideaInput = document.getElementById("ideaInput");
const outputBox = document.getElementById("outputBox");
const startupName = document.getElementById("startupName");
const startupTagline = document.getElementById("startupTagline");
const startupPitch = document.getElementById("startupPitch");

generateBtn.addEventListener("click", () => {
  const idea = ideaInput.value.trim();
  if (!idea) return alert("Please enter your idea first!");

  outputBox.classList.remove("hidden");
  startupName.textContent = "⚙️ Generating...";
  startupTagline.textContent = "";
  startupPitch.textContent = "";

  setTimeout(() => {
    startupName.textContent = "NeonNova";
    startupTagline.textContent = "Ignite Ideas, Light the Future.";
    startupPitch.textContent = `An AI-driven platform that helps entrepreneurs craft stunning startup pitches instantly.`;
  }, 1200);
});

// Set year in footer
document.getElementById("year").textContent = new Date().getFullYear();
