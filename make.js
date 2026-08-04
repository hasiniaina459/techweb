// Règles de validation par champ (regex)
const rules = {
    nom: {
        regex: /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,50}$/,
        message: "Le nom doit contenir entre 2 et 50 lettres (pas de chiffres ni symboles)."
    },
    prenom: {
        regex: /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,50}$/,
        message: "Le prénom doit contenir entre 2 et 50 lettres (pas de chiffres ni symboles)."
    },
    adresse: {
        regex: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
        message: "Merci d'entrer une adresse e-mail valide (ex: nom@exemple.com)."
    },
    destination: {
        regex: /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,50}$/,
        message: "La destination doit contenir entre 2 et 50 lettres (pas de chiffres ni symboles)."
    }
};

function validateField(id) {
    const input = document.getElementById(id);
    const errorEl = document.getElementById("err-" + id);
    const rule = rules[id];

    if (!input || !errorEl || !rule) return true;

    const value = input.value.trim();

    if (value === "") {
        errorEl.textContent = "Ce champ est obligatoire.";
        input.classList.add("invalid");
        return false;
    }

    if (!rule.regex.test(value)) {
        errorEl.textContent = rule.message;
        input.classList.add("invalid");
        return false;
    }

    errorEl.textContent = "";
    input.classList.remove("invalid");
    return true;
}

function validateForm() {
    const fieldIds = Object.keys(rules);
    let isValid = true;

    fieldIds.forEach((id) => {
        if (!validateField(id)) {
            isValid = false;
        }
    });

    return isValid;
}

async function showPopup() {
    if (!validateForm()) {
        return; // Champs invalides : on n'affiche pas le popup
    }

    const data = {
        nom: document.getElementById("nom").value.trim(),
        prenom: document.getElementById("prenom").value.trim(),
        adresse: document.getElementById("adresse").value.trim(),
        destination: document.getElementById("destination").value.trim(),
    };

    try {
        const res = await fetch("/api/inscriptions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            alert(err.error || "Erreur lors de l'inscription (statut " + res.status + ").");
            return;
        }

        const popup = document.getElementById("popup");
        popup.style.display = "block";

        setTimeout(function () {
            popup.style.display = "none";
        }, 3000);

    } catch (e) {
        console.error(e);
        alert("Impossible de contacter le serveur. Vérifie qu'il tourne bien sur le port 3000.");
    }
}

// Validation en direct pendant la saisie
document.addEventListener("DOMContentLoaded", () => {
    Object.keys(rules).forEach((id) => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener("blur", () => validateField(id));
            input.addEventListener("input", () => {
                if (input.classList.contains("invalid")) {
                    validateField(id);
                }
            });
        }
    });
});