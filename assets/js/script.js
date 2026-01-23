document.addEventListener("DOMContentLoaded", () => {
  const preview = document.getElementById("cvPreview");
  const inputsList = [
    "prenom",
    "nom",
    "titre",
    "email",
    "phone",
    "cp",
    "ville",
    "description",
  ];

  document
    .getElementById("input-photo")
    .addEventListener("change", function () {
      const file = this.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          document.getElementById("preview-photo-img").src = e.target.result;
          document.getElementById("preview-photo-container").style.display =
            "block";
        };
        reader.readAsDataURL(file);
      }
    });

  const themeBtn = document.getElementById("theme-toggle");
  themeBtn.addEventListener("click", () => {
    const html = document.documentElement;
    const currentTheme = html.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";
    html.setAttribute("data-theme", newTheme);
    themeBtn.textContent = newTheme === "light" ? "Mode Sombre" : "Mode Clair";
  });

  const validateField = (id, value) => {
    const el = document.getElementById(`input-${id}`);
    if (!el) return true;
    let isValid = el.checkValidity();
    if (id === "prenom" || id === "nom") {
      if (/[0-9]/.test(value) || /[!@#$%^&*(),.?":{}|<>]/.test(value)) {
        isValid = false;
      }
    }

    const container = document.getElementById(id + "-container");
    if (container) {
      container.classList.toggle("error", !isValid);
    }
    return isValid;
  };

  const refreshPreview = () => {
    const pre = document.getElementById("input-prenom").value;
    const nom = document.getElementById("input-nom").value;
    document.getElementById("preview-nom-complet").textContent =
      pre || nom ? `${pre} ${nom}`.toUpperCase() : "NOM PRÉNOM";
    document.getElementById("preview-titre-header").textContent =
      document.getElementById("input-titre").value || "TITRE DU POSTE";
    document.getElementById("preview-email").textContent =
      document.getElementById("input-email").value;
    document.getElementById("preview-phone").textContent =
      document.getElementById("input-phone").value;
    document.getElementById("preview-description").textContent =
      document.getElementById("input-description").value;
    const loc =
      document.getElementById("input-cp").value +
      " " +
      document.getElementById("input-ville").value;
    document.getElementById("preview-location").textContent = loc.trim();
    const layout = document.getElementById("input-layout").value;
    const font = document.getElementById("input-font").value;
    const color = document.getElementById("input-color").value;
    document.documentElement.style.setProperty("--primary", color);
    preview.className = `${layout} ${font}`;
  };

  inputsList.forEach((id) => {
    const el = document.getElementById(`input-${id}`);
    if (el) {
      el.addEventListener("input", () => {
        validateField(id, el.value);
        refreshPreview();
      });
    }
  });

  document
    .getElementById("input-font")
    .addEventListener("input", refreshPreview);
  document.querySelectorAll(".layout-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".layout-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("input-layout").value = btn.dataset.layout;
      refreshPreview();
    });
  });

  document.querySelectorAll(".color-dot:not(.custom)").forEach((dot) => {
    dot.addEventListener("click", () => {
      document
        .querySelectorAll(".color-dot")
        .forEach((d) => d.classList.remove("active"));
      dot.classList.add("active");
      document.getElementById("input-color").value = dot.dataset.color;
      refreshPreview();
    });
  });

  document.getElementById("input-color").addEventListener("input", (e) => {
    const customDot = document.getElementById("custom-color-dot");
    customDot.style.background = e.target.value;
    customDot.querySelector("span").style.display = "none";
    refreshPreview();
  });
});

function updateListPreviews() {
  const expList = document.getElementById("preview-experience-list");
  expList.innerHTML = "";
  document.querySelectorAll(".experience-entry").forEach((div) => {
    const poste = div.querySelector('[name="exp_poste[]"]').value;
    const ent = div.querySelector('[name="exp_entreprise[]"]').value;
    const deb = div.querySelector('[name="exp_debut[]"]').value;
    const fin = div.querySelector('[name="exp_fin[]"]').value;
    const missionsText = div.querySelector("textarea").value;

    if (poste || ent) {
      const missionsHtml = missionsText
        .split("\n")
        .filter((m) => m.trim() !== "")
        .map((m) => `<li>${m}</li>`)
        .join("");
      expList.innerHTML += `<div class="preview-item"><div class="cv-item-title">${poste}</div><div class="cv-item-subtitle">${ent}</div><div class="cv-item-date">${deb} ${
        fin ? "— " + fin : ""
      }</div><ul class="cv-item-missions">${missionsHtml}</ul></div>`;
    }
  });

  const eduList = document.getElementById("preview-education-list");
  eduList.innerHTML = "";
  document.querySelectorAll(".formation-entry").forEach((div) => {
    const ecole = div.querySelector('[name="form_etablissement[]"]').value;
    const dip = div.querySelector('[name="form_diplome[]"]').value;
    const deb = div.querySelector('[name="form_debut[]"]').value;
    const fin = div.querySelector('[name="form_fin[]"]').value;
    if (ecole || dip) {
      eduList.innerHTML += `<div class="preview-item"><div class="cv-item-title" style="font-size:0.95rem;">${ecole}</div><div class="cv-item-subtitle" style="font-size:0.85rem;">${dip}</div><div class="cv-item-date">${deb} ${
        fin ? "— " + fin : ""
      }</div></div>`;
    }
  });

  const skillList = document.getElementById("preview-skills-list");
  skillList.innerHTML = "";
  document.querySelectorAll(".skill-entry").forEach((div) => {
    const nom = div.querySelector('[name="comp_nom[]"]').value;
    const niv = div.querySelector('[name="comp_niveau[]"]').value;
    if (nom) {
      skillList.innerHTML += `<span class="skill-pill">${nom} <span class="skill-level">(${niv})</span></span>`;
    }
  });
}

function createDynamicInput(containerId, type) {
  const container = document.getElementById(containerId);
  const div = document.createElement("div");
  div.className = `${type}-entry`;
  div.style.padding = "15px 0";
  div.style.borderBottom = "1px solid var(--border)";
  if (type === "experience") {
    div.innerHTML = `<input type="text" name="exp_poste[]" placeholder="Poste" style="margin-bottom:8px; font-weight:bold;"><input type="text" name="exp_entreprise[]" placeholder="Entreprise" style="margin-bottom:8px;"><div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:8px;"><input type="text" name="exp_debut[]" placeholder="Début"><input type="text" name="exp_fin[]" placeholder="Fin"></div><textarea name="exp_missions[]" placeholder="Missions..." rows="3"></textarea><button type="button" class="btn-remove">Supprimer</button>`;
  } else if (type === "formation") {
    div.innerHTML = `<input type="text" name="form_etablissement[]" placeholder="École" style="margin-bottom:8px; font-weight:bold;"><input type="text" name="form_diplome[]" placeholder="Diplôme" style="margin-bottom:8px;"><div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:8px;"><input type="text" name="form_debut[]" placeholder="Début"><input type="text" name="form_fin[]" placeholder="Fin"></div><button type="button" class="btn-remove">Supprimer</button>`;
  } else if (type === "skill") {
    div.innerHTML = `<div style="display:grid; grid-template-columns:2fr 1fr; gap:10px; margin-bottom:8px;"><input type="text" name="comp_nom[]" placeholder="Compétence"><select name="comp_niveau[]"><option value="Débutant">Débutant</option><option value="Intermédiaire">Intermédiaire</option><option value="Expert">Expert</option></select></div><button type="button" class="btn-remove">Supprimer</button>`;
  }
  div.querySelector(".btn-remove").onclick = () => {
    div.remove();
    updateListPreviews();
  };
  container.appendChild(div);
  div
    .querySelectorAll("input, textarea, select")
    .forEach((el) => el.addEventListener("input", updateListPreviews));
}
