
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
    return String(text).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#039;"
    })[char]);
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
      ? "#26364a" : "#087e83";

    preview.innerHTML = `
      <style>
        #cv-preview {
          width: 100%;
          overflow-x: auto;
          padding: 20px 0;
          background: #f0f2f5;
        }

        .premium-cv {
          width: 794px !important;
          min-height: 1123px;
          margin: 0 auto;
          border-collapse: collapse;
          border-spacing: 0;
          table-layout: fixed;
          background: #ffffff;
          color: #263238;
          font-family: Arial, Helvetica, sans-serif;
          box-shadow: 0 4px 20px rgba(0,0,0,0.12);
        }

        .premium-cv,
        .premium-cv * {
          box-sizing: border-box;
        }

        .premium-cv col.sidebar-column {
          width: 255px;
        }

        .premium-cv col.main-column {
          width: 539px;
        }

        .premium-cv td.cv-sidebar {
          width: 255px;
          min-width: 255px;
          padding: 45px 25px;
          vertical-align: top;
          background-color: ${accent} !important;
          color: #ffffff !important;
          overflow-wrap: anywhere;
        }

        .premium-cv td.cv-main {
          width: 539px;
          padding: 52px 38px;
          vertical-align: top;
          background-color: #ffffff !important;
          color: #263238;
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
          color: #e6ffff !important;
        }

        .cv-sidebar h3 {
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 1px;
          border-bottom: 1px solid rgba(255,255,255,0.5);
          padding-bottom: 9px;
          margin: 28px 0 13px;
          color: #ffffff;
        }

        .cv-sidebar p,
        .cv-sidebar li {
          font-size: 12px;
          line-height: 1.8;
          margin: 0 0 7px;
          color: #ffffff !important;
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
        <colgroup>
          <col class="sidebar-column">
          <col class="main-column">
        </colgroup>
        <tbody>
          <tr>
            <td class="cv-sidebar" style="background-color:${accent};">
              <h1 class="cv-name">${safe(name || "Votre nom")}</h1>
              <p class="cv-job">${safe(job || "Poste recherché")}</p>

              <h3>Contact</h3>
              <p>${safe(email)}</p>
              ${phone ? `<p>${safe(phone)}</p>` : ""}
              ${city ? `<p>${safe(city)}</p>` : ""}

              <h3>Compétences</h3>
              ${skills ? `<ul>${skillList(skills)}</ul>` :
                `<p class="cv-empty">À compléter</p>`}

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
        </tbody>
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
      alert("Le service PDF n'est pas chargé. Rechargez la page.");
      return;
    }

    downloadButton.disabled = true;
    downloadButton.textContent = "Création du PDF...";

    try {
      await document.fonts.ready;

      const worker = window.html2pdf()
        .set({
          margin: 0,
          filename: "CV_CareerZen.pdf",
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: {
            scale: 2,
            useCORS: true,
            backgroundColor: "#ffffff",
            logging: false,
            scrollX: 0,
            scrollY: 0
          },
          jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait"
          },
          pagebreak: { mode: ["avoid-all"] }
        })
        .from(cv)
        .toCanvas();

      const canvas = await worker.get("canvas");

      if (!canvas || !canvas.width || !canvas.height) {
        throw new Error("Capture du CV impossible.");
      }

      const pdf = await worker.toPdf().get("pdf");

      // Remplacer les pages automatiques par une page A4 unique.
      while (pdf.internal.getNumberOfPages() > 0) {
        pdf.deletePage(1);
      }

      pdf.addPage("a4", "portrait");

      const pageWidth = 210;
      const pageHeight = 297;
      const ratio = Math.min(
        pageWidth / canvas.width,
        pageHeight / canvas.height
      );

      const imageWidth = canvas.width * ratio;
      const imageHeight = canvas.height * ratio;

      const x = (pageWidth - imageWidth) / 2;
      const y = (pageHeight - imageHeight) / 2;

      pdf.addImage(
        canvas.toDataURL("image/jpeg", 0.98),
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
      console.error(error);
      alert("Une erreur est survenue pendant la création du PDF.");
    } finally {
      downloadButton.disabled = false;
      downloadButton.textContent = "Télécharger mon CV en PDF";
    }
  });
});
