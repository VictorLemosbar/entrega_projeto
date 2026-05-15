const pages = {
  "/home": `
    <div class="container">
      <h1>Painel Principal</h1>
      <p>Selecione uma categoria acima para gerenciar os cadastros do Pet Vida.</p>
    </div>`,

  "/clientes": `
    <div class="container">
      <h1>Cadastro de Clientes</h1>
      <form id="form-clientes">
        <input type="text" name="nome" placeholder="Nome" required>
        <input type="text" name="telefone" placeholder="Telefone" required>
        <input type="email" name="email" placeholder="E-mail" required>
        <button type="submit">Cadastrar</button>
      </form>
      <div class="box">
        <h2>Clientes cadastrados</h2>
        <table>
          <thead><tr><th>ID</th><th>Nome</th><th>Telefone</th><th>Email</th></tr></thead>
          <tbody id="tabela-clientes"></tbody>
        </table>
      </div>
    </div>`,

  "/pets": `
    <div class="container">
      <h1>Cadastro de Pets</h1>
      <form id="form-pets">
        <input type="text" name="nome_pet" placeholder="Nome do pet" required>
        <input type="text" name="tipo" placeholder="Tipo" required>
        <input type="text" name="raca" placeholder="Raça" required>
        <input type="number" name="idade" placeholder="Idade" required>
        <input type="number" name="cliente_responsavel" placeholder="ID do cliente" required>
        <button type="submit">Cadastrar</button>
      </form>
      <div class="box">
        <h2>Pets cadastrados</h2>
        <table>
          <thead><tr><th>ID</th><th>Nome</th><th>Tipo</th><th>Raça</th><th>Idade</th><th>Cliente</th></tr></thead>
          <tbody id="tabela-pets"></tbody>
        </table>
      </div>
    </div>`,

  "/servicos": `
    <div class="container">
      <h1>Atendimentos</h1>
      <form id="form-atendimentos">
        <input type="number" name="pet_id" placeholder="ID do pet" required>
        <input type="text" name="tipo_servico" placeholder="Tipo do serviço" required>
        <input type="date" name="data_atendimento" required>
        <input type="number" step="0.01" name="valor" placeholder="Valor" required>
        <button type="submit">Cadastrar</button>
      </form>
      <div class="box">
        <h2>Atendimentos cadastrados</h2>
        <table>
          <thead><tr><th>ID</th><th>Pet</th><th>Serviço</th><th>Data</th><th>Valor</th></tr></thead>
          <tbody id="tabela-atendimentos"></tbody>
        </table>
      </div>
    </div>`,

  "/fornecedores": `
    <div class="container">
      <h1>Fornecedores</h1>
      <form id="form-fornecedores">
        <input type="text" name="nome" placeholder="Nome" required>
        <input type="text" name="telefone" placeholder="Telefone" required>
        <input type="text" name="produto" placeholder="Produto" required>
        <button type="submit">Cadastrar</button>
      </form>
      <div class="box">
        <h2>Fornecedores cadastrados</h2>
        <table>
          <thead><tr><th>ID</th><th>Nome</th><th>Telefone</th><th>Produto</th></tr></thead>
          <tbody id="tabela-fornecedores"></tbody>
        </table>
      </div>
    </div>`,

  "/vendas": `
    <div class="container">
      <h1>Vendas</h1>
      <form id="form-vendas">
        <input type="number" name="cliente_id" placeholder="ID do cliente" required>
        <input type="number" step="0.01" name="valor_total" placeholder="Valor total" required>
        <input type="date" name="data_venda" required>
        <button type="submit">Cadastrar</button>
      </form>
      <div class="box">
        <h2>Vendas cadastradas</h2>
        <table>
          <thead><tr><th>ID</th><th>Cliente</th><th>Valor</th><th>Data</th></tr></thead>
          <tbody id="tabela-vendas"></tbody>
        </table>
      </div>
    </div>`,

  "/sobre": `<div class="container"><h1>Sobre</h1><p>Sistema Pet Vida v1.0</p></div>`,
  "/contato": `<div class="container"><h1>Contato</h1><p>Email: suporte@petvida.com</p></div>`
};


function navigate(path) {
  window.location.hash = path;
}


function carregarTabela(path) {
  const map = {
    "/clientes":     { url: "/clientes",     id: "tabela-clientes",     cols: c => `<tr><td>${c.id}</td><td>${c.nome}</td><td>${c.telefone||""}</td><td>${c.email||""}</td></tr>` },
    "/pets":         { url: "/pets",         id: "tabela-pets",         cols: p => `<tr><td>${p.id}</td><td>${p.nome_pet}</td><td>${p.tipo||""}</td><td>${p.raca||""}</td><td>${p.idade||""}</td><td>${p.cliente||""}</td></tr>` },
    "/servicos":     { url: "/atendimentos", id: "tabela-atendimentos", cols: a => `<tr><td>${a.id}</td><td>${a.nome_pet||""}</td><td>${a.tipo_servico||""}</td><td>${a.data_atendimento||""}</td><td>${a.valor||""}</td></tr>` },
    "/fornecedores": { url: "/fornecedores", id: "tabela-fornecedores", cols: f => `<tr><td>${f.id}</td><td>${f.nome}</td><td>${f.telefone||""}</td><td>${f.produto||""}</td></tr>` },
    "/vendas":       { url: "/vendas",       id: "tabela-vendas",       cols: v => `<tr><td>${v.id}</td><td>${v.nome||""}</td><td>${v.valor_total||""}</td><td>${v.data_venda||""}</td></tr>` },
  };

  const cfg = map[path];
  if (!cfg) return;

  fetch(cfg.url)
    .then(r => r.json())
    .then(lista => {
      const tbody = document.getElementById(cfg.id);
      if (tbody) tbody.innerHTML = lista.map(cfg.cols).join("");
    });
}


// Delegação global — captura submit de qualquer form dentro de #app
document.addEventListener("submit", function(e) {
  const form = e.target;
  if (!document.getElementById("app").contains(form)) return;
  e.preventDefault();

  const path = location.hash.replace("#", "") || "/home";
  const fd = new FormData(form);

  const payloads = {
    "form-clientes":     () => Object.fromEntries(fd),
    "form-pets":         () => ({
      nome_pet:            fd.get("nome_pet"),
      tipo:                fd.get("tipo"),
      raca:                fd.get("raca"),
      idade:               parseInt(fd.get("idade")),
      cliente_responsavel: parseInt(fd.get("cliente_responsavel"))
    }),
    "form-atendimentos": () => ({
      pet_id:           parseInt(fd.get("pet_id")),
      tipo_servico:     fd.get("tipo_servico"),
      data_atendimento: fd.get("data_atendimento"),
      valor:            parseFloat(fd.get("valor"))
    }),
    "form-fornecedores": () => Object.fromEntries(fd),
    "form-vendas":       () => ({
      cliente_id:  parseInt(fd.get("cliente_id")),
      valor_total: parseFloat(fd.get("valor_total")),
      data_venda:  fd.get("data_venda")
    }),
  };

  const urls = {
    "form-clientes":     "/clientes",
    "form-pets":         "/pets",
    "form-atendimentos": "/atendimentos",
    "form-fornecedores": "/fornecedores",
    "form-vendas":       "/vendas",
  };

  const builder = payloads[form.id];
  const url = urls[form.id];
  if (!builder || !url) return;

  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(builder())
  })
  .then(r => r.json())
  .then(() => {
    form.reset();
    carregarTabela(path);
  })
  .catch(err => console.error("Erro ao enviar:", err));
});


window.addEventListener("hashchange", () => {
  const path = location.hash.replace("#", "") || "/home";
  document.getElementById("app").innerHTML = pages[path] || "<h1>404</h1>";
  carregarTabela(path);
});


if (!window.location.hash) {
  navigate("/home");
} else {
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}