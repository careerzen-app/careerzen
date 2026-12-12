
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("cv-form");
  const previewSection = document.getElementById("cv-preview-section");
  const preview = document.getElementById("cv-preview");

  if (!form || !preview || !previewSection) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const data = new FormData(form);

    const fields = [
      ["name", "Nom complet"],
      ["email", "E-mail"],
      ["phone", "Téléphone"],
      ["city", "Ville et pays"],
      ["job", "Poste recherché"],
      ["profile", "Profil professionnel"],
      ["experience", "Expérience professionnelle"],
      ["education", "Formation"],
      ["skills", "Compétences"],
      ["languages", "Langues"]
    ];

    const escapeHTML = (value) =>
      String(value || "").replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      })[character]);

    const content = fields.map(([key, label]) => {
      const value = escapeHTML(data.get(key));
      if (!value) return "";
      return `
        <section style="margin:20px 0;">
          <h3 style="color:#087f8c;border-bottom:1px solid #ddd;padding-bottom:6px;">
            ${label}
          </h3>
          <p style="white-space:pre-line;line-height:1.6;">${value}</p>
        </section>
      `;
    }).join("");

    preview.innerHTML = `
      <article style="
        background:white;
        color:#263445;
        padding:30px;
        max-width:750px;
        margin:20px auto;
        border:1px solid #ddd;
        border-radius:8px;
        font-family:Arial,sans-serif;
      ">
        <h2 style="font-size:28px;color:#123047;margin-bottom:5px;">
          ${escapeHTML(data.get("name"))}
        </h2>
        <h3 style="color:#087f8c;margin-top:5px;">
          ${escapeHTML(data.get("job"))}
        </h3>
        <p>${escapeHTML(data.get("email"))} ·
          ${escapeHTML(data.get("phone"))} ·
          ${escapeHTML(data.get("city"))}
        </p>
        ${content}
      </article>
    `;

    previewSection.hidden = false;
    previewSection.scrollIntoView({ behavior: "smooth" });
  });
});
