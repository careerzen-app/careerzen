
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("cv-form");
  const previewSection = document.getElementById("cv-preview-section");
  const preview = document.getElementById("cv-preview");
  const downloadButton = document.getElementById("download-cv");

  if (!form || !preview || !previewSection) return;

  const escapeHTML = value =>
    String(value || "").replace(/[&<>"']/g, character => ({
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

  form.addEventListener("submit", event => {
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
      ? "classic" : "modern";

    const skillList = skills
      ? skills.split(",").map(skill =>
          `<li>${skill.trim()}</li>`).join("")
      : "";

    preview.innerHTML = `
      <style>
        #cv-preview .premium-cv {
          display:grid;
          grid-template-columns:32% 68%;
          width:794px;
          min-height:1123px;
          margin:24px auto;
          background:#fff;
          color:#253347;
          font-family:Arial,sans-serif;
          overflow:hidden;
          text-align:left;
        }
        #cv-preview .cv-sidebar {
          background:#15354b;
          color:white;
          padding:38px 25px;
          overflow-wrap:anywhere;
        }
        #cv-preview .cv-main {
          padding:45px 38px;
          overflow-wrap:anywhere;
        }
        #cv-preview .cv-name {
          font-size:30px;
          color:#15354b;
          margin:0 0 12px;
          overflow-wrap:anywhere;
        }
        #cv-preview .cv-job {
          color:#138b91;
          font-size:15px;
          font-weight:bold;
          letter-spacing:1.5px;
          text-transform:uppercase;
          margin-bottom:30px;
        }
        #cv-preview .cv-sidebar h3 {
          color:#66d2ce;
          font-size:13px;
          letter-spacing:1.5px;
          text-transform:uppercase;
          margin:28px 0 14px;
          padding-bottom:8px;
          border-bottom:1px solid #ffffff55;
        }
        #cv-preview .cv-main h3 {
          color:#138b91;
          font-size:15px;
          letter-spacing:1.4px;
          text-transform:uppercase;
          margin:28px 0 12px;
          padding-bottom:8px;
          border-bottom:2px solid #d9eeee;
        }
        #cv-preview .cv-sidebar p,
        #cv-preview .cv-sidebar li {
          font-size:13px;
          line-height:1.8;
          color:#e5eef3;
          overflow-wrap:anywhere;
        }
        #cv-preview .cv-sidebar ul { padding-left:18px; }
        #cv-preview .cv-main .cv-section-content {
          font-size:14px;
          line-height:1.85;
          color:#46566a;
        }
        #cv-preview .cv-initial {
          width:66px;
          height:66px;
          border-radius:50%;
          display:flex;
          align-items:center;
          justify-content:center;
          background:#138b91;
          color:white;
          font-size:25px;
          font-weight:bold;
          margin-bottom:30px;
        }
        #cv-preview .cv-contact {
          font-size:13px;
          line-height:1.9;
          overflow-wrap:anywhere;
        }
        #cv-preview .classic .cv-sidebar {
          background:#f0f2f5;
          color:#253347;
          border-right:3px solid #15354b;
        }
        #cv-preview .classic .cv-sidebar h3 { color:#15354b; }
        #cv-preview .classic .cv-sidebar p,
        #cv-preview .classic .cv-sidebar li { color:#46566a; }
        #cv-preview .classic .cv-initial { background:#15354b; }
        #cv-preview .classic .cv-job { color:#15354b; }
        @media(max-width:600px) {
          #cv-preview .premium-cv {
            width:100%;
            grid-template-columns:1fr;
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
          ${skillList ? `<h3>Compétences</h3><ul>${skillList}</ul>` : ""}
          ${languages ? `<h3>Langues</h3><p>${languages.replace(/\n/g, "<br>")}</p>` : ""}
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
    previewSection.scrollIntoView({ behavior:"smooth" });
  });

  downloadButton?.addEventListener("click", async () => {
    const cv = preview.querySelector(".premium-cv");

    if (!cv) {
      alert("Veuillez d'abord prévisualiser votre CV.");
      return;
    }

    if (!window.html2pdf) {
      alert("Le service PDF n'est pas chargé. Rechargez la page.");
      return;
    }

    downloadButton.disabled = true;
    downloadButton.textContent = "Création du PDF...";

    try {
      await document.fonts.ready;
      await new Promise(resolve => setTimeout(resolve, 500));

      const options = {
        margin: 0,
        filename: "CV_CareerZen.pdf",
        image: { type:"jpeg", quality:0.98 },
        html2canvas: {
          scale:2,
          useCORS:true,
          backgroundColor:"#ffffff",
          logging:false,
          width:794,
          windowWidth:1000,
          scrollX:0,
          scrollY:0
        },
        jsPDF: {
          unit:"mm",
          format:"a4",
          orientation:"portrait"
        },
        pagebreak: { mode:["css","legacy"] }
      };

      const worker = window.html2pdf()
        .set(options)
        .from(cv)
        .toContainer()
        .toCanvas();

      const canvas = await worker.get("canvas");

      if (!canvas || canvas.width === 0 || canvas.height === 0) {
        throw new Error("Le CV n'a pas pu être capturé.");
      }

      await worker.toPdf().save();

    } catch (error) {
      console.error("Erreur PDF :", error);
      alert("Le PDF n'a pas pu être créé. Réessayez après avoir rechargé la page.");
    } finally {
      downloadButton.disabled = false;
      downloadButton.textContent = "Télécharger mon CV en PDF";
    }
  });
});
