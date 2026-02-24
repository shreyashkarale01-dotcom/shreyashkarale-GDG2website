window.onload = function () {
  generateEvents();

  // Check URL on first load
  if (location.hash === "#events") {
    showEvents(false);
  } else {
    showHome(false);
  }
};

// ==========================
// SECTION SWITCHING + HISTORY
// ==========================

function showHome(push = true) {
  document.getElementById("home").classList.add("active");
  document.getElementById("events").classList.remove("active");

  if (push) {
    history.pushState({ page: "home" }, "", "#home");
  }
}

function showEvents(push = true) {
  document.getElementById("events").classList.add("active");
  document.getElementById("home").classList.remove("active");

  if (push) {
    history.pushState({ page: "events" }, "", "#events");
  }
}

// Handle browser back/forward button
window.addEventListener("popstate", function () {
  if (location.hash === "#events") {
    showEvents(false);
  } else {
    showHome(false);
  }
});

// ==========================
// DARK / LIGHT MODE
// ==========================

function toggleMode() {
  document.body.classList.toggle("light");
}

// ==========================
// MODAL CONTROLS
// ==========================

function openLogin() {
  document.getElementById("loginModal").classList.add("active");
}

function closeLogin() {
  document.getElementById("loginModal").classList.remove("active");
}

function openSignup() {
  document.getElementById("signupModal").classList.add("active");
}

function closeSignup() {
  document.getElementById("signupModal").classList.remove("active");
}

function openEvent() {
  document.getElementById("eventModal").classList.add("active");
}

function closeEvent() {
  document.getElementById("eventModal").classList.remove("active");
}

// ==========================
// REGISTER USER
// ==========================

function registerUser() {
  let user = {
    name: name.value,
    college: college.value,
    enroll: enroll.value,
    email: email.value,
    branch: branch.value,
    year: year.value,
    password: password.value
  };

  if (Object.values(user).includes("")) {
    alert("Fill all fields");
    return;
  }

  localStorage.setItem("gdgUser", JSON.stringify(user));
  showSuccess();
  closeSignup();
}

// ==========================
// LOGIN USER
// ==========================

function loginUser() {
  let stored = JSON.parse(localStorage.getItem("gdgUser"));

  if (!stored) {
    alert("No user found");
    return;
  }

  if (
    loginEmail.value === stored.email &&
    loginPassword.value === stored.password
  ) {
    showSuccess();
    closeLogin();
  } else {
    alert("Invalid credentials");
  }
}

// ==========================
// EVENT REGISTER (AS YOU HAD)
// ==========================

function eventRegister() {
  if (eventName.value === "" || eventEmail.value === "") {
    alert("Fill details");
    return;
  }

  showSuccess();
  closeEvent();
}

// ==========================
// SUCCESS POPUP
// ==========================

function showSuccess() {
  let pop = document.getElementById("successPopup");
  pop.style.display = "block";

  setTimeout(() => {
    pop.style.display = "none";
  }, 3000);
}

// ==========================
// GENERATE EVENTS
// ==========================

function generateEvents() {
  let container = document.getElementById("eventList");

  for (let i = 1; i <= 50; i++) {
    let card = document.createElement("div");
    card.className = "event-card";
    card.innerHTML =
      "<h3>GDG Event " +
      i +
      "</h3><p>AI • Web • Cloud Workshop</p>";

    card.onclick = openEvent;
    container.appendChild(card);
  }
}