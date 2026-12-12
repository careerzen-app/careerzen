
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("cv-form");
  const previewSection = document.getElementById("cv-preview-section");
  const preview = document.getElementById("cv-preview");
  const downloadButton = document.getElementById("download-cv");
  const message = document.getElementById("download-message");

  if (!form || !preview || !downloadButton) return;

  function getValue(name) {
    const field = form.elements.namedItem(name);
    return field ? field.value.trim() : "";
  }

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      }[char];
    });
  }

  function formatText(value) {
    return escapeHTML(value).replace(/\n/g, "<br>");
  }

  function makeList(value) {
    return value
      .split(",")
      .map(item => item.trim())
      .filter(Boolean)
      .map(item => `<li>${escapeHTML(item)}</li>`)
      .join("");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = getValue("name");
    const email = getValue("email");
    const phone = getValue("phone");
    const city = getValue("city");
    const job = getValue("job");
    const profile = getValue("profile");
    const experience = getValue("experience");
    const education = getValue("education");
    const skills = getValue("skills");
    const languages = getValue("languages");
    const template = getValue("template");

    const accent = template === "classic" ? "#26364a" : "#087e83";

    preview.innerHTML = `
      <style>
        #cv-preview {
          width: 100%;
          overflow-x: auto;
          padding: 20px 0;
          background: #f0f2f5;
        }

        .premium-cv {
          width: 794px;
          min-height: 1123px;
          margin: 0 auto;
          display: flex;
          flex-direction: row;
          align-items: stretch;
          background: #ffffff;
          color: #263238;
          font-family: Arial, Helvetica, sans-serif;
          box-sizing: border-box;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0,0,0,0.12);
        }

        .premium-cv *,
        .premium-cv *::before,
        .premium-cv *::after {
          box-sizing: border-box;
        }

        .cv-sidebar {
          display: block;
          flex: 0 0 255px;
          width: 255px;
          min-width: 255px;
          padding: 45px 25px;
          background: ${accent};
          color: #ffffff;
          overflow-wrap: anywhere;
        }

        .cv-main {
          display: block;
          flex: 0 0 539px;
          width: 539px;
          min-width: 539px;
          padding: 52px 38px;
          background: #ffffff;
          overflow-wrap: anywhere;
        }

        .cv-name {
          font-size: 29px;
          line-height: 1.2;
          font-weight: 700;
          margin: 0 0 12px;
          text-transform: uppercase;
          overflow-wrap: anywhere;
        }

        .cv-job {
          font-size: 15px;
          line-height: 1.5;
          margin: 0 0 30px;
          color: #e6ffff;
        }

        .cv-sidebar h3 {
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 1.3px;
          border-bottom: 1px solid rgba(255,255,255,0.5);
          padding-bottom: 9px;
          margin: 28px 0 13px;
        }

        .cv-sidebar p,
        .cv-sidebar li {
          font-size: 12px;
          line-height: 1.8;
          margin: 0 0 7px;
          color: #ffffff;
        }

        .cv-sidebar ul {
          padding-left: 18px;
          margin: 0;
        }

        .cv-main h2 {
          font-size: 15px;
          color: ${accent};
          text-transform: uppercase;
          letter-spacing: 1.2px;
          border-bottom: 2px solid ${accent};
          padding-bottom: 9px;
          margin: 0 0 15px;
        }

        .cv-main p {
          font-size: 12px;
          line-height: 1.8;
          margin: 0 0 24px;
          color: #424b55;
          overflow-wrap: anywhere;
        }

        .cv-section {
          margin-bottom: 30px;
        }

        .cv-empty {
          color: #8b929a !important;
          font-style: italic;
        }

        @media print {
          .premium-cv {
            box-shadow: none;
            margin: 0;
          }
        }
      </style>

      <article class="premium-cv">
        <aside class="cv-sidebar">
          <h1 class="cv-name">${escapeHTML(name || "Votre nom")}</h1>
          <p class="cv-job">${escapeHTML(job || "Poste recherché")}</p>

          <h3>Contact</h3>
          <p>${escapeHTML(email)}</p>
          ${phone ? `<p>${escapeHTML(phone)}</p>` : ""}
          ${city ? `<p>${escapeHTML(city)}</p>` : ""}

          <h3>Compétences</h3>
          ${
            skills
              ? `<ul>${makeList(skills)}</ul>`
              : `<p class="cv-empty">À compléter</p>`
          }

          <h3>Langues</h3>
          <p>${languages ? formatText(languages) : "À compléter"}</p>
        </aside>

        <div class="cv-main">
          <section class="cv-section">
            <h2>Profil professionnel</h2>
            <p class="${profile ? "" : "cv-empty"}">
              ${profile ? formatText(profile) : "Présentez votre profil professionnel ici."}
            </p>
          </section>

          <section class="cv-section">
            <h2>Expérience professionnelle</h2>
            <p class="${experience ? "" : "cv-empty"}">
              ${experience ? formatText(experience) : "Ajoutez vos expériences professionnelles ici."}
            </p>
          </section>

          <section class="cv-section">
            <h2>Formation</h2>
            <p class="${education ? "" : "cv-empty"}">
              ${education ? formatText(education) : "Ajoutez vos diplômes et formations ici."}
            </p>
          </section>
        </div>
      </article>
    `;

    previewSection.hidden = false;
    previewSection.scrollIntoView({ behavior: "smooth" });
  });

  downloadButton.addEventListener("click", async function () {
    const cv = preview.querySelector(".premium-cv");

    if (!cv) {
      alert("Veuillez d'abord prévisualiser votre CV.");
      return;
    }

    if (typeof window.html2pdf !== "function") {
      alert("Le service PDF n'est pas chargé. Vérifiez votre connexion Internet et rechargez la page.");
      return;
    }

    downloadButton.disabled = true;
    downloadButton.textContent = "Création du PDF...";
    if (message) message.textContent = "Veuillez patienter pendant la création de votre CV.";

    try {
      await document.fonts.ready;
      await new Promise(resolve => setTimeout(resolve, 300));

      const options = {
        margin: 0,
        filename: "CV_CareerZen.pdf",
        image: {
          type: "jpeg",
          quality: 0.98
        },
        html2canvas: {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
          logging: false,
          width: 794,
          windowWidth: 794,
          scrollX: 0,
          scrollY: 0
        },
        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "portrait"
        },
        pagebreak: {
          mode: ["avoid-all"]
        }
      };

      await window.html2pdf()
        .set(options)
        .from(cv)
        .save();

      if (message) {
        message.textContent = "Votre PDF a été créé. Vérifiez que les deux colonnes apparaissent correctement.";
      }
    } catch (error) {
      console.error("Erreur PDF :", error);
      alert("Une erreur est survenue pendant la création du PDF. Réessayez.");
      if (message) message.textContent = "Le téléchargement a échoué. Veuillez réessayer.";
    } finally {
      downloadButton.disabled = false;
      downloadButton.textContent = "Télécharger mon CV en PDF";
    }
  });
});

