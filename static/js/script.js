"use strict";

const form = document.querySelector("#profile-form");
const resetButton = document.querySelector("#reset-button");
const submitButton = form.querySelector('button[type="submit"]');
const formMessage = document.querySelector("#form-message");
const previewEmpty = document.querySelector("#preview-empty");
const profileCard = document.querySelector("#profile-card");
const profileImage = document.querySelector("#profile-image");
const profileName = document.querySelector("#profile-name");
const profileBio = document.querySelector("#profile-bio");
const bioInput = document.querySelector("#bio");
const bioCount = document.querySelector("#bio-count");

const fallbackImage = `data:image/svg+xml,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
    <defs>
      <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
        <stop stop-color="#bda7ed"/>
        <stop offset="1" stop-color="#87bdb2"/>
      </linearGradient>
    </defs>
    <rect width="160" height="160" rx="42" fill="url(#bg)"/>
    <circle cx="80" cy="61" r="27" fill="#f3efff"/>
    <path d="M29 151c5-34 25-51 51-51s46 17 51 51" fill="#f3efff"/>
  </svg>
`)}`;

function clearErrors() {
  form.querySelectorAll(".field-error").forEach((element) => {
    element.textContent = "";
  });
  form.querySelectorAll("[aria-invalid='true']").forEach((element) => {
    element.removeAttribute("aria-invalid");
  });
  formMessage.textContent = "";
}

function showErrors(errors) {
  let firstInvalidField;

  Object.entries(errors).forEach(([fieldName, message]) => {
    const field = form.elements.namedItem(fieldName);
    const error = document.querySelector(`#${CSS.escape(fieldName)}-error`);
    if (field && error) {
      field.setAttribute("aria-invalid", "true");
      error.textContent = message;
      firstInvalidField ||= field;
    } else {
      formMessage.textContent = message;
    }
  });

  firstInvalidField?.focus();
}

function showProfile(profile) {
  profileName.textContent = profile.fullName;
  profileBio.textContent = profile.bio;
  profileImage.onerror = () => {
    profileImage.onerror = null;
    profileImage.src = fallbackImage;
  };
  profileImage.src = profile.imageUrl || fallbackImage;

  previewEmpty.hidden = true;
  profileCard.hidden = false;
  profileCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

bioInput.addEventListener("input", () => {
  bioCount.textContent = String(bioInput.value.length);
});

form.addEventListener("input", (event) => {
  if (event.target.matches("[aria-invalid='true']")) {
    event.target.removeAttribute("aria-invalid");
    const error = document.querySelector(`#${CSS.escape(event.target.name)}-error`);
    if (error) {
      error.textContent = "";
    }
  }
  formMessage.textContent = "";
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearErrors();
  submitButton.disabled = true;
  submitButton.querySelector("span").textContent = "Creating your card…";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    const result = await response.json();

    if (!response.ok) {
      if (result.errors) {
        showErrors(result.errors);
      } else {
        formMessage.textContent = result.message || "We couldn’t create your card. Please try again.";
      }
      return;
    }

    showProfile(result.profile);
  } catch (error) {
    console.error("Profile card submission failed:", error);
    formMessage.textContent = "We couldn’t reach the server. Check your connection and try again.";
  } finally {
    submitButton.disabled = false;
    submitButton.querySelector("span").textContent = "Create my card";
  }
});

resetButton.addEventListener("click", () => {
  clearErrors();
  bioCount.textContent = "0";
  profileCard.hidden = true;
  previewEmpty.hidden = false;
  profileImage.onerror = null;
  profileImage.removeAttribute("src");
  profileName.textContent = "";
  profileBio.textContent = "";
});
