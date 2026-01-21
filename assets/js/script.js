document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("cvForm");
  const preview = document.getElementById("cvPreview");
  const inputsList = [
    "prenom",
    "nom",
    "titre",
    "email",
    "phone",
    "cp",
    "ville",
  ];

  const getContrastYIQ = (hexcolor) => {
    hexcolor = hexcolor.replace("#", "");
    const r = parseInt(hexcolor.substr(0, 2), 16);
    const g = parseInt(hexcolor.substr(2, 2), 16);
    const b = parseInt(hexcolor.substr(4, 2), 16);
    return (r * 299 + g * 587 + b * 114) / 1000;
  };

  const errorDisplay = (id, valid) => {
    const container = document.getElementById(id + "-container");
    if (container) {
      container.classList.toggle("error", !valid);
      container.classList.toggle("success", valid);
    }
  };

  const validateField = (id, value) => {
    const el = document.getElementById(`input-${id}`);
    if (!el) return true;
    let isValid = el.checkValidity();
    // BLOCAGE MANUEL STRICT (Chiffres/Symboles dans les noms)
    if (id === "prenom" || id === "nom") {
      if (/[0-9]/.test(value) || /[!@#$%^&*(),.?":{}|<>]/.test(value))
        isValid = false;
    }
    errorDisplay(id, isValid);
    return isValid;
  };

  const updateGlobalTheme = () => {
    const layout = document.getElementById("input-layout").value;
    const font = document.getElementById("input-font").value;
    const color = document.getElementById("input-color").value;

    preview.className = `${layout} ${font} shadow-lg`;
    const brightness = getContrastYIQ(color);
    const textColor = brightness < 128 ? "#ffffff" : "#333333";

    if (layout === "layout-sidebar") {
      const sidebar = document.getElementById("sidebar-preview");
      sidebar.style.backgroundColor = color;
      sidebar.style.color = textColor;
      document.getElementById("cv-header-area").style.backgroundColor = "#fff";
      document.getElementById("cv-header-area").style.color = "#333";
    } else if (layout === "layout-header") {
      const header = document.getElementById("cv-header-area");
      header.style.backgroundColor = color;
      header.style.color = textColor;
      document.getElementById("sidebar-preview").style.backgroundColor = "#fff";
      document.getElementById("sidebar-preview").style.color = "#333";
    } else {
      preview
        .querySelectorAll(".cv-section-title")
        .forEach((el) => (el.style.borderBottomColor = color));
      document.getElementById("cv-header-area").style.backgroundColor = "#fff";
      document.getElementById("sidebar-preview").style.backgroundColor = "#fff";
      document.getElementById("cv-header-area").style.color = "#333";
    }
  };

  const refreshPreview = () => {
    const pre = document.getElementById("input-prenom").value;
    const nom = document.getElementById("input-nom").value;
    document.getElementById("preview-nom-complet").textContent =
      pre || nom ? `${pre} ${nom}`.toUpperCase() : "VOTRE NOM";
    document.getElementById("preview-titre-header").textContent =
      document.getElementById("input-titre").value;
    document.getElementById("preview-email").textContent =
      document.getElementById("input-email").value;
    document.getElementById("preview-phone").textContent =
      document.getElementById("input-phone").value;
    const loc =
      document.getElementById("input-cp").value +
      " " +
      document.getElementById("input-ville").value;
    document.getElementById("preview-location").textContent = loc.trim();
    updateGlobalTheme();
  };

  inputsList.forEach((id) => {
    const el = document.getElementById(`input-${id}`);
    if (el)
      el.addEventListener("input", (e) => {
        validateField(id, e.target.value);
        refreshPreview();
      });
  });

  ["input-layout", "input-font", "input-color"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateGlobalTheme);
  });

  document
    .getElementById("input-photo")
    .addEventListener("change", function () {
      if (this.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = document.getElementById("preview-photo");
          img.src = e.target.result;
          img.style.display = "block";
          document.getElementById("preview-photo-text").style.display = "none";
        };
        reader.readAsDataURL(this.files[0]);
      }
    });

  form.addEventListener("submit", (e) => {
    let isFormValid = true;
    inputsList.forEach((id) => {
      if (!validateField(id, document.getElementById(`input-${id}`).value))
        isFormValid = false;
    });
    if (!isFormValid) {
      e.preventDefault();
      alert("Veuillez corriger les erreurs avant la génération.");
    }
  });
});

function updateListPreviews() {
  // --- EXPÉRIENCES (Fix des dates) ---
  const expList = document.getElementById("preview-experience-list");
  expList.innerHTML = "";
  document.querySelectorAll(".experience-entry").forEach((div) => {
    const poste = div.querySelector('[name="exp_poste[]"]').value;
    const ent = div.querySelector('[name="exp_entreprise[]"]').value;
    const debut = div.querySelector('[name="exp_debut[]"]').value;
    const fin = div.querySelector('[name="exp_fin[]"]').value;
    if (poste || ent) {
      expList.innerHTML += `
                <div class="mb-4">
                    <div class="cv-item-title">${poste}</div>
                    <div class="cv-item-subtitle">${ent}</div>
                    <div class="cv-item-date">${debut} ${
        fin ? "- " + fin : ""
      }</div>
                    <ul class="small ps-3 text-muted">${div
                      .querySelector("textarea")
                      .value.split("\n")
                      .filter((m) => m.trim() !== "")
                      .map((m) => `<li>${m}</li>`)
                      .join("")}</ul>
                </div>`;
    }
  });

  // --- FORMATIONS (Fix des dates et variable ecole) ---
  const eduList = document.getElementById("preview-education-list");
  eduList.innerHTML = "";
  document.querySelectorAll(".formation-entry").forEach((div) => {
    const ecole = div.querySelector('[name="form_etablissement[]"]').value;
    const diplome = div.querySelector('[name="form_diplome[]"]').value;
    const debut = div.querySelector('[name="form_debut[]"]').value;
    const fin = div.querySelector('[name="form_fin[]"]').value;
    if (ecole || diplome) {
      eduList.innerHTML += `
                <div class="mb-3">
                    <div class="fw-bold" style="font-size: 0.9rem;">${ecole}</div>
                    <div class="small opacity-75">${diplome}</div>
                    <div class="opacity-50" style="font-size: 0.75rem;">${debut} ${
        fin ? "- " + fin : ""
      }</div>
                </div>`;
    }
  });

  // --- COMPÉTENCES ---
  const skillList = document.getElementById("preview-skills-list");
  skillList.innerHTML = "";
  document.querySelectorAll(".skill-entry").forEach((div) => {
    const nom = div.querySelector('[name="comp_nom[]"]').value;
    const niv = div.querySelector("select").value;
    if (nom)
      skillList.innerHTML += `<div class="small opacity-75">• ${nom} (${niv})</div>`;
  });
}

function createDynamicInput(containerId, type) {
  const container = document.getElementById(containerId);
  const div = document.createElement("div");
  div.className = `${type}-entry p-3 mb-3 bg-white border rounded shadow-sm form-container`;
  if (type === "experience") {
    div.innerHTML = `<input type="text" name="exp_poste[]" class="form-control mb-2 fw-bold" placeholder="Poste" required><input type="text" name="exp_entreprise[]" class="form-control mb-2" placeholder="Entreprise" required><div class="row g-2 mb-2"><div class="col"><input type="text" name="exp_debut[]" class="form-control" placeholder="Début" required></div><div class="col"><input type="text" name="exp_fin[]" class="form-control" placeholder="Fin"></div></div><textarea name="exp_missions[]" class="form-control mb-2" placeholder="Missions..." rows="3" required></textarea><div class="text-end border-top pt-2"><button type="button" class="btn btn-sm btn-outline-danger remove-btn">Supprimer</button></div>`;
  } else if (type === "formation") {
    div.innerHTML = `<input type="text" name="form_etablissement[]" class="form-control mb-2 fw-bold" placeholder="Établissement / Organisme" required><input type="text" name="form_diplome[]" class="form-control mb-2" placeholder="Diplôme" required><div class="row g-2 mb-2"><div class="col"><input type="text" name="form_debut[]" class="form-control" placeholder="Début" required></div><div class="col"><input type="text" name="form_fin[]" class="form-control" placeholder="Fin"></div></div><div class="text-end border-top pt-2"><button type="button" class="btn btn-sm btn-outline-danger remove-btn">Supprimer</button></div>`;
  } else if (type === "skill") {
    div.innerHTML = `<div class="row g-2 align-items-center mb-2"><div class="col-7"><input type="text" name="comp_nom[]" class="form-control" placeholder="Compétence" required></div><div class="col-5"><select name="comp_niveau[]" class="form-select"><option>Débutant</option><option>Intermédiaire</option><option>Avancé</option><option>Expert</option></select></div></div><div class="text-end border-top pt-2"><button type="button" class="btn btn-sm btn-outline-danger remove-btn">Supprimer</button></div>`;
  }
  div.querySelector(".remove-btn").onclick = () => {
    div.remove();
    updateListPreviews();
  };
  container.appendChild(div);
  // On attache l'écouteur sur TOUS les champs du nouveau bloc
  div
    .querySelectorAll("input, textarea, select")
    .forEach((el) => el.addEventListener("input", updateListPreviews));
}
