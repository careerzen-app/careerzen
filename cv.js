
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("cv-form");
  const previewSection = document.getElementById("cv-preview-section");
  const preview = document.getElementById("cv-preview");
  const downloadButton = document.getElementById("download-cv");
  const message = document.getElementById("download-message");

  if (!form || !preview || !downloadButton) return;

  function value(name) {
    const field = form.elements.namedItem(name);
    return field ? field.value.trim() : "";
  }

  function safe(text) {
    return String(text).replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      }[char];
    });
  }

  function formatted(text) {
    return safe(text).replace(/\n/g, "<br>");
  }

  function skillList(text) {
    return text.split(",")
      .map(item => item.trim())
      .filter(Boolean)
      .map(item => `<li>${safe(item)}</li>`)
      .join("");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = value("name");
    const email = value("email");
    const phone = value("phone");
    const city = value("city");
    const job = value("job");
    const profile = value("profile");
    const experience = value("experience");
    const education = value("education");
    const skills = value("skills");
    const languages = value("languages");

    const accent = value("template") === "classic"
      ? "#26364a"
      : "#087e83";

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
          display: table;
          table-layout: fixed;
          border-collapse: collapse;
          background: white;
          color: #263238;
          font-family: Arial, Helvetica, sans-serif;
          box-shadow: 0 4px 20px rgba(0,0,0,0.12);
        }

        .cv-sidebar {
          display: table-cell;
          vertical-align: top;
          width: 255px;
          padding: 45px 25px;
          background: ${accent};
          color: white;
          overflow-wrap: anywhere;
        }

        .cv-main {
          display: table-cell;
          vertical-align: top;
          width: 539px;
          padding: 52px 38px;
          background: white;
          overflow-wrap: anywhere;
        }

        .cv-name {
          font-size: 27px;
          line-height: 1.25;
          font-weight: bold;
          margin: 0 0 12px;
          text-transform: uppercase;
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
          letter-spacing: 1px;
          border-bottom: 1px solid rgba(255,255,255,0.5);
          padding-bottom: 9px;
          margin: 28px 0 13px;
        }

        .cv-sidebar p,
        .cv-sidebar li {
          font-size: 12px;
          line-height: 1.8;
          margin: 0 0 7px;
          color: white;
        }

        .cv-sidebar ul {
          padding-left: 18px;
          margin: 0;
        }

        .cv-main h2 {
          font-size: 15px;
          color: ${accent};
          text-transform: uppercase;
          letter-spacing: 1px;
          border-bottom: 2px solid ${accent};
          padding-bottom: 9px;
          margin: 0 0 15px;
        }

        .cv-main p {
          font-size: 12px;
          line-height: 1.8;
          margin: 0 0 24px;
          color: #424b55;
        }

        .cv-section {
          margin-bottom: 30px;
        }

        .cv-empty {
          color: #8b929a !important;
          font-style: italic;
        }
      </style>

      <table class="premium-cv">
        <tr>
          <td class="cv-sidebar">
            <h1 class="cv-name">${safe(name || "Votre nom")}</h1>
            <p class="cv-job">${safe(job || "Poste recherché")}</p>

            <h3>Contact</h3>
            <p>${safe(email)}</p>
            ${phone ? `<p>${safe(phone)}</p>` : ""}
            ${city ? `<p>${safe(city)}</p>` : ""}

            <h3>Compétences</h3>
            ${skills
              ? `<ul>${skillList(skills)}</ul>`
              : `<p class="cv-empty">À compléter</p>`}

            <h3>Langues</h3>
            <p>${languages ? formatted(languages) : "À compléter"}</p>
          </td>

          <td class="cv-main">
            <section class="cv-section">
              <h2>Profil professionnel</h2>
              <p class="${profile ? "" : "cv-empty"}">
                ${profile ? formatted(profile) : "Présentez votre profil professionnel ici."}
              </p>
            </section>

            <section class="cv-section">
              <h2>Expérience professionnelle</h2>
              <p class="${experience ? "" : "cv-empty"}">
                ${experience ? formatted(experience) : "Ajoutez vos expériences professionnelles ici."}
              </p>
            </section>

            <section class="cv-section">
              <h2>Formation</h2>
              <p class="${education ? "" : "cv-empty"}">
                ${education ? formatted(education) : "Ajoutez vos diplômes et formations ici."}
              </p>
            </section>
          </td>
        </tr>
      </table>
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
      alert("Le service PDF n'est pas chargé. Rechargez la page et réessayez.");
      return;
    }

    downloadButton.disabled = true;
    downloadButton.textContent = "Création du PDF...";

    if (message) {
      message.textContent = "Préparation de votre document...";
    }

    try {
      await document.fonts.ready;

      const worker = window.html2pdf()
        .set({
          margin: 0,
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
          }
        })
        .from(cv)
        .toCanvas();

      const canvas = await worker.get("canvas");

      if (!canvas || !canvas.width || !canvas.height) {
        throw new Error("Capture du CV impossible.");
      }

      const pdf = await worker.toPdf().get("pdf");

      // Garder une seule page et y placer le CV entier.
      while (pdf.internal.getNumberOfPages() > 1) {
        pdf.deletePage(pdf.internal.getNumberOfPages());
      }

      pdf.setPage(1);

      const pageWidth = 210;
      const pageHeight = 297;

      const scale = Math.min(
        pageWidth / canvas.width,
        pageHeight / canvas.height
      );

      const imageWidth = canvas.width * scale;
      const imageHeight = canvas.height * scale;

      const x = (pageWidth - imageWidth) / 2;
      const y = (pageHeight - imageHeight) / 2;

      const image = canvas.toDataURL("image/jpeg", 0.98);

      pdf.addImage(
        image,
        "JPEG",
        x,
        y,
        imageWidth,
        imageHeight
      );

      pdf.save("CV_CareerZen.pdf");

      if (message) {
        message.textContent = "Votre CV PDF a été créé.";
      }

    } catch (error) {
      console.error("Erreur PDF :", error);
      alert("La création du PDF a échoué. Réessayez.");
      if (message) {
        message.textContent = "Une erreur est survenue.";
      }
    } finally {
      downloadButton.disabled = false;
      downloadButton.textContent = "Télécharger mon CV en PDF";
    }
  });
});
