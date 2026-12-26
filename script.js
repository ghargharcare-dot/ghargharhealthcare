(() => {
  const WHATSAPP_NUMBER = "919911140711";

  document.getElementById("year").textContent = String(new Date().getFullYear());

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const siblings = [...entry.target.parentElement.children].filter((el) => el.classList.contains("reveal"));
          entry.target.style.transitionDelay = `${Math.min(siblings.indexOf(entry.target), 5) * 80}ms`;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  const form = document.getElementById("book-form");
  const errorEl = document.getElementById("form-error");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = ["name", "phone", "service"].map((id) => form.elements[id]);
    let firstInvalid = null;
    fields.forEach((field) => {
      const valid = field.checkValidity() && field.value.trim() !== "";
      field.setAttribute("aria-invalid", String(!valid));
      if (!valid && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      errorEl.textContent = "Please add your name, a valid phone number and the service you need.";
      errorEl.hidden = false;
      firstInvalid.focus();
      return;
    }
    errorEl.hidden = true;

    const value = (id) => form.elements[id].value.trim();
    const lines = [
      "Hello Ghar Ghar Healthcare, I would like to book a home visit.",
      `Name: ${value("name")}`,
      `Phone: ${value("phone")}`,
      `Service: ${value("service")}`,
      value("area") && `Area: ${value("area")}`,
      value("notes") && `Notes: ${value("notes")}`,
    ].filter(Boolean);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
  });
})();
