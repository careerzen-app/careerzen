```javascript
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("letter-form");
  const preview = document.getElementById("letter-preview");
  const copyButton = document.getElementById("copy-letter");
  const downloadButton = document.getElementById("download-letter");
  const message = document.getElementById("letter-message");

  if (!form || !preview || !copyButton || !downloadButton) return;

  let generatedLetter = "";

  function getValue(id) {
    return document.getElementById(id)?.value.trim() || "";
  }

  function generateLetter() {
    const name = getValue("candidate-name");
    const email = getValue("candidate-email");
    const phone = getValue("candidate-phone");
    const city = getValue("candidate-city");
    const company = getValue("company-name");
    const recruiter = getValue("recruiter-name");
    const job = getValue("job-title");
    const experience = getValue("experience");
    const skills = getValue("skills");
    const motivation = getValue("motivation");

    const greeting = recruiter
      ? `Madame ${recruiter},`
      : "Madame, Monsieur,";

    const contact = [email, phone].filter(Boolean).join(" · ");

    const paragraphs = [
      `${city ? city + ", le " : ""}${new Date().toLocaleDateString("fr-FR")}`,
      name,
      contact,
      "",
      company,
      "",
      `Objet : Candidature au poste de ${job}`,
      "",
      greeting,
      "",
      `Je souhaite vous présenter ma candidature pour le poste de ${job} au sein de votre entreprise ${company}. Cette opportunité représente pour moi l'occasion de mettre mes compétences et mon engagement au service de votre équipe.`,
      "",
      experience
        ? `Mon parcours : ${experience}`
        : "Mon parcours m'a permis de développer des connaissances et une réelle volonté de progresser dans mon domaine professionnel.",
      "",
      skills
        ? `Mes compétences : ${skills}`
        : "Je suis une personne sérieuse, motivée et désireuse de contribuer positivement aux missions qui me seront confiées.",
      "",
      motivation
        ? `Ma motivation : ${motivation}`
        : `Votre entreprise et le poste proposé correspondent à mes aspirations professionnelles. Je serais heureuse de pouvoir mettre mon énergie et mes compétences à votre service.`,
      "",
      "Je serais ravie de pouvoir vous rencontrer afin de vous présenter plus en détail ma motivation et mon parcours.",
      "",
      "Je vous remercie pour l'attention portée à ma candidature et vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.",
      "",
      name
    ];

    return paragraphs.join("\n");
  }

  function showMessage(text) {
    message.textContent = text;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.reportValidity()) return;

    generatedLetter = generateLetter();

    preview.textContent = generatedLetter;

    showMessage("Votre lettre a été générée avec succès.");
    preview.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  copyButton.addEventListener("click", async function () {
    if (!generatedLetter) {
      showMessage("Veuillez d'abord prévisualiser votre lettre.");
      return;
    }

    try {
      await navigator.clipboard.writeText(generatedLetter);
      showMessage("Votre lettre a été copiée !");
    } catch (error) {
      showMessage("La copie automatique n'a pas fonctionné. Sélectionnez et copiez le texte de l'aperçu.");
    }
  });

  downloadButton.addEventListener("click", function () {
    if (!generatedLetter) {
      showMessage("Veuillez d'abord prévisualiser votre lettre.");
      return;
    }

    const pdfContent = document.createElement("div");

    pdfContent.style.width = "180mm";
    pdfContent.style.padding = "5mm";
    pdfContent.style.background = "#ffffff";
    pdfContent.style.color = "#222222";
    pdfContent.style.fontFamily = "Georgia, serif";
    pdfContent.style.fontSize = "12pt";
    pdfContent.style.lineHeight = "1.7";
    pdfContent.style.whiteSpace = "pre-wrap";
    pdfContent.style.overflowWrap = "break-word";

    pdfContent.textContent = generatedLetter;

    const options = {
      margin: [15, 15, 15, 15],
      filename: "lettre-de-motivation-careerzen.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale: 2,
        backgroundColor: "#ffffff"
      },
      jsPDF: {
        unit: "mm",
        format: "a4",
        orientation: "portrait"
      },
      pagebreak: { mode: ["css", "legacy"] }
    };

    if (typeof html2pdf === "undefined") {
      showMessage("Le téléchargement PDF n'est pas disponible. Vérifiez la bibliothèque PDF.");
      return;
    }

    html2pdf()
      .set(options)
      .from(pdfContent)
      .save()
      .then(function () {
        showMessage("Votre lettre PDF a été téléchargée.");
      })
      .catch(function () {
        showMessage("Une erreur est survenue pendant la création du PDF.");
      });
  });
});
```
