
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("cv-form");
  const previewSection = document.getElementById("cv-preview-section");
  const preview = document.getElementById("cv-preview");
  const downloadButton = document.getElementById("download-cv");
  const message = document.getElementById("download-message");

  if (!form || !preview || !downloadButton) return;

  let photoDataUrl = "";

  function value(name) {
    const field = form.elements.namedItem(name);
    return field ? String(field.value || "").trim() : "";
  }

  function safe(text) {
    return String(text).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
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

  // Ajout automatique du champ photo facultatif
  if (!form.elements.namedItem("photo")) {
    const photoWrap = document.createElement("div");

    photoWrap.style.cssText =
      "margin:22px 0;padding:16px;border:1px solid #dce3e9;border-radius:10px;background:#f7f9fb;";

    photoWrap.innerHTML = `
      <label for="cv-photo" style="display:block;font-weight:600;margin-bottom:8px;">
        Photo professionnelle (facultative)
      </label>

      <input
        id="cv-photo"
        name="photo"
        type="file"
        accept="image/png,image/jpeg,image/webp"
      >

      <small style="display:block;margin-top:7px;color:#667085;">
        Choisissez une photo JPG, PNG ou WEBP. Vous pouvez aussi laisser ce champ vide.
      </small>

      <button
        type="button"
        id="remove-cv-photo"
        style="display:none;margin-top:9px;padding:7px 12px;border:1px solid #cbd5df;border-radius:6px;background:white;cursor:pointer;"
      >
        Retirer la photo
      </button>
    `;

    const submitButton = form.querySelector(
      'button[type="submit"], input[type="submit"]'
    );

    if (submitButton) {
      form.insertBefore(photoWrap, submitButton);
    } else {
      form.appendChild(photoWrap);
    }
  }

  const photoInput = form.elements.namedItem("photo");
  const removePhotoButton = document.getElementById("remove-cv-photo");

  if (photoInput) {
    photoInput.addEventListener("change", function () {
      const file = photoInput.files && photoInput.files[0];

      if (!file) {
        photoDataUrl = "";
        if (removePhotoButton) {
          removePhotoButton.style.display = "none";
        }
        return;
      }

      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        alert("Veuillez choisir une image JPG, PNG ou WEBP.");
        photoInput.value = "";
        photoDataUrl = "";
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert("La photo doit peser moins de 5 Mo.");
        photoInput.value = "";
        photoDataUrl = "";
        return;
      }

      const reader = new FileReader();

      reader.onload = function () {
        photoDataUrl = String(reader.result || "");

        if (removePhotoButton) {
          removePhotoButton.style.display = "inline-block";
        }
      };

      reader.onerror = function () {
        alert("Impossible de lire cette photo. Essayez une autre image.");
        photoInput.value = "";
        photoDataUrl = "";
      };

      reader.readAsDataURL(file);
    });
  }

  if (removePhotoButton) {
    removePhotoButton.addEventListener("click", function () {
      photoDataUrl = "";

      if (photoInput) {
        photoInput.value = "";
      }

      removePhotoButton.style.display = "none";
    });
  }

  // Création de l'aperçu du CV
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
      : "#159b9b";

    const navy = "#172b43";

    preview.innerHTML = `
      <style>
        #cv-preview {
          width: 100%;
          overflow-x: auto;
          padding: 25px 0;
          background: #edf1f5;
        }

        .premium-cv {
          width: 794px !important;
          min-height: 1123px;
          margin: 0 auto;
          border-collapse: collapse;
          border-spacing: 0;
          table-layout: fixed;
          background: #ffffff;
          color: #26364a;
          font-family: Arial, Helvetica, sans-serif;
          box-shadow: 0 8px 30px rgba(20,40,60,0.16);
        }

        .premium-cv,
        .premium-cv * {
          box-sizing: border-box;
        }

        .premium-cv col.sidebar-column {
          width: 270px;
        }

        .premium-cv col.main-column {
          width: 524px;
        }

        .premium-cv td.cv-sidebar {
          width: 270px;
          padding: 42px 27px 38px;
          vertical-align: top;
          background: ${navy} !important;
          color: #ffffff !important;
          overflow-wrap: anywhere;
        }

        .premium-cv td.cv-main {
          width: 524px;
          padding: 52px 38px 38px;
          vertical-align: top;
          background: #ffffff !important;
          color: #26364a;
          overflow-wrap: anywhere;
        }

        .cv-photo {
          width: 132px;
          height: 132px;
          display: block;
          margin: 0 auto 25px;
          border-radius: 50%;
          object-fit: cover;
          border: 5px solid rgba(255,255,255,0.22);
          background: #e7edf2;
        }

        .cv-photo-placeholder {
          width: 132px;
          height: 132px;
          margin: 0 auto 25px;
          border-radius: 50%;
          border: 2px dashed rgba(255,255,255,0.38);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #c8d8e2;
          font-size: 10px;
          letter-spacing: 1px;
          text-align: center;
        }

        .cv-kicker {
          font-size: 10px;
          font-weight: bold;
          letter-spacing: 2px;
          color: #8fd7d5;
          margin: 0 0 14px;
          text-transform: uppercase;
        }

        .cv-name {
          font-size: 25px;
          line-height: 1.2;
          font-weight: 700;
          margin: 0 0 12px;
          text-transform: uppercase;
          color: #ffffff;
          overflow-wrap: anywhere;
        }

        .cv-job {
          font-size: 13px;
          line-height: 1.5;
          margin: 0 0 27px;
          color: #c6dce5 !important;
        }

        .cv-sidebar h3 {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: #8fd7d5;
          border-bottom: 1px solid rgba(255,255,255,0.24);
          padding-bottom: 9px;
          margin: 25px 0 12px;
        }

        .cv-sidebar p,
        .cv-sidebar li {
          font-size: 10.5px;
          line-height: 1.75;
          margin: 0 0 7px;
          color: #f0f5f8 !important;
          overflow-wrap: anywhere;
        }

        .cv-sidebar ul {
          padding-left: 16px;
          margin: 0;
        }

        .cv-main-top {
          border-bottom: 3px solid ${accent};
          padding-bottom: 18px;
          margin-bottom: 28px;
        }

        .cv-main-label {
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #8493a2;
          margin: 0 0 8px;
        }

        .cv-main-heading {
          font-size: 22px;
          font-weight: bold;
          line-height: 1.3;
          color: ${navy};
          margin: 0;
        }

        .cv-section {
          margin-bottom: 27px;
        }

        .cv-main h2 {
          font-size: 12px;
          color: ${navy};
          text-transform: uppercase;
          letter-spacing: 1.3px;
          margin: 0 0 13px;
          padding-left: 11px;
          border-left: 4px solid ${accent};
        }

        .cv-main p {
          font-size: 11.5px;
          line-height: 1.75;
          margin: 0 0 10px;
          color: #4b5968;
          overflow-wrap: anywhere;
        }

        .cv-empty {
          color: #9aa4ae !important;
          font-style: italic;
        }

        .cv-footer {
          margin-top: 35px;
          padding-top: 11px;
          border-top: 1px solid #e5e9ed;
          font-size: 8px;
          color: #9aa4ae;
          letter-spacing: 1px;
        }

        @media (max-width: 820px) {
          .premium-cv {
            margin-left: 0;
          }
        }
      </style>

      <table class="premium-cv">
        <colgroup>
          <col class="sidebar-column">
          <col class="main-column">
        </colgroup>

        <tbody>
          <tr>
            <td class="cv-sidebar">

              ${photoDataUrl
                ? `<img class="cv-photo" src="${photoDataUrl}" alt="Photo professionnelle">`
                : `<div class="cv-photo-placeholder">PHOTO<br>FACULTATIVE</div>`}

              <p class="cv-kicker">Curriculum Vitae</p>

              <h1 class="cv-name">
                ${safe(name || "Votre nom")}
              </h1>

              <p class="cv-job">
                ${safe(job || "Poste recherché")}
              </p>

              <h3>Coordonnées</h3>

              ${email ? `<p>${safe(email)}</p>` : ""}
              ${phone ? `<p>${safe(phone)}</p>` : ""}
              ${city ? `<p>${safe(city)}</p>` : ""}

              <h3>Compétences</h3>

              ${skills
                ? `<ul>${skillList(skills)}</ul>`
                : `<p class="cv-empty">À compléter</p>`}

              <h3>Langues</h3>

              <p>
                ${languages ? formatted(languages) : "À compléter"}
              </p>

            </td>

            <td class="cv-main">

              <div class="cv-main-top">
                <p class="cv-main-label">Profil professionnel</p>
                <p class="cv-main-heading">
                  ${safe(job || "Parcours professionnel")}
                </p>
              </div>

              <section class="cv-section">
                <h2>À propos</h2>
                <p class="${profile ? "" : "cv-empty"}">
                  ${profile
                    ? formatted(profile)
                    : "Présentez votre profil professionnel ici."}
                </p>
              </section>

              <section class="cv-section">
                <h2>Expérience professionnelle</h2>
                <p class="${experience ? "" : "cv-empty"}">
                  ${experience
                    ? formatted(experience)
                    : "Ajoutez vos expériences professionnelles ici."}
                </p>
              </section>

              <section class="cv-section">
                <h2>Formation</h2>
                <p class="${education ? "" : "cv-empty"}">
                  ${education
                    ? formatted(education)
                    : "Ajoutez vos diplômes et formations ici."}
                </p>
              </section>

              <div class="cv-footer">
                CAREERZEN · CV PROFESSIONNEL
              </div>

            </td>
          </tr>
        </tbody>
      </table>
    `;

    previewSection.hidden = false;
    previewSection.scrollIntoView({ behavior: "smooth" });
  });

  // Téléchargement du PDF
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
          image: {
            type: "jpeg",
            quality: 0.98
          },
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
          pagebreak: {
            mode: ["avoid-all"]
          }
        })
        .from(cv)
        .toCanvas();

      const canvas = await worker.get("canvas");

      if (!canvas || !canvas.width || !canvas.height) {
        throw new Error("Capture du CV impossible.");
      }

      const pdf = await worker.toPdf().get("pdf");

      // Conservation de la méthode d'export PDF déjà utilisée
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
