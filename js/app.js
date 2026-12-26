// Conjuntos base
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = LOWER.toUpperCase();
const DIGITS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:',.<>?/~`\"\\"; // incluye comillas y barra invertida
// Utilidades seguras
function cryptoRandInt(maxExclusive) {
  if (maxExclusive <= 0) throw new Error("maxExclusive debe ser > 0");
  // Rechazo para evitar sesgo
  const maxUint32 = 0xffffffff;
  const limit = Math.floor((maxUint32 + 1) / maxExclusive) * maxExclusive;
  const arr = new Uint32Array(1);
  while (true) {
    crypto.getRandomValues(arr);
    const v = arr[0];
    if (v < limit) return v % maxExclusive;
  }
}
function sampleChar(set) {
  return set[cryptoRandInt(set.length)];
}
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = cryptoRandInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
function buildSet(include, base) {
  return include ? base : "";
}
function removeSimilar(str) {
  const similar = new Set([..."il1Lo0O"]);
  return [...str].filter((c) => !similar.has(c)).join("");
}
function calcEntropyBits(poolSize, length) {
  if (poolSize <= 1 || length <= 0) return 0;
  return Math.round(length * Math.log2(poolSize));
}
function strengthFromEntropy(bits) {
  if (bits < 40) return { label: "Muy débil", pct: 10 };
  if (bits < 60) return { label: "Débil", pct: 25 };
  if (bits < 80) return { label: "Aceptable", pct: 45 };
  if (bits < 100) return { label: "Fuerte", pct: 70 };
  if (bits < 128) return { label: "Muy fuerte", pct: 85 };
  return { label: "Excelente", pct: 100 };
}
function generatePassword(opts) {
  const {
    length,
    useLower,
    useUpper,
    useDigits,
    useSymbols,
    excludeSimilar,
    avoidTriples,
  } = opts;
  let sets = [];
  let pool = "";
  let lower = buildSet(useLower, LOWER);
  let upper = buildSet(useUpper, UPPER);
  let digits = buildSet(useDigits, DIGITS);
  let symbols = buildSet(useSymbols, SYMBOLS);
  if (excludeSimilar) {
    lower = removeSimilar(lower);
    upper = removeSimilar(upper);
    digits = removeSimilar(digits);
    symbols = removeSimilar(symbols);
  }
  if (lower) {
    sets.push(lower);
    pool += lower;
  }
  if (upper) {
    sets.push(upper);
    pool += upper;
  }
  if (digits) {
    sets.push(digits);
    pool += digits;
  }
  if (symbols) {
    sets.push(symbols);
    pool += symbols;
  }
  if (pool.length < 2)
    throw new Error("Selecciona al menos un tipo de carácter.");
  // Aseguramos al menos 1 de cada set elegido
  const needed = sets.length;
  if (length < needed)
    throw new Error(`Longitud mínima con estas opciones: ${needed}`);
  const chars = [];
  for (const set of sets) chars.push(sampleChar(set));
  while (chars.length < length) {
    const c = sampleChar(pool);
    if (avoidTriples && chars.length >= 2) {
      const a = chars[chars.length - 1];
      const b = chars[chars.length - 2];
      if (a === b && b === c) continue; // evita aaa
    }
    chars.push(c);
  }
  shuffleArray(chars);
  return { password: chars.join(""), poolSize: pool.length };
}
// UI bindings
const elPassword = document.getElementById("password");
const elCopy = document.getElementById("btn-copy");
const elGenTop = document.getElementById("btn-generate-top");
const elGen = document.getElementById("btn-generate");
const elGenBottom = document.getElementById("btn-generate-bottom");
const elLen = document.getElementById("length");
const elLower = document.getElementById("lower");
const elUpper = document.getElementById("upper");
const elDigits = document.getElementById("digits");
const elSymbols = document.getElementById("symbols");
const elExclude = document.getElementById("exclude-similar");
const elNoTriples = document.getElementById("avoid-triples");
const elEntropy = document.getElementById("entropy");
const elStrength = document.getElementById("strength");
const elMeter = document.getElementById("meter-bar");
function getOpts() {
  const length = Math.max(8, Math.min(128, parseInt(elLen.value || "16", 10)));
  elLen.value = length; // normaliza
  return {
    length,
    useLower: elLower.checked,
    useUpper: elUpper.checked,
    useDigits: elDigits.checked,
    useSymbols: elSymbols.checked,
    excludeSimilar: elExclude.checked,
    avoidTriples: elNoTriples.checked,
  };
}
function update() {
  try {
    const opts = getOpts();
    const { password, poolSize } = generatePassword(opts);
    elPassword.textContent = password;
    const bits = calcEntropyBits(poolSize, opts.length);
    const s = strengthFromEntropy(bits);
    elEntropy.textContent = `Entropía: ${bits} bits`;
    elStrength.textContent = `Fuerza: ${s.label}`;
    elMeter.style.width = s.pct + "%";
  } catch (e) {
    elPassword.textContent = "⚠️ " + e.message;
    elEntropy.textContent = "Entropía: —";
    elStrength.textContent = "Fuerza: —";
    elMeter.style.width = "0%";
  }
}
function copy() {
  const text = elPassword.textContent || "";
  if (!text || text.startsWith("⚠️")) return;
  navigator.clipboard
    .writeText(text)
    .then(() => {
      const prev = elCopy.textContent;
      elCopy.textContent = "¡Copiado!";
      setTimeout(() => (elCopy.textContent = prev), 1000);
    })
    .catch(() => alert("No se pudo copiar."));
}
elCopy.addEventListener("click", copy);
elGen.addEventListener("click", update);
elGenTop.addEventListener("click", update);
elGenBottom.addEventListener("click", update);
[elLen, elLower, elUpper, elDigits, elSymbols, elExclude, elNoTriples].forEach(
  (el) => {
    el.addEventListener("input", update);
    el.addEventListener("change", update);
  },
);
document.addEventListener("keydown", (ev) => {
  if ((ev.ctrlKey || ev.metaKey) && ev.key === "Enter") {
    ev.preventDefault();
    update();
  }
});
// Genera una inicial
update();