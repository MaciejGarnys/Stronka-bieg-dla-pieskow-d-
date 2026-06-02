document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("signupForm");
  const message = document.getElementById("message");
  const donationForm = document.getElementById("donationForm");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^(?:\+48\s?)?(?:\d{3}[\s-]?\d{3}[\s-]?\d{3})$/;
  let submitAttempted = false;
  let donationAttempted = false;

  // Live validation utilities
  function setFieldValid(el) {
    if (el) {
      el.style.borderColor = "#cfe9d6";
      el.classList.remove('invalid');
    }
  }

  function setFieldInvalid(el) {
    if (el) {
      el.style.borderColor = "#d64545";
      el.classList.add('invalid');
    }
  }

  function validateSignupInputs() {
    const submitBtn = form.querySelector('button[type="submit"]');
    let invalid = false;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const regulations = document.getElementById("regulations").checked;
    const rodo = document.getElementById("rodo").checked;
    const imageConsent = document.getElementById("imageConsent").checked;
    const healthStatement = document.getElementById("healthStatement").checked;

    const nameErrorEl = document.getElementById('nameError');
    const emailErrorEl = document.getElementById('emailError');
    const phoneErrorEl = document.getElementById('phoneError');
    const addressErrorEl = document.getElementById('addressError');
    const consentErrorEl = document.getElementById('consentError');

    if (!name) { if (submitAttempted) { setFieldInvalid(document.getElementById('name')); nameErrorEl.textContent = 'Wpisz poprawne dane.'; } invalid = true; } else { setFieldValid(document.getElementById('name')); nameErrorEl.textContent = ''; }
    if (!email || !emailPattern.test(email)) { if (submitAttempted) { setFieldInvalid(document.getElementById('email')); emailErrorEl.textContent = 'Wpisz poprawny adres e-mail.'; } invalid = true; } else { setFieldValid(document.getElementById('email')); emailErrorEl.textContent = ''; }
    if (!phone || !phonePattern.test(phone)) { if (submitAttempted) { setFieldInvalid(document.getElementById('phone')); phoneErrorEl.textContent = 'Wpisz prawidłowy numer telefonu (np. +48 123 456 789).'; } invalid = true; } else { setFieldValid(document.getElementById('phone')); phoneErrorEl.textContent = ''; }
    if (!address) { if (submitAttempted) { setFieldInvalid(document.getElementById('address')); addressErrorEl.textContent = 'Wpisz adres.'; } invalid = true; } else { setFieldValid(document.getElementById('address')); addressErrorEl.textContent = ''; }
    if (!regulations || !rodo || !imageConsent || !healthStatement) { if (submitAttempted) consentErrorEl.textContent = 'Proszę zaznaczyć wszystkie wymagane zgody i oświadczenia.'; invalid = true; } else { consentErrorEl.textContent = ''; }

    return !invalid;
  }

  function validateDonationInputs() {
    const donationSubmit = donationForm ? donationForm.querySelector('button[type="submit"]') : null;
    if (!donationForm) return true;
    const donorEmail = document.getElementById("donorEmail").value.trim();
    const amount = document.getElementById("amount").value.trim();
    let invalid = false;
    const amountValue = parseFloat(amount.replace(',', '.'));

    if (!donorEmail || !emailPattern.test(donorEmail)) { if (donationAttempted) { setFieldInvalid(document.getElementById('donorEmail')); document.getElementById('donorEmailError').textContent = 'Wpisz poprawny adres e-mail.'; } invalid = true; } else { setFieldValid(document.getElementById('donorEmail')); document.getElementById('donorEmailError').textContent = ''; }
    if (!amount || isNaN(amountValue) || amountValue <= 0) { if (donationAttempted) { setFieldInvalid(document.getElementById('amount')); document.getElementById('amountError').textContent = 'Podaj kwotę większą niż 0 zł.'; } invalid = true; } else { setFieldValid(document.getElementById('amount')); document.getElementById('amountError').textContent = ''; }

    return !invalid;
  }

  // Attach live listeners
  ['name','email','phone','address','registrationAmount'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', validateSignupInputs);
  });

  // Phone input auto-formatting (mask): +48 123 456 789 or 123 456 789
  function formatPhoneInput(e) {
    const input = e.target;
    const raw = input.value || "";
    const hasPlus = raw.trim().startsWith('+');
    // Extract digits only
    let digits = raw.replace(/\D/g, '');

    let country = '';
    if (hasPlus && digits.startsWith('48')) {
      country = '+48';
      digits = digits.slice(2);
    } else if (digits.startsWith('48') && digits.length > 9) {
      // If user pasted 48123456789 treat 48 as country
      country = '+48';
      digits = digits.slice(2);
    }

    // Limit to 9 digits for local number
    digits = digits.slice(0, 9);

    const parts = [];
    if (digits.length > 0) parts.push(digits.slice(0, Math.min(3, digits.length)));
    if (digits.length > 3) parts.push(digits.slice(3, Math.min(6, digits.length)));
    if (digits.length > 6) parts.push(digits.slice(6, 9));

    const formatted = (country ? country + ' ' : '') + parts.join(' ');
    input.value = formatted;
  }

  const phoneEl = document.getElementById('phone');
  if (phoneEl) phoneEl.addEventListener('input', function(e){ formatPhoneInput(e); validateSignupInputs(); });

  ['regulations','rodo','imageConsent','healthStatement'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', validateSignupInputs);
  });

  if (donationForm) {
    ['donorEmail','amount'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', validateDonationInputs);
    });
  }

  // Run initial validation states
  validateSignupInputs();
  validateDonationInputs();

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    submitAttempted = true;
    validateSignupInputs();
    console.log("signupForm: submit handler triggered");

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const regulations = document.getElementById("regulations").checked;
    const rodo = document.getElementById("rodo").checked;
    const imageConsent = document.getElementById("imageConsent").checked;
    const healthStatement = document.getElementById("healthStatement").checked;

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const addressError = document.getElementById("addressError");
    const consentError = document.getElementById("consentError");

    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    addressError.textContent = "";
    consentError.textContent = "";
    message.textContent = "";

    let hasError = false;

    if (!name) {
      nameError.textContent = "Pole wymagane.";
      hasError = true;
    }

    if (!email) {
      emailError.textContent = "Pole wymagane.";
      hasError = true;
    } else if (!emailPattern.test(email)) {
      emailError.textContent = "Podaj prawidłowy adres e-mail.";
      hasError = true;
    }

    if (!phone) {
      phoneError.textContent = "Pole wymagane.";
      hasError = true;
    } else if (!phonePattern.test(phone)) {
      phoneError.textContent = "Podaj prawidłowy numer telefonu (np. +48 123 456 789).";
      hasError = true;
    }

    if (!address) {
      addressError.textContent = "Pole wymagane.";
      hasError = true;
    }

    if (!regulations || !rodo || !imageConsent || !healthStatement) {
      consentError.textContent = "Proszę zaznaczyć wszystkie wymagane zgody i oświadczenia.";
      hasError = true;
    }

    if (hasError) {
      message.textContent = "Nie można wysłać formularza. Uzupełnij wymagane dane.";
      message.style.color = "#d64545";

      // Focus and scroll to the first invalid field
      const fieldOrder = [
        {err: nameError, el: document.getElementById('name')},
        {err: emailError, el: document.getElementById('email')},
        {err: phoneError, el: document.getElementById('phone')},
        {err: addressError, el: document.getElementById('address')},
        {err: consentError, el: document.getElementById('regulations')}
      ];

      for (const f of fieldOrder) {
        if (f.err && f.err.textContent && f.el) {
          try { f.el.focus({preventScroll: true}); } catch(e) { f.el.focus(); }
          f.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          f.el.classList.add('invalid');
          break;
        }
      }

      return;
    }

    // Po poprawnej walidacji — zachowanie zgodne z formularzem datków
    message.textContent = `Dziękujemy, ${name}! Przekierowuję Cię do strony płatności...`;
    message.style.color = "#3d7d57";

    setTimeout(function () {
      const displayName = name || "Uczestnik";
      const amountField = document.getElementById("registrationAmount");
      const amount = (amountField && amountField.value) ? amountField.value : "20.00";
      const url = "payment.html?type=registration&name=" + encodeURIComponent(displayName) +
                  "&email=" + encodeURIComponent(email) +
                  "&phone=" + encodeURIComponent(phone) +
                  "&address=" + encodeURIComponent(address) +
                  "&amount=" + encodeURIComponent(amount);
      console.log("signupForm: redirect URL ->", url);
      window.location.href = url;
    }, 800);
  });

  const showRegulations = document.getElementById("showRegulations");
  const regulationsModal = document.getElementById("regulationsModal");
  const closeRegulations = document.getElementById("closeRegulations");
  const showRodo = document.getElementById("showRodo");
  const rodoModal = document.getElementById("rodoModal");
  const closeRodo = document.getElementById("closeRodo");
  const showImageConsent = document.getElementById("showImageConsent");
  const imageConsentModal = document.getElementById("imageConsentModal");
  const closeImageConsent = document.getElementById("closeImageConsent");

  function openModal(modal) {
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal(modal) {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
  }

  if (showRegulations && regulationsModal && closeRegulations) {
    showRegulations.addEventListener("click", function (event) {
      event.preventDefault();
      openModal(regulationsModal);
    });

    closeRegulations.addEventListener("click", function () {
      closeModal(regulationsModal);
    });

    regulationsModal.addEventListener("click", function (event) {
      if (event.target === regulationsModal) {
        closeModal(regulationsModal);
      }
    });
  }

  if (showRodo && rodoModal && closeRodo) {
    showRodo.addEventListener("click", function (event) {
      event.preventDefault();
      openModal(rodoModal);
    });

    closeRodo.addEventListener("click", function () {
      closeModal(rodoModal);
    });

    rodoModal.addEventListener("click", function (event) {
      if (event.target === rodoModal) {
        closeModal(rodoModal);
      }
    });
  }

  if (showImageConsent && imageConsentModal && closeImageConsent) {
    showImageConsent.addEventListener("click", function (event) {
      event.preventDefault();
      openModal(imageConsentModal);
    });

    closeImageConsent.addEventListener("click", function () {
      closeModal(imageConsentModal);
    });

    imageConsentModal.addEventListener("click", function (event) {
      if (event.target === imageConsentModal) {
        closeModal(imageConsentModal);
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      [regulationsModal, rodoModal, imageConsentModal].forEach(function (modal) {
        if (modal && modal.classList.contains("active")) {
          closeModal(modal);
        }
      });
    }
  });

  // Obsluga formularza datku
  const donationMessage = document.getElementById("donationMessage");
  const donationCounterValue = document.querySelector(".donation-counter-value");
  const donationCounterSubtitle = document.querySelector(".donation-counter-subtitle");

  let donationTotal = parseFloat(localStorage.getItem("donationTotal")) || 0;
  let donationCount = parseInt(localStorage.getItem("donationCount"), 10) || 0;

  function formatCurrency(value) {
    return value.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " zł";
  }

  function refreshDonationCounter() {
    if (donationCounterValue) {
      donationCounterValue.textContent = formatCurrency(donationTotal);
    }
    if (donationCounterSubtitle) {
      donationCounterSubtitle.textContent = `od ${donationCount} darczyńców`;
    }
  }

  refreshDonationCounter();

  if (donationForm) {
    donationForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const donorName = document.getElementById("donorName").value.trim();
      const donorEmail = document.getElementById("donorEmail").value.trim();
      const amount = document.getElementById("amount").value.trim();

      const amountError = document.getElementById("amountError");
      const donorEmailError = document.getElementById("donorEmailError");

      amountError.textContent = "";
      donorEmailError.textContent = "";
      donationMessage.textContent = "";

      let hasError = false;
      const amountValue = parseFloat(amount.replace(",", "."));

      if (!amount || isNaN(amountValue) || amountValue <= 0) {
        amountError.textContent = "Podaj kwotę większą niż 0 zł.";
        hasError = true;
      }

      if (!donorEmail || !emailPattern.test(donorEmail)) {
        donorEmailError.textContent = "Podaj prawidłowy adres e-mail.";
        hasError = true;
      }

      if (hasError) {
        donationMessage.textContent = "Sprawdź dane przed przejściem do płatności.";
        donationMessage.style.color = "#d64545";
        return;
      }

      donationTotal += amountValue;
      donationCount += 1;
      localStorage.setItem("donationTotal", donationTotal.toFixed(2));
      localStorage.setItem("donationCount", donationCount);
      refreshDonationCounter();

      donationMessage.textContent = "Przekierowuję Cię do strony płatności...";
      donationMessage.style.color = "#3d7d57";

      setTimeout(function () {
        const displayName = donorName || "Darczyńca";
        window.location.href = "payment.html?name=" + encodeURIComponent(displayName) + "&amount=" + encodeURIComponent(amountValue.toFixed(2));
      }, 800);
    });
  }

  // Inicjalizacja interaktywnej mapy biegu
  const mapElement = document.getElementById("map");
  if (mapElement) {
    // Współrzędne Łodzi
    const lodz = [51.7656, 19.4560];

    // Inicjalizacja mapy
    const map = L.map("map").setView(lodz, 15);

    // Dodanie warstwy map OpenStreetMap z niebieskim odcieniem
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '© OpenStreetMap',
      maxZoom: 18,
      className: "map-tiles",
    }).addTo(map);

    // Definicja trasy biegu po ulicach Łodzi (5 km)
    // Start: Park Źródliska -> Stadion Widzew
    const routeCoordinates = [
      [51.75913, 19.4795], // Start: Park Źródliska 
      [51.7607, 19.479111], // Wyjście z parku
      [51.76155388608141, 19.48507435619252],
      [51.7675002588456, 19.484115520794347], 
      [51.7729566,19.4827227],
      [51.7721125,19.4730929],
      [51.7711018,19.4726506],
      [51.7700683,19.4727373],
      [51.7701534,19.4673459], 
      [51.7694522,19.4642387],
      [51.7711718,19.4634108],
      [51.770899,19.4604749],
      [51.7659454,19.4616214], 
      [51.7655653,19.4571577],
      [51.7764721,19.4547749],
      [51.7768428,19.4552168], 
      [51.779089,19.4810371],
      [51.7786353,19.4855905],
      [51.7734292,19.4868361],
      [51.7739921,19.4933429],
      [51.7704804,19.4942393],
      [51.7715087,19.5054065],
      [51.7634929,19.5081052],
      [51.763843,19.5120351],
      [51.7650844,19.5116973],
  // Meta: Stadion Widzew Łódź - Aleje Piłsudskiego
    ];

    // Rysowanie trasy
    const route = L.polyline(routeCoordinates, {
      color: "#ff0000",
      weight: 6,
      opacity: 0.8,
    }).addTo(map);

    // Marker startu
    const startMarker = L.circleMarker(routeCoordinates[0], {
      radius: 12,
      fillColor: "#e4b363",
      color: "#3d7d57",
      weight: 3,
      opacity: 1,
      fillOpacity: 0.9,
    }).addTo(map);
    startMarker.bindPopup(
      "<div style='font-weight: bold; color: #3d7d57;'>START<br>Park Źródliska<br>10:00</div>"
    );

    // Marker mety
    const finishMarker = L.circleMarker(routeCoordinates[routeCoordinates.length - 1], {
      radius: 12,
      fillColor: "#e4b363",
      color: "#3d7d57",
      weight: 3,
      opacity: 1,
      fillOpacity: 0.9,
    }).addTo(map);
    finishMarker.bindPopup(
      "<div style='font-weight: bold; color: #3d7d57;'>META<br>Stadion Widzew Łódź<br>Aleje Marszałka Józefa Piłsudskiego<br>Nagrody & Gadżety</div>"
    );

    // Dopasowanie granic mapy do trasy
    map.fitBounds(route.getBounds(), { padding: [100, 100], maxZoom: 15 });

    // Przycisk resetowania widoku
    map.addEventListener("contextmenu", function () {
      map.fitBounds(route.getBounds(), { padding: [50, 50] });
    });
  }
});
