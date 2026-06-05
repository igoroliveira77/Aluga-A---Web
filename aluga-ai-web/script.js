function iniciarMenuResponsivo() {
  var botaoMenu = document.getElementById("menu-toggle");
  var listaMenu = document.querySelector(".listaCabecalho");

  if (!botaoMenu || !listaMenu) return; // só existe no index.html

  // Evento: clique no botão abre/fecha o menu
  botaoMenu.addEventListener("click", function () {
    listaMenu.classList.toggle("menu-aberto");
  });
}

function iniciarModoEscuro() {
  var botaoTema = document.getElementById("btn-tema");

  if (!botaoTema) return;

  botaoTema.addEventListener("click", function () {
    document.body.classList.toggle("modo-escuro");

    if (document.body.classList.contains("modo-escuro")) {
      botaoTema.innerHTML = "☀️ Modo Claro";
    } else {
      botaoTema.innerHTML = "🌙 Modo Escuro";
    }
  });
}

function iniciarBuscaProdutos() {
  var campoBusca = document.querySelector(".input-container input");
  var botaoBusca = document.querySelector(".input-buscar");
  var contadorEl = document.getElementById("contador-produtos");

  if (!campoBusca) return;

  function filtrarProdutos() {
    var termoBusca = campoBusca.value.toLowerCase().trim();
    var todosProdutos = document.querySelectorAll(".conteudop");
    var visiveis = 0;

    todosProdutos.forEach(function (card) {
      var nomeProduto = card.querySelector(".info-produto h1").textContent.toLowerCase();

      if (nomeProduto.includes(termoBusca)) {
        card.style.display = "block"; 
        visiveis++;
      } else {
        card.style.display = "none"; 
      }
    });

    if (contadorEl) {
      contadorEl.textContent = visiveis + " produto(s) encontrado(s)";
    }

    var avisoEl = document.getElementById("aviso-sem-produto");
    if (avisoEl) {
      avisoEl.style.display = visiveis === 0 ? "block" : "none";
    }
  }

  campoBusca.addEventListener("input", filtrarProdutos);

  if (botaoBusca) {
    botaoBusca.addEventListener("click", filtrarProdutos);
  }
}

var categorias = {
  todos:        [],  
  construcao:   ["Macaco Hidráulico", "Betoneira", "Furadeira"],
  festas:       ["Kit Festa", "Tenda", "Karaokê", "Mesa de Som",
                 "Cadeiras para Evento", "Kit Refletor LED"],
  eletronicos:  ["Freezer", "Telescópio", "Câmera Profissional",
                 "Ventilador Industrial"],
  transporte:   ["Reboque"],
  saude:        ["Maca Hospitalar"],
  limpeza:      ["Lavadora de Pressão"]
};

function iniciarFiltroCategorias() {
  var botoesFiltro = document.querySelectorAll(".botao-filtro");
  var contadorEl   = document.getElementById("contador-produtos");

  if (botoesFiltro.length === 0) return;

  botoesFiltro.forEach(function (botao) {
    botao.addEventListener("click", function () {
      botoesFiltro.forEach(function (b) { b.classList.remove("filtro-ativo"); });
      botao.classList.add("filtro-ativo");

      var categoriaSelecionada = botao.getAttribute("data-categoria");
      var todosProdutos = document.querySelectorAll(".conteudop");
      var visiveis = 0;

      todosProdutos.forEach(function (card) {
        var nomeProduto = card.querySelector(".info-produto h1").textContent.trim();

        if (
          categoriaSelecionada === "todos" ||
          categorias[categoriaSelecionada].includes(nomeProduto)
        ) {
          card.style.display = "block";
          visiveis++;
        } else {
          card.style.display = "none";
        }
      });

      if (contadorEl) {
        contadorEl.textContent = visiveis + " produto(s) encontrado(s)";
      }
    });
  });
}


function iniciarFavoritos() {
  var botoesCoracoes = document.querySelectorAll(".btn-favorito");

  botoesCoracoes.forEach(function (botao) {
    botao.addEventListener("click", function (evento) {
      evento.preventDefault();
      evento.stopPropagation();

      botao.classList.toggle("favoritado");

      if (botao.classList.contains("favoritado")) {
        botao.innerHTML = "❤️";
        botao.title = "Remover dos favoritos";
      } else {
        botao.innerHTML = "🤍";
        botao.title = "Adicionar aos favoritos";
      }
    });
  });
}

function iniciarModal() {
  var modal       = document.getElementById("modal-produto");
  var modalNome   = document.getElementById("modal-nome");
  var modalPreco  = document.getElementById("modal-preco");
  var modalLocal  = document.getElementById("modal-local");
  var modalImagem = document.getElementById("modal-imagem");
  var btnFechar   = document.getElementById("modal-fechar");

  if (!modal) return;

  function abrirModal(nome, preco, local, imagemSrc) {
    modalNome.textContent  = nome;
    modalPreco.textContent = preco;
    modalLocal.textContent = "📍 " + local;
    if (modalImagem) {
      modalImagem.src = imagemSrc;
      modalImagem.alt = nome;
    }
    modal.style.display = "flex"; 
  }

  function fecharModal() {
    modal.style.display = "none";
  }

  var botoesDetalhes = document.querySelectorAll(".btn-detalhes");
  botoesDetalhes.forEach(function (botao) {
    botao.addEventListener("click", function (evento) {
      evento.preventDefault();
      evento.stopPropagation();

      var card   = botao.closest(".conteudop");
      var nome   = card.querySelector(".info-produto h1").textContent;
      var preco  = card.querySelector(".info-produto h2").textContent;
      var local  = card.querySelector(".info-produto p").textContent;
      var img    = card.querySelector(".imagem-produto img").src;

      abrirModal(nome, preco, local, img);
    });
  });

  if (btnFechar) {
    btnFechar.addEventListener("click", fecharModal);
  }

  modal.addEventListener("click", function (evento) {
    if (evento.target === modal) {
      fecharModal();
    }
  });
}

function iniciarContador() {
  var contadorEl   = document.getElementById("contador-produtos");
  var todosProdutos = document.querySelectorAll(".conteudop");

  if (!contadorEl) return;

  contadorEl.textContent = todosProdutos.length + " produto(s) disponível(is)";
}

function iniciarValidacaoCadastro() {
  var formulario = document.querySelector(".cadastro-container form");

  if (!formulario) return;

  formulario.removeAttribute("action");

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault(); 

    var email        = document.getElementById("email").value.trim();
    var usuario      = document.getElementById("usuário").value.trim();
    var telefone     = document.getElementById("telefone").value.trim();
    var senha        = document.getElementById("senha").value;
    var repetirSenha = document.getElementById("repetir_senha").value;
    var mensagemEl   = document.getElementById("mensagem-cadastro");

    if (email === "" || usuario === "" || telefone === "" || senha === "") {
      exibirMensagem(mensagemEl, "❌ Preencha todos os campos!", "erro");
      return;
    }

    if (senha.length < 6) {
      exibirMensagem(mensagemEl, "❌ A senha deve ter pelo menos 6 caracteres.", "erro");
      return;
    }

    if (senha !== repetirSenha) {
      exibirMensagem(mensagemEl, "❌ As senhas não coincidem!", "erro");
      return;
    }

    exibirMensagem(mensagemEl, "✅ Cadastro realizado com sucesso!", "sucesso");

    setTimeout(function () {
      window.location.href = "TelaLogin.html";
    }, 2000);
  });
}

function iniciarValidacaoLogin() {
  var formulario = document.querySelector(".login-container form");

  if (!formulario) return;

  formulario.removeAttribute("action");

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    var email    = document.getElementById("email").value.trim();
    var senha    = document.getElementById("senha").value;
    var mensagemEl = document.getElementById("mensagem-login");

    if (email === "" || senha === "") {
      exibirMensagem(mensagemEl, "❌ Preencha e-mail e senha.", "erro");
      return;
    }

    exibirMensagem(mensagemEl, "✅ Login realizado! Redirecionando...", "sucesso");

    setTimeout(function () {
      window.location.href = "index.html";
    }, 2000);
  });
}

function exibirMensagem(elemento, texto, tipo) {
  if (!elemento) return;

  elemento.textContent = texto;
  elemento.className   = "mensagem " + tipo; 
  elemento.style.display = "block";

  setTimeout(function () {
    elemento.style.display = "none";
  }, 4000);
}

function iniciarCarrossel() {
  var cards = document.querySelectorAll(".carrossel-imgs .card");

  if (cards.length === 0) return;

  var indiceAtivo = cards.length - 1; 

  var posicoes = [
    { left: "60px",  zIndex: 1, rotate: "-8deg"  },
    { left: "200px", zIndex: 2, rotate: "-3deg"   },
    { left: "340px", zIndex: 3, rotate:  "3deg"  },
    { left: "480px", zIndex: 4, rotate:  "8deg"  }
  ];

  function avancarCarrossel() {
    cards.forEach(function (card, i) {
      var novaPosicao = (i + indiceAtivo) % cards.length;
      var pos = posicoes[novaPosicao];
      card.style.left    = pos.left;
      card.style.zIndex  = pos.zIndex;
      card.style.transform = "rotate(" + pos.rotate + ")";
    });
    indiceAtivo = (indiceAtivo + 1) % cards.length;
  }

  setInterval(avancarCarrossel, 2500);
}

document.addEventListener("DOMContentLoaded", function () {
  iniciarMenuResponsivo();
  iniciarModoEscuro();
  iniciarBuscaProdutos();
  iniciarFiltroCategorias();
  iniciarFavoritos();
  iniciarModal();
  iniciarContador();
  iniciarCarrossel();
  iniciarValidacaoCadastro();
  iniciarValidacaoLogin();
});
