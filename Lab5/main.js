const parse = (s) => {
  const a = s
    .trim()
    .split(/[\s;]+/)
    .map((s) => Number(s.replace(",", ".")));
  if (!s.trim() || a.some((n) => !Number.isFinite(n) || Math.abs(n) > 1e15))
    throw Error("Введите корректные числа, разделённые пробелом");
  return a;
};
const tasks = {
  date: (f) => (validDate(+f.day, +f.month, +f.year) ? "Дата корректна" : "Дата некорректна"),
  sum: (f) => {
    const s = sumBetweenE(parse(f.array));
    return s === null ? "Нужно не менее двух элементов, близких к e" : String(s);
  },
  filter: (f) => JSON.stringify(removePrimeDigitSum(parse(f.array))),
  word: (f) => longestWord(f.sentence) || "Слова не найдены",
};
for (const [id, fn] of Object.entries(tasks)) {
  const form = document.getElementById(id);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    try {
      const value = fn(Object.fromEntries(new FormData(form)));
      form.querySelector("pre").textContent = value;
      console.log(id, value);
    } catch (err) {
      form.querySelector("pre").textContent = err.message;
    }
  });
  form.requestSubmit();
}
