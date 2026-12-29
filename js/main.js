const WHATSAPP = "5584987801966"; // país + DDD + número

const zap = texto => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
document.querySelectorAll("[data-zap]").forEach(a => {
  a.href = zap(a.dataset.zap); a.target = "_blank"; a.rel = "noopener";
});

// Menu no celular
const botaoMenu = document.querySelector(".menu-botao"), menu = document.getElementById("menu");
const abrirMenu = sim => {
  menu.classList.toggle("aberto", sim);
  botaoMenu.setAttribute("aria-expanded", sim);
  botaoMenu.textContent = sim ? "Fechar" : "Menu";
};
botaoMenu.addEventListener("click", () => abrirMenu(!menu.classList.contains("aberto")));
menu.addEventListener("click", e => { if (e.target.closest("a")) abrirMenu(false); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menu.classList.contains("aberto")) { abrirMenu(false); botaoMenu.focus(); }
});

// Trabalhos
const el = (tag, props = {}, ...filhos) => {
  const n = Object.assign(document.createElement(tag), props); n.append(...filhos); return n;
};
const galeria = document.getElementById("galeria");
const cores = ["#FAEFEB", "#32C7DD", "#B2B2B2", "#32C7DD", "#B2B2B2", "#FAEFEB"], alturas = ["4/5", "4/3", "1/1", "1/1", "4/5", "4/3"];
PROJETOS.forEach((p, i) => {
  if (!p.imagem && !MOSTRAR_ESPACOS) return;
  const fig = el("figure", { className: "projeto" });
  if (p.imagem) {
    const corpo = [
      el("img", { src: p.imagem, alt: `${p.cliente}: ${p.feito}`, loading: "lazy" }),
      el("figcaption", {}, el("b", { textContent: p.cliente }), p.ramo ? el("i", { textContent: p.ramo }) : "", p.feito)
    ];
    if (p.link) fig.append(el("a", { href: p.link, ...(p.link.startsWith("http") ? { target: "_blank", rel: "noopener" } : {}) }, ...corpo));
    else fig.append(...corpo);
  } else {
    const vaga = el("div", { className: "vaga" }, el("p", {}, p.cliente, el("small", { textContent: "Espaço para a sua imagem" })));
    vaga.style.background = cores[i % 6]; vaga.style.aspectRatio = alturas[i % 6];
    fig.append(vaga);
  }
  galeria.append(fig);
});

// Rabiscos que se desenham quando aparecem
const riscos = document.querySelectorAll(".risco, .icone");
if ("IntersectionObserver" in window) {
  const olho = new IntersectionObserver(vistos => vistos.forEach(v => {
    if (v.isIntersecting) { v.target.classList.add("visto"); olho.unobserve(v.target); }
  }), { threshold: .25 });
  riscos.forEach(r => olho.observe(r));
} else riscos.forEach(r => r.classList.add("visto"));

// Anos de experiência: conta de 1 a 9 e recomeça
const numero = document.querySelector(".anos-numero"), calmo = matchMedia("(prefers-reduced-motion: reduce)");
let ano = 9, relogio, animado = true, anosNaTela = false;
const contar = () => {
  ano = ano % 9 + 1;
  numero.textContent = ano;
  relogio = setTimeout(contar, ano === 9 ? 2800 : 480);
};
const ligarAnos = () => {
  clearTimeout(relogio);
  if (animado && anosNaTela && !calmo.matches) relogio = setTimeout(contar, 900);
  else numero.textContent = ano = 9;
};
if ("IntersectionObserver" in window)
  new IntersectionObserver(([v]) => { anosNaTela = v.isIntersecting; ligarAnos(); }, { threshold: .3 }).observe(document.querySelector(".anos"));

const pausar = document.getElementById("pausar");
pausar.addEventListener("click", () => {
  animado = !animado;
  document.documentElement.classList.toggle("parado", !animado);
  pausar.textContent = animado ? "Pausar animações" : "Ligar animações";
  ligarAnos();
});

// Depoimentos
const quadro = document.getElementById("depoimento"), passar = document.getElementById("passar");
let qual = 0;
const mostrarDepoimento = () => {
  const d = DEPOIMENTOS[qual];
  quadro.replaceChildren(el("blockquote", { textContent: `“${d.texto}”` }), el("figcaption", {}, el("b", { textContent: d.nome }), d.negocio ? `, ${d.negocio}` : ""));
};
if (DEPOIMENTOS.length) mostrarDepoimento();
passar.hidden = DEPOIMENTOS.length < 2;
passar.addEventListener("click", e => {
  const passo = Number(e.target.dataset.passo);
  if (passo) { qual = (qual + passo + DEPOIMENTOS.length) % DEPOIMENTOS.length; mostrarDepoimento(); }
});

// Formulário
const form = document.getElementById("formulario"), aviso = document.getElementById("aviso");
form.noValidate = true;
const zapCampo = document.getElementById("whatsapp"), emailCampo = document.getElementById("email");
// Basta um contato: WhatsApp ou e-mail
const problema = campo => {
  const valor = campo.value.trim();
  if (campo === zapCampo) {
    if (!valor && !emailCampo.value.trim()) return "Deixe seu WhatsApp ou seu e-mail para eu responder.";
    const digitos = valor.replace(/\D/g, "").length;
    return valor && (digitos < 10 || digitos > 15) ? campo.dataset.erro : "";
  }
  return campo.checkValidity() && (!campo.required || valor) ? "" : campo.dataset.erro;
};
const conferir = campo => {
  const caixa = campo.parentElement; let erro = caixa.querySelector(".erro");
  const texto = problema(campo), dica = campo.closest("form").querySelector("#dica-contato");
  const base = campo === zapCampo || campo === emailCampo ? dica.id : "";
  if (!texto) {
    erro?.remove(); campo.removeAttribute("aria-invalid");
    if (base) campo.setAttribute("aria-describedby", base); else campo.removeAttribute("aria-describedby");
    return true;
  }
  if (!erro) { erro = el("span", { className: "erro", id: `erro-${campo.id}` }); caixa.append(erro); }
  erro.textContent = texto;
  campo.setAttribute("aria-invalid", "true"); campo.setAttribute("aria-describedby", `${erro.id} ${base}`.trim());
  return false;
};
const campos = [...form.querySelectorAll(".campo input, .campo textarea")];
campos.forEach(c => c.addEventListener("input", () => {
  if (c.hasAttribute("aria-invalid")) conferir(c);
  if (c === emailCampo && zapCampo.hasAttribute("aria-invalid")) conferir(zapCampo);
}));

form.addEventListener("submit", async e => {
  e.preventDefault();
  aviso.replaceChildren();
  const ruins = campos.filter(c => !conferir(c));
  if (ruins.length) { ruins[0].focus(); return; }

  const botao = form.querySelector("button"), dados = Object.fromEntries([...new FormData(form)].filter(([, v]) => v.trim()));
  if (dados._honey) return;
  botao.disabled = true; botao.textContent = "Enviando...";
  try {
    const r = await fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(dados)
    });
    const resposta = await r.json();
    if (!r.ok || String(resposta.success) !== "true") throw new Error(resposta.message);
    form.reset();
    aviso.append(el("b", { textContent: "Mensagem enviada." }), el("p", { textContent: `Obrigada, ${dados.nome}. Vou responder ${dados.whatsapp ? `no WhatsApp ${dados.whatsapp}` : `em ${dados.email}`}.` }));
  } catch {
    const texto = `Oi, Bruna! Sou ${dados.nome} (${[dados.email, dados.whatsapp].filter(Boolean).join(", ")}).\n\n${dados.mensagem}`;
    aviso.append(
      el("b", { textContent: "A mensagem não foi enviada." }),
      el("p", { textContent: "O serviço de envio não respondeu. Seu texto continua aqui: tente de novo ou mande pelo WhatsApp." }),
      el("a", { className: "botao", href: zap(texto), target: "_blank", rel: "noopener", textContent: "Mandar pelo WhatsApp" })
    );
  }
  botao.disabled = false; botao.textContent = "Enviar mensagem";
  aviso.focus();
});

// Botão "Topo": aparece depois de descer a página
const subir = document.querySelector(".subir");
const verSubir = () => { subir.hidden = scrollY < 900; };
addEventListener("scroll", verSubir, { passive: true });
verSubir();
