function validDate(day, month, year) {
  if (![day, month, year].every(Number.isInteger) || year < 1 || month < 1 || month > 12 || day < 1)
    return false;
  const leap = year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return day <= days[month - 1];
}
function sumBetweenE(a) {
  let first = -1,
    last = -1;
  for (let i = 0; i < a.length; i++) {
    if (Math.abs(a[i] - Math.E) <= 1e-5) {
      if (first === -1) first = i;
      last = i;
    }
  }
  if (first === last || first < 0) return null;
  let sum = 0;
  for (let i = first + 1; i < last; i++) sum += a[i];
  return sum;
}
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}
function removePrimeDigitSum(a) {
  return a.filter(
    (n) =>
      !isPrime(
        String(Math.trunc(Math.abs(n)))
          .split("")
          .reduce((s, c) => s + Number(c), 0),
      ),
  );
}
function longestWord(s) {
  const words = s.match(/[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/gu) || [];
  let longest = "";
  for (const w of words) if (w.length > longest.length) longest = w;
  return longest;
}
