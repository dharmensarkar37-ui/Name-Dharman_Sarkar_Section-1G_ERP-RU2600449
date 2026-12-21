document.getElementById("footer-year").textContent = new Date().getFullYear();

async function loadPortfolioData() {
  try {
    const response = await fetch("./data/student.json");
    if (!response.ok) return;

    const data = await response.json();

    document.getElementById("nav-name").textContent = data.name;
    document.getElementById("hero-name").textContent = data.name;
    document.getElementById("hero-initials").textContent = data.initials;
    document.getElementById("hero-tagline").textContent = data.tagline;
    document.getElementById("about-text").textContent = data.about;
    document.getElementById("footer-name").textContent = data.name;

    // Populate Education cards
    const eduContainer = document.getElementById("education-list");
    eduContainer.replaceChildren();
    data.education.forEach(function (item) {
      const card = document.createElement("article");
      card.className = "card";

      const title = document.createElement("h3");
      title.textContent = item.degree;

      const meta = document.createElement("p");
      meta.className = "meta";
      meta.textContent = `${item.institution} | ${item.year}`;

      const details = document.createElement("p");
      details.textContent = item.details;

      card.append(title, meta, details);
      eduContainer.appendChild(card);
    });

    // Populate Skills list
    const skillsContainer = document.getElementById("skills-list");
    skillsContainer.replaceChildren();
    data.skills.forEach(function (skill) {
      const li = document.createElement("li");
      li.className = "skill-tag";
      li.textContent = skill;
      skillsContainer.appendChild(li);
    });

    // Populate Contact details
    const emailEl = document.getElementById("contact-email");
    emailEl.textContent = data.contact.email;
    emailEl.href = `mailto:${data.contact.email}`;

    document.getElementById("contact-phone").textContent = data.contact.phone;
    document.getElementById("contact-location").textContent = data.contact.location;

    const githubEl = document.getElementById("contact-github");
    githubEl.href = data.contact.github;
    githubEl.textContent = data.contact.github.replace("https://", "");

    const linkedinEl = document.getElementById("contact-linkedin");
    linkedinEl.href = data.contact.linkedin;
    linkedinEl.textContent = data.contact.linkedin.replace("https://", "");
  } catch (err) {
    // Keeps static HTML fallback intact when opened via file:// without a local server
    console.info("Using static HTML fallback content.");
  }
}

loadPortfolioData();