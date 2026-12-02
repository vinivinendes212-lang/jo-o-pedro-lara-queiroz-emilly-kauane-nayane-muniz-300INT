const CHAVE_ELETIVAS = "domUngarelli_eletivas";
const CHAVE_INSCRICOES = "domUngarelli_inscricoes";

const exemplos = [
  {id:"ex1",nome:"Robótica Criativa",professor:"Professor(a) responsável",descricao:"Aprenda a criar projetos e soluções usando criatividade, tecnologia e programação.",vagas:25},
  {id:"ex2",nome:"Arte e Criatividade",professor:"Professor(a) responsável",descricao:"Explore diferentes formas de expressão artística, desenho, pintura e produção criativa.",vagas:30},
  {id:"ex3",nome:"Educação Financeira",professor:"Professor(a) responsável",descricao:"Aprenda a organizar seu dinheiro, planejar objetivos e tomar decisões financeiras.",vagas:20}
];
let eletivas = JSON.parse(localStorage.getItem(CHAVE_ELETIVAS)) || exemplos;
let inscricoes = JSON.parse(localStorage.getItem(CHAVE_INSCRICOES)) || [];
let eletivaSelecionada = null;

const $ = id => document.getElementById(id);
const salvar = () => {
  localStorage.setItem(CHAVE_ELETIVAS, JSON.stringify(eletivas));
  localStorage.setItem(CHAVE_INSCRICOES, JSON.stringify(inscricoes));
};
const quantidade = id => inscricoes.filter(i => i.eletivaId === id).length;

function renderizar() {
  const termo = $("busca").value.toLowerCase();
  const filtradas = eletivas.filter(e => (e.nome + " " + e.professor + " " + e.descricao).toLowerCase().includes(termo));
  $("contador").textContent = `${eletivas.length} eletiva(s)`;
  $("lista-eletivas").innerHTML = filtradas.length ? filtradas.map(e => {
    const restantes = Math.max(0, Number(e.vagas) - quantidade(e.id));
    return `<article class="eletiva-card">
      <div class="card-topo"><div class="icone-card">✦</div><span class="vagas">${restantes} vaga(s)</span></div>
      <h3>${escapar(e.nome)}</h3><p>${escapar(e.descricao)}</p>
      <div class="professor">Professor: ${escapar(e.professor)}</div>
      <button class="botao primario" onclick="abrirInscricao('${e.id}')" ${restantes === 0 ? "disabled" : ""}>${restantes === 0 ? "Vagas esgotadas" : "Quero me inscrever"}</button>
    </article>`;
  }).join("") : '<div class="vazio">Nenhuma eletiva encontrada.</div>';

  $("lista-inscricoes").innerHTML = inscricoes.length ? inscricoes.map(i => `
    <div class="inscricao-linha"><div><strong>${escapar(i.aluno)} — ${escapar(i.eletivaNome)}</strong><span>Turma: ${escapar(i.turma)}</span></div><span>Inscrição realizada</span></div>`).join("") : '<div class="vazio">Você ainda não possui inscrições neste dispositivo.</div>';

  $("gerenciar-lista").innerHTML = eletivas.length ? eletivas.map(e => `
    <div class="gerenciar-item"><div><h4>${escapar(e.nome)}</h4><p>${escapar(e.professor)} · ${quantidade(e.id)}/${e.vagas} inscrições</p></div>
    <div class="acoes-item"><button class="mini-btn" onclick="editarEletiva('${e.id}')">Editar</button><button class="mini-btn excluir" onclick="excluirEletiva('${e.id}')">Excluir</button></div></div>`).join("") : '<div class="vazio">Nenhuma eletiva cadastrada.</div>';
  $("total-eletivas").textContent = eletivas.length;
  $("total-inscricoes").textContent = inscricoes.length;
}
function escapar(valor) {
  return String(valor).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function abrirInscricao(id) {
  const e = eletivas.find(item => item.id === id);
  if (!e) return;
  eletivaSelecionada = e;
  $("modal-eletiva-id").value = id;
  $("modal-titulo").textContent = e.nome;
  $("modal-descricao").textContent = e.descricao;
  $("modal-inscricao").showModal();
}
function editarEletiva(id) {
  const e = eletivas.find(item => item.id === id);
  if (!e) return;
  $("eletiva-id").value = e.id;
  $("nome-eletiva").value = e.nome;
  $("professor-eletiva").value = e.professor;
  $("descricao-eletiva").value = e.descricao;
  $("vagas-eletiva").value = e.vagas;
  $("titulo-form").textContent = "Editar eletiva";
  $("salvar-btn").textContent = "Salvar alterações";
  $("cancelar-edicao").classList.remove("escondido");
  $("nome-eletiva").focus();
  window.scrollTo({top:0,behavior:"smooth"});
}
function limparFormulario() {
  $("form-eletiva").reset();
  $("eletiva-id").value = "";
  $("titulo-form").textContent = "Cadastrar nova eletiva";
  $("salvar-btn").textContent = "Cadastrar eletiva";
  $("cancelar-edicao").classList.add("escondido");
}
function excluirEletiva(id) {
  const e = eletivas.find(item => item.id === id);
  if (!e) return;
  if (!confirm(`Deseja excluir a eletiva "${e.nome}"? As inscrições vinculadas também serão removidas.`)) return;
  eletivas = eletivas.filter(item => item.id !== id);
  inscricoes = inscricoes.filter(item => item.eletivaId !== id);
  salvar(); renderizar();
}

document.querySelectorAll(".nav-btn").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("ativo", b === btn));
  $("tela-aluno").classList.toggle("escondido", btn.dataset.tela !== "aluno");
  $("tela-professor").classList.toggle("escondido", btn.dataset.tela !== "professor");
}));
$("busca").addEventListener("input", renderizar);
$("form-eletiva").addEventListener("submit", event => {
  event.preventDefault();
  const id = $("eletiva-id").value;
  const dados = {id: id || "el" + Date.now(),nome:$("nome-eletiva").value.trim(),professor:$("professor-eletiva").value.trim(),descricao:$("descricao-eletiva").value.trim(),vagas:Number($("vagas-eletiva").value)};
  if (!dados.nome || !dados.professor || !dados.descricao || dados.vagas < 1) return;
  if (id) {
    const index = eletivas.findIndex(e => e.id === id);
    if (index >= 0) eletivas[index] = dados;
  } else eletivas.push(dados);
  salvar(); limparFormulario(); renderizar();
  alert(id ? "Eletiva atualizada com sucesso!" : "Eletiva cadastrada com sucesso!");
});
$("cancelar-edicao").addEventListener("click", limparFormulario);
$("form-inscricao").addEventListener("submit", event => {
  event.preventDefault();
  const id = $("modal-eletiva-id").value;
  const e = eletivas.find(item => item.id === id);
  const aluno = $("aluno-nome").value.trim();
  const turma = $("aluno-turma").value.trim();
  if (!e || !aluno || !turma) return;
  if (inscricoes.some(i => i.eletivaId === id && i.aluno.toLowerCase() === aluno.toLowerCase() && i.turma.toLowerCase() === turma.toLowerCase())) {
    alert("Este aluno já está inscrito nesta eletiva."); return;
  }
  if (quantidade(id) >= Number(e.vagas)) { alert("Não há vagas disponíveis."); return; }
  inscricoes.push({id:"in" + Date.now(),eletivaId:id,eletivaNome:e.nome,aluno,turma});
  salvar(); $("form-inscricao").reset(); $("modal-inscricao").close(); renderizar();
  alert("Inscrição realizada com sucesso!");
});
$("fechar-modal").addEventListener("click", () => $("modal-inscricao").close());
renderizar();
