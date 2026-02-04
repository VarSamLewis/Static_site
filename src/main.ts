interface Lead {
  name: string;
  phone: string;
  details: string;
  honey: string;
}

const SCRIPT_URL = "YOUR_GOOGLE_APPS_SCRIPT_URL";

const form = document.querySelector("#leadForm") as HTMLFormElement;
const statusDiv = document.querySelector("#status") as HTMLElement;

form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const data: Lead = {
    name: fd.get("userName") as string,
    phone: fd.get("userPhone") as string,
    details: fd.get("details") as string,
    honey: fd.get("honey") as string,
  };

  if (data.honey) return; // Stop bots

  statusDiv.innerHTML = "<p>Sending...</p>";

  await fetch(SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    body: JSON.stringify(data),
  });

  form.style.display = "none";
  statusDiv.innerHTML = "<h3>Thanks!</h3><p>We'll call you back shortly.</p>";
});

// Lazy-load images from an array
const projectImages = ["work1.webp", "work2.webp", "work3.webp"];
const gallery = document.querySelector("#gallery");

projectImages.forEach((file) => {
  const img = document.createElement("img");
  img.src = `/images/${file}`;
  img.loading = "lazy"; // Browser magic for speed
  gallery?.appendChild(img);
});
