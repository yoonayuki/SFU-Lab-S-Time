const form = document.querySelector("form"),
  result = document.querySelector("output");
function clearErrors() {
  form.querySelectorAll(".field-error").forEach((e) => e.remove());
  form.querySelectorAll(".invalid").forEach((e) => {
    e.classList.remove("invalid");
    e.removeAttribute("aria-invalid");
  });
}
form.addEventListener("reset", () => {
  clearErrors();
  result.textContent = "";
});
form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors();
  result.textContent = "";
  const f = form.elements;
  let errors = [];
  function check(name, ok, msg) {
    if (!ok) {
      const el = f.namedItem(name);
      el.classList.add("invalid");
      el.setAttribute("aria-invalid", "true");
      const span = document.createElement("span");
      span.className = "field-error";
      span.textContent = msg;
      el.closest("label").append(span);
      errors.push(el);
    }
  }
  check(
    "surname",
    /^[А-ЯЁа-яёA-Za-z -]{2,}$/.test(f.surname.value.trim()),
    "Введите фамилию (не менее двух букв).",
  );
  check("name", /^[А-ЯЁа-яёA-Za-z -]{2,}$/.test(f.name.value.trim()), "Введите имя.");
  check(
    "birth",
    !!f.birth.value && new Date(f.birth.value) < new Date(),
    "Укажите дату рождения в прошлом.",
  );
  check(
    "phone",
    /^\+?[\d\s()\-]{10,18}$/.test(f.phone.value) && f.phone.value.replace(/\D/g, "").length >= 10,
    "Введите корректный телефон.",
  );
  check("email", f.email.value && f.email.validity.valid, "Введите электронную почту.");
  check(
    "points",
    f.points.value !== "" &&
      Number.isInteger(+f.points.value) &&
      +f.points.value >= 0 &&
      +f.points.value <= 300,
    "Введите целое число от 0 до 300.",
  );
  check("program", !!f.program.value, "Выберите направление.");
  check("agree", f.agree.checked, "Подтвердите согласие.");
  if (errors.length) {
    result.textContent = "Исправьте выделенные поля.";
    result.className = "error";
    errors[0].focus();
    return;
  }
  const values = Object.fromEntries(new FormData(form));
  form.reset();
  result.className = "success";
  result.textContent =
    "Заявка принята: " +
    [
      values.surname,
      values.name,
      values.birth,
      values.phone,
      values.email,
      values.points + " баллов",
      values.program,
      values.study,
      values.note,
    ]
      .filter(Boolean)
      .join(" · ");
});
