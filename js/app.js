const API_URL = 'http://localhost:3000/animals';

/* ===================== CARREGAR ANIMAIS ===================== */
async function carregarAnimais() {
  const res = await fetch(API_URL);
  const animais = await res.json();

  const lista = document.getElementById('cards-container');
  lista.innerHTML = '';

  animais.forEach(a => {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
      <img src="${a.foto_url}" alt="${a.nome}">
      <div class="content">
        <h3>${a.nome}</h3>
        <p><strong>Espécie:</strong> ${a.especie}</p>
        <p><strong>Idade:</strong> ${a.idade}</p>
        <p>${a.descricao}</p>
      </div>
    `;

    lista.appendChild(card);
  });
}

/* ===================== FORM ===================== */
document.getElementById('form-animal').addEventListener('submit', async (e) => {
  e.preventDefault();

  const form = e.target;

  const data = {
    nome: form.nome.value,
    especie: form.especie.value,
    idade: form.idade.value,
    foto_url: form.foto_url.value,
    descricao: form.descricao.value,
  };

  await fetch(API_URL, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  });

  form.reset();
  carregarAnimais();
});

/* ===================== MENU MOBILE ===================== */
document.getElementById('hamburger').onclick = () => {
  document.getElementById('nav-menu').classList.toggle('show');
};

/* ===================== MODO ESCURO ===================== */
const themeBtn = document.getElementById('theme-toggle');

themeBtn.onclick = () => {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") === "dark";

  html.setAttribute("data-theme", isDark ? "light" : "dark");
  themeBtn.textContent = isDark ? "🌙" : "☀️";
};

carregarAnimais();
