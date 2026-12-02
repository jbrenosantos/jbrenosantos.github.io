/* ===== Configuração do formulário (serviço externo: FormSubmit) =====
   O primeiro envio dispara um e-mail de ativação para o endereço abaixo;
   é preciso confirmar o link recebido antes de as mensagens chegarem. */
const CONFIG = { emailDestino: "jbreno0906@gmail.com" };

/* ===== Dados: habilidades (n: 4 profissional, 3 intermediário, 2 básico) ===== */
const NIVEIS = { 4: "Experiência profissional", 3: "Intermediário", 2: "Básico", 1: "Em desenvolvimento" };
const SKILLS = [
  { t: "Design e experiência do usuário", i: [["CorelDRAW",4],["Adobe Photoshop",4],["Adobe Illustrator",4],["Canva",4],["Arte-finalização",4],["Figma",3],["UX/UI e prototipagem",2]] },
  { t: "Tecnologia e infraestrutura", i: [["Windows",4],["Montagem e manutenção de PCs",4],["Instalação de softwares",4],["Suporte remoto",4],["Armazenamento em nuvem",4],["Linux (máquinas virtuais)",2],["Redes locais",2]] },
  { t: "IA e processos", i: [["ChatGPT",4],["Google Gemini",3],["Engenharia de prompts",3],["Kanban",3],["Padronização de processos",3]] },
  { t: "Em desenvolvimento", dev: ["HTML5","CSS3","JavaScript","Python","Banco de dados","Lógica de programação","Modelagem de software"] }
];

/* ===== Dados: detalhes dos projetos ===== */
const PROJ = {
  gooday: { tipo: "Projeto de estudo · Figma", t: "Gooday",
    p: ["Projeto de estudo de interfaces digitais desenvolvido no Figma. Representa minha transição do design gráfico para o design de interfaces, praticando organização visual, hierarquia de informações, usabilidade e prototipagem.","As telas abaixo são capturas reais do arquivo: visão geral das páginas, fluxo de login e cadastro, e tela inicial com criação de atividade."],
    h: ["Figma","UX/UI Design","Prototipagem","Hierarquia visual"],
    img: [["gooday-visao-geral","Visão geral do arquivo Gooday no Figma, com fluxos de telas conectados"],["gooday-login","Telas de login e cadastro do Gooday"],["gooday-home","Tela inicial e fluxo de criação de atividade do Gooday"]] },
  tsd: { tipo: "Extensão universitária · UNIT · 2026 · trabalho coletivo", t: "Tecnologia sem Drama",
    p: ["Projeto acadêmico em grupo sobre o uso de ferramentas gratuitas de IA e tecnologias digitais por pequenos empreendedores. O grupo pesquisou cinco empreendedores, identificou dificuldades operacionais e elaborou, de forma colaborativa, um material educativo de cerca de 20 páginas.","Temas abordados: atendimento ao cliente, divulgação, pedidos, estoque e finanças, elaboração de textos, engenharia de prompts, validação de respostas de IA, limitações, segurança e supervisão humana."],
    h: ["ChatGPT","Google Gemini","Trello","Google Planilhas","WhatsApp Business","Pesquisa","Trabalho em equipe"], nota: "A imagem do cartão é uma ilustração representativa." },
  os: { tipo: "Experiência profissional · Gestão de processos", t: "Organização de ordens de serviço",
    p: ["No setor gráfico, identifiquei dificuldades na organização de pedidos, na comunicação entre vendedores e produção e no acompanhamento das ordens de serviço.","Contribuí para um fluxo em plataforma de gestão visual, semelhante ao Kanban, com as etapas entrada, orçamento, produção, finalização e entrega. Também incentivei a padronização de número da OS, medidas, prazos, arquivos de referência e editáveis, e statusEl. Minha atuação foi identificar problemas, propor melhorias e orientar os envolvidos. Não se trata de um software desenvolvido por mim."],
    h: ["Kanban","Organização de informações","Comunicação entre setores","Melhoria de processos"], nota: "A imagem do cartão é uma ilustração representativa." },
  infra: { tipo: "Experiência profissional · Tecnologia da Informação", t: "Infraestrutura e suporte técnico",
    p: ["Atividades de suporte realizadas junto à produção gráfica e em serviços autônomos: escolha de componentes compatíveis, montagem de computadores, instalação e configuração de sistemas, drivers e softwares, configuração de contas, organização de arquivos em nuvem, suporte remoto e resolução de problemas de software.","Também estudo máquinas virtuais e Linux, e orientei colegas no uso do ChatGPT para textos, mensagens e conteúdos visuais."],
    h: ["Hardware","Windows","Suporte remoto","Troubleshooting","Nuvem","IA aplicada ao trabalho"], nota: "A imagem do cartão é uma ilustração representativa." }
};

/* ===== Skills: montagem no DOM ===== */
const grupos = document.getElementById("grupos");
SKILLS.forEach(g => {
  const sec = document.createElement("div");
  sec.className = "grupo";
  const lis = g.dev
    ? g.dev.map(n => `<li>${n}</li>`).join("")
    : g.i.map(([n, v]) => `<li>${n}<span class="m n${v}" role="img" aria-label="Nível: ${NIVEIS[v]}"></span></li>`).join("");
  sec.innerHTML = `<h3>${g.t}</h3><ul class="${g.dev ? "dev" : ""}">${lis}</ul>`;
  grupos.appendChild(sec);
});

/* ===== Menu responsivo e item ativo ===== */
const btnMenu = document.querySelector(".menu-btn"), menu = document.getElementById("menu");
btnMenu.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  btnMenu.setAttribute("aria-expanded", aberto);
});
menu.addEventListener("click", e => { if (e.target.tagName === "A") { menu.classList.remove("aberto"); btnMenu.setAttribute("aria-expanded", false); } });
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) menu.querySelectorAll("a").forEach(a => a.classList.toggle("ativo", a.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => io.observe(s));
}

/* ===== Carrossel ===== */
const trilho = document.getElementById("trilho");
const passo = () => trilho.querySelector(".card").offsetWidth + 20;
document.getElementById("ant").onclick = () => trilho.scrollBy({ left: -passo(), behavior: "smooth" });
document.getElementById("prox").onclick = () => trilho.scrollBy({ left: passo(), behavior: "smooth" });

/* ===== Detalhes do projeto (dialog) ===== */
const dlg = document.getElementById("dlg"), conteudo = document.getElementById("dlg-c");
let gatilho = null;
document.querySelectorAll(".mais").forEach(b => b.addEventListener("click", () => {
  const d = PROJ[b.dataset.p]; gatilho = b;
  conteudo.innerHTML = `<p class="tipo">${d.tipo}</p><h3 id="dlg-t">${d.t}</h3>`
    + d.p.map(x => `<p>${x}</p>`).join("")
    + (d.img ? `<div class="gal">${d.img.map(([f, a]) => `<img src="imagens/${f}.webp" alt="${a}" loading="lazy">`).join("")}</div>` : "")
    + `<h4>Habilidades e ferramentas</h4><p class="tags" style="margin:0">${d.h.map(x => `<span>${x}</span>`).join("")}</p>`
    + (d.nota ? `<p style="font-size:.85rem;margin-top:18px">${d.nota}</p>` : "");
  dlg.showModal();
}));
document.getElementById("fechar").onclick = () => dlg.close();
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("close", () => gatilho && gatilho.focus());

/* ===== Formulário: validação e envio ===== */
const form = document.getElementById("form"), statusEl = document.getElementById("status"), enviar = document.getElementById("enviar");
const regraEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validar(campo) {
  const v = campo.value.trim(); let erro = "";
  if (!v) erro = campo.id === "nome" ? "Informe seu nome." : campo.id === "email" ? "Informe seu e-mail." : "Escreva sua mensagem.";
  else if (campo.id === "nome" && v.length < 2) erro = "O nome precisa ter ao menos 2 letras.";
  else if (campo.id === "email" && !regraEmail.test(v)) erro = "Use um e-mail válido, como nome@exemplo.com.";
  else if (campo.id === "msg" && v.length < 10) erro = "A mensagem precisa ter ao menos 10 caracteres.";
  document.getElementById("e-" + campo.id).textContent = erro;
  campo.setAttribute("aria-invalid", erro ? "true" : "false");
  return !erro;
}
const campos = [...form.querySelectorAll("#nome,#email,#msg")];
campos.forEach(c => c.addEventListener("blur", () => validar(c)));

form.addEventListener("submit", async e => {
  e.preventDefault();
  statusEl.className = ""; statusEl.textContent = "";
  const invalidos = campos.filter(c => !validar(c));
  if (invalidos.length) { invalidos[0].focus(); return; }
  if (form.elements._honey.value) return; // anti-spam simples
  enviar.disabled = true; enviar.textContent = "Enviando…";
  try {
    const r = await fetch("https://formsubmit.co/ajax/" + CONFIG.emailDestino, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name: document.getElementById("nome").value.trim(), email: document.getElementById("email").value.trim(), message: document.getElementById("msg").value.trim(), _subject: "Mensagem do portfólio" })
    });
    const d = await r.json();
    if (r.ok && (d.success === true || d.success === "true")) {
      statusEl.className = "ok"; statusEl.textContent = "Mensagem enviada. Obrigado pelo contato!"; form.reset();
    } else throw new Error(d.message || "Falha no serviço de envio.");
  } catch (err) {
    statusEl.className = "falha";
    statusEl.textContent = "Não foi possível enviar a mensagem agora. Verifique sua conexão e tente novamente.";
  } finally { enviar.disabled = false; enviar.textContent = "Enviar mensagem"; }
});
