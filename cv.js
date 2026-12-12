
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("cv-form");
  const previewSection = document.getElementById("cv-preview-section");
  const preview = document.getElementById("cv-preview");

  if (!form || !preview || !previewSection) return;

  const escapeHTML = (value) =>
    String(value || "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);

  const getValue = (data, key) =>
    escapeHTML(String(data.get(key) || "").trim());

  const section = (heading, value) => {
    if (!value) return "";
    return `
      <section class="cv-section">
        <h3>${heading}</h3>
        <div class="cv-section-content">${value.replace(/\n/g, "<br>")}</div>
      </section>
    `;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);

    const name = getValue(data, "name");
    const job = getValue(data, "job");
    const email = getValue(data, "email");
    const phone = getValue(data, "phone");
    const city = getValue(data, "city");
    const profile = getValue(data, "profile");
    const experience = getValue(data, "experience");
    const education = getValue(data, "education");
    const skills = getValue(data, "skills");
    const languages = getValue(data, "languages");
    const template = data.get("template") === "classic"
      ? "classic"
      : "modern";

    const skillList = skills
      ? skills.split(",").map(skill =>
          `<li>${skill.trim()}</li>`
        ).join("")
      : "";

    preview.innerHTML = `
      <style>
        #cv-preview .premium-cv {
          display: grid;
          grid-template-columns: 32% 68%;
          max-width: 850px;
          min-height: 900px;
          margin: 24px auto;
          background: #fff;
          color: #253347;
          font-family: Arial, sans-serif;
          box-shadow: 0 8px 35px rgba(20,40,60,.15);
          overflow: hidden;
          border-radius: 5px;
          text-align: left;
        }

        #cv-preview .cv-sidebar {
          background: #15354b;
          color: #fff;
          padding: 38px 25px;
          overflow-wrap: anywhere;
        }

        #cv-preview .cv-main {
          padding: 45px 38px;
          overflow-wrap: anywhere;
        }

        #cv-preview .cv-name {
          font-size: 30px;
          line-height: 1.15;
          font-weight: 800;
          margin: 0 0 12px;
          color: #15354b;
          overflow-wrap: anywhere;
        }

        #cv-preview .cv-job {
          color: #138b91;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 30px;
        }

        #cv-preview .cv-sidebar h3 {
          color: #66d2ce;
          font-size: 13px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin: 28px 0 14px;
          padding-bottom: 8px;
          border-bottom: 1px solid rgba(255,255,255,.25);
        }

        #cv-preview .cv-main h3 {
          color: #138b91;
          font-size: 15px;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          margin: 28px 0 12px;
          padding-bottom: 8px;
          border-bottom: 2px solid #d9eeee;
        }

        #cv-preview .cv-sidebar p,
        #cv-preview .cv-sidebar li {
          font-size: 13px;
          line-height: 1.8;
          color: #e5eef3;
          overflow-wrap: anywhere;
        }

        #cv-preview .cv-sidebar ul {
          padding-left: 18px;
        }

        #cv-preview .cv-main .cv-section-content {
          font-size: 14px;
          line-height: 1.85;
          color: #46566a;
        }

        #cv-preview .cv-contact {
          font-size: 13px;
          line-height: 1.9;
          overflow-wrap: anywhere;
        }

        #cv-preview .cv-contact p {
          margin: 10px 0;
        }

        #cv-preview .cv-initial {
          width: 66px;
          height: 66px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #138b91;
          color: white;
          font-size: 25px;
          font-weight: bold;
          margin-bottom: 30px;
        }

        #cv-preview .classic .cv-sidebar {
          background: #f0f2f5;
          color: #253347;
          border-right: 3px solid #15354b;
        }

        #cv-preview .classic .cv-sidebar h3 {
          color: #15354b;
          border-color: #cbd3dc;
        }

        #cv-preview .classic .cv-sidebar p,
        #cv-preview .classic .cv-sidebar li {
          color: #46566a;
        }

        #cv-preview .classic .cv-initial {
          background: #15354b;
        }

        #cv-preview .classic .cv-job {
          color: #15354b;
        }

        @media(max-width:600px) {
          #cv-preview .premium-cv {
            grid-template-columns: 1fr;
            min-height: auto;
          }
          #cv-preview .cv-sidebar,
          #cv-preview .cv-main {
            padding: 25px;
          }
          #cv-preview .cv-name {
            font-size: 25px;
          }
        }

        @media print {
          #cv-preview .premium-cv {
            box-shadow: none;
            margin: 0;
            border-radius: 0;
          }
        }
      </style>

      <article class="premium-cv ${template}">
        <aside class="cv-sidebar">
          <div class="cv-initial">${name.charAt(0).toUpperCase()}</div>

          <h3>Coordonnées</h3>
          <div class="cv-contact">
            ${email ? `<p>✉ ${email}</p>` : ""}
            ${phone ? `<p>☎ ${phone}</p>` : ""}
            ${city ? `<p>⌖ ${city}</p>` : ""}
          </div>

          ${skillList ? `
            <h3>Compétences</h3>
            <ul>${skillList}</ul>
          ` : ""}

          ${languages ? `
            <h3>Langues</h3>
            <p>${languages.replace(/\n/g, "<br>")}</p>
          ` : ""}
        </aside>

        <div class="cv-main">
          <h1 class="cv-name">${name}</h1>
          <div class="cv-job">${job}</div>

          ${section("Profil professionnel", profile)}
          ${section("Expérience professionnelle", experience)}
          ${section("Formation", education)}
        </div>
      </article>
    `;

    previewSection.hidden = false;
    previewSection.scrollIntoView({ behavior: "smooth" });
  });
});
