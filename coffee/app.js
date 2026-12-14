// ---------- Миний аялал: картууд массиваас үүснэ ----------
const stages = [
  {
    num: 1, name: "HTML",
    learned: "Семантик таг хэрэглэвэл хуудас хүнд ч, хайлтын системд ч ойлгомжтой болдог. Бүгдийг div-ээр ороохоо больсон.",
    code: "<main>\n  <section>…</section>\n</main>"
  },
  {
    num: 1, name: "CSS",
    learned: "Эхлээд утсанд зориулж бичээд, том дэлгэцийг media query-ээр нэмэх нь эсрэгээсээ хамаагүй амар.",
    code: "@media (min-width: 768px) {\n  .grid { grid-template-columns: 1fr 1fr; }\n}"
  },
  {
    num: 2, name: "JavaScript",
    learned: "Өгөгдлөө массивт хадгалаад DOM-оо түүнээс үүсгэвэл HTML давтаж бичих шаардлагагүй.",
    code: "stages.forEach(s => list.append(card(s)));"
  },
  {
    num: 3, name: "React",
    learned: "UI бол төлөвийн үр дүн: state өөрчлөгдөхөд компонент өөрөө дахин зурагдана.",
    code: "const [count, setCount] = useState(0);"
  },
  {
    num: 9, name: "Deploy",
    learned: "GitHub руу push хийхэд Vercel өөрөө build хийгээд нийтэлдэг. Нууц түлхүүрийг кодонд биш орчны хувьсагчид хадгална.",
    code: "git push origin main\nnpx vercel deploy --prod"
  },
  {
    num: 11, name: "Хүртээмж",
    learned: "Label, alt, гараар удирдах боломж нь цөөн хүнд биш, бүх хэрэглэгчид хэрэгтэй.",
    code: '<label for="name">Нэр</label>\n<input id="name">'
  }
];

const stageList = document.getElementById("stages");

stages.forEach((s) => {
  const li = document.createElement("li");
  li.className = "card";

  const num = document.createElement("span");
  num.className = "num";
  num.textContent = `Шат ${s.num}`;

  const h3 = document.createElement("h3");
  h3.textContent = s.name;

  const p = document.createElement("p");
  p.textContent = s.learned;

  const pre = document.createElement("pre");
  const code = document.createElement("code");
  code.textContent = s.code;
  pre.append(code);

  li.append(num, h3, p, pre);
  stageList.append(li);
});

// ---------- Кофе хандив ----------
const PRICE = 5000;
const KEY = "coffee-supporters";

const sizes = document.getElementById("sizes");
const form = document.getElementById("donate");
const nameInput = document.getElementById("name");
const msgInput = document.getElementById("message");
const statusEl = document.getElementById("status");
const board = document.getElementById("board");
const empty = document.getElementById("empty");
const total = document.getElementById("total");

let cups = 1;
let supporters = load();

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function save() {
  localStorage.setItem(KEY, JSON.stringify(supporters));
}

const money = (n) => n.toLocaleString("en-US") + "₮";

function render() {
  board.replaceChildren();

  supporters.forEach((s) => {
    const li = document.createElement("li");

    const who = document.createElement("span");
    who.className = "who";
    who.textContent = s.name;

    const amount = document.createElement("span");
    amount.className = "cups";
    amount.textContent = ` · ${"☕".repeat(s.cups)} ${money(s.cups * PRICE)}`;

    li.append(who, amount);

    if (s.message) {
      const msg = document.createElement("p");
      msg.className = "msg";
      msg.textContent = s.message;
      li.append(msg);
    }

    board.append(li);
  });

  empty.hidden = supporters.length > 0;

  const totalCups = supporters.reduce((sum, s) => sum + s.cups, 0);
  total.textContent = `☕ ${totalCups} кофе · ${money(totalCups * PRICE)}`;
}

sizes.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  cups = Number(btn.dataset.cups);
  sizes.querySelectorAll("button").forEach((b) => {
    b.setAttribute("aria-pressed", String(b === btn));
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const message = msgInput.value.trim();

  if (!name) {
    statusEl.textContent = "Нэрээ бичнэ үү.";
    statusEl.className = "status error";
    nameInput.setAttribute("aria-invalid", "true");
    nameInput.focus();
    return;
  }

  supporters.unshift({ name, message, cups, date: Date.now() });
  save();
  render();

  statusEl.textContent = `Баярлалаа, ${name}! ${cups} кофе хүлээн авлаа ☕`;
  statusEl.className = "status";
  nameInput.removeAttribute("aria-invalid");
  form.reset();
});

nameInput.addEventListener("input", () => nameInput.removeAttribute("aria-invalid"));

const copyBtn = document.getElementById("copy");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(document.getElementById("acct").textContent);
    copyBtn.textContent = "Хуулсан ✓";
  } catch {
    copyBtn.textContent = "Хуулж чадсангүй";
  }
  setTimeout(() => (copyBtn.textContent = "Хуулах"), 2000);
});

render();
