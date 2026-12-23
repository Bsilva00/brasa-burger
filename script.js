// ======================================================
// BRASA BURGER - CARRINHO E FINALIZAÇÃO
// ======================================================

// Altere este número para o WhatsApp real da hamburgueria.
// Use somente números: código do país + DDD + número.
const WHATSAPP_DA_HAMBURGUERIA = "5511968473637";

const produtos = {
    "brasa-classico": {
        nome: "Brasa Clássico",
        preco: 24.90,
        tipo: "hamburguer",
        emoji: "🍔"
    },
    "cheese-bacon": {
        nome: "Cheese Bacon",
        preco: 29.90,
        tipo: "hamburguer",
        emoji: "🍔"
    },
    "brasa-duplo": {
        nome: "Brasa Duplo",
        preco: 36.90,
        tipo: "hamburguer",
        emoji: "🍔"
    },
    "veggie-burger": {
        nome: "Veggie Burger",
        preco: 27.90,
        tipo: "hamburguer",
        emoji: "🍔"
    },
    "batata-frita": {
        nome: "Batata Frita",
        preco: 12.00,
        tipo: "batata",
        emoji: "🍟"
    },
    "batata-cheddar": {
        nome: "Batata Cheddar e Bacon",
        preco: 19.90,
        tipo: "porcao",
        emoji: "🍟"
    },
    "refrigerante": {
        nome: "Refrigerante Lata",
        preco: 6.00,
        tipo: "refri",
        emoji: "🥤"
    },
    "suco-natural": {
        nome: "Suco Natural",
        preco: 8.00,
        tipo: "suco",
        emoji: "🧃"
    },
    "frango-crispy": { nome: "Frango Crispy", preco: 26.90, tipo: "hamburguer", emoji: "🍔" },
    "costela-bbq": { nome: "Costela BBQ", preco: 34.90, tipo: "hamburguer", emoji: "🍔" },
    "gorgonzola": { nome: "Brasa Gorgonzola", preco: 33.90, tipo: "hamburguer", emoji: "🍔" },
    "picante": { nome: "Brasa Picante", preco: 31.90, tipo: "hamburguer", emoji: "🍔" },
    "onion-rings": { nome: "Onion Rings", preco: 16.90, tipo: "porcao", emoji: "🧅" },
    "polenta-frita": { nome: "Polenta Frita", preco: 14.00, tipo: "porcao", emoji: "🌽" },
    "mandioca-frita": { nome: "Mandioca Frita", preco: 15.00, tipo: "porcao", emoji: "🍠" },
    "nuggets": { nome: "Nuggets", preco: 17.90, tipo: "porcao", emoji: "🍗" },
    "coca": { nome: "Coca-Cola", preco: 6.00, tipo: "refri", emoji: "🥤", cor: "#d62828" },
    "coca-zero": { nome: "Coca-Cola Zero", preco: 6.00, tipo: "refri", emoji: "🥤", cor: "#222222" },
    "guarana": { nome: "Guaraná Antarctica", preco: 6.00, tipo: "refri", emoji: "🥤", cor: "#1b8a3a" },
    "fanta-laranja": { nome: "Fanta Laranja", preco: 6.00, tipo: "refri", emoji: "🥤", cor: "#f77f00" },
    "fanta-uva": { nome: "Fanta Uva", preco: 6.00, tipo: "refri", emoji: "🥤", cor: "#6a2c91" },
    "sprite": { nome: "Sprite", preco: 6.00, tipo: "refri", emoji: "🥤", cor: "#2bb673" },
    "suco-laranja": { nome: "Suco de Laranja", preco: 9.00, tipo: "suco", emoji: "🍊" },
    "suco-limao": { nome: "Limonada", preco: 9.00, tipo: "suco", emoji: "🍋" },
    "suco-abacaxi": { nome: "Abacaxi com Hortelã", preco: 9.00, tipo: "suco", emoji: "🍍" },
    "suco-maracuja": { nome: "Suco de Maracujá", preco: 9.00, tipo: "suco", emoji: "🧃" },
    "suco-morango": { nome: "Suco de Morango", preco: 9.00, tipo: "suco", emoji: "🍓" },
    "combo-classico": { nome: "Combo Clássico", preco: 39.90, tipo: "combo", emoji: "🍔" },
    "combo-bacon": { nome: "Combo Bacon", preco: 44.90, tipo: "combo", emoji: "🍔" },
    "combo-casal": { nome: "Combo Casal", preco: 79.90, tipo: "combo", emoji: "🍔" },
    "combo-familia": { nome: "Combo Família", preco: 139.90, tipo: "combo", emoji: "🍔" },
    "shake-chocolate": { nome: "Milk Shake de Chocolate", preco: 14.90, tipo: "shake", emoji: "🥤" },
    "shake-morango": { nome: "Milk Shake de Morango", preco: 14.90, tipo: "shake", emoji: "🍓" },
    "shake-ovomaltine": { nome: "Milk Shake de Ovomaltine", preco: 16.90, tipo: "shake", emoji: "🥤" },
    "shake-ninho": { nome: "Milk Shake de Ninho", preco: 16.90, tipo: "shake", emoji: "🥛" },
    "petit-gateau": { nome: "Petit Gâteau", preco: 18.90, tipo: "doce", emoji: "🍫" },
    "brownie": { nome: "Brownie com Sorvete", preco: 16.90, tipo: "doce", emoji: "🍨" },
    "pudim": { nome: "Pudim", preco: 10.00, tipo: "doce", emoji: "🍮" },
    "churros": { nome: "Mini Churros", preco: 14.00, tipo: "doce", emoji: "🥨" },
    "torta-limao": { nome: "Torta de Limão", preco: 12.00, tipo: "doce", emoji: "🍋" },
    "kids-burger": { nome: "Kids Burger", preco: 24.90, tipo: "kids", emoji: "🍔" },
    "kids-nuggets": { nome: "Kids Nuggets", preco: 22.90, tipo: "kids", emoji: "🍗" },
    "kids-doce": { nome: "Sorvete Kids", preco: 8.00, tipo: "kids", emoji: "🍦" },
    "combo-completo": { nome: "Combo Completo", preco: 59.90, tipo: "combo", emoji: "🍔" },
    "combo-sobremesa": { nome: "Combo com Sobremesa", preco: 54.90, tipo: "combo", emoji: "🍔" },
    "combo-shake": { nome: "Combo Milk Shake", preco: 52.90, tipo: "combo", emoji: "🍔" }
};

const adicionais = [
    { nome: "Bacon extra", preco: 4.00 },
    { nome: "Cheddar extra", preco: 3.50 },
    { nome: "Ovo", preco: 2.50 },
    { nome: "Cebola caramelizada", preco: 3.00 },
    { nome: "Hambúrguer extra 150g", preco: 9.00 }
];

// Só hambúrguer tem todos os adicionais; batata frita simples, só cheddar e bacon.
function adicionaisDoProduto(produtoId) {
    const tipo = produtos[produtoId]?.tipo;

    if (tipo === "hamburguer") return adicionais;
    if (tipo === "batata") {
        return adicionais.filter(a => ["Cheddar extra", "Bacon extra"].includes(a.nome));
    }
    return [];
}

const CHAVE_CARRINHO = "brasaBurgerCarrinho";

function carregarCarrinho() {
    try {
        const salvo = JSON.parse(localStorage.getItem(CHAVE_CARRINHO)) || [];

        // Limpa adicionais indevidos de carrinhos salvos antes desta versão.
        salvo.forEach(item => {
            const permitidos = adicionaisDoProduto(item.produtoId).map(a => a.nome);
            item.adicionais = item.adicionais.filter(nome => permitidos.includes(nome));
        });
        return salvo;
    } catch (erro) {
        return [];
    }
}

function salvarCarrinho(carrinho) {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
    atualizarContadores();
}

function formatarDinheiro(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function gerarIdItem() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

// Tamanhos por tipo de produto. O preço é calculado a partir do preço base.
function tamanhosDoProduto(id) {
    const { tipo, preco } = produtos[id];
    const arredondar = valor => Math.floor(valor) + 0.9;

    if (["batata", "porcao"].includes(tipo)) {
        return [
            { nome: "P", info: "serve 1 pessoa", preco },
            { nome: "M", info: "serve até 2 pessoas", preco: arredondar(preco * 1.4) },
            { nome: "G", info: "serve até 4 pessoas", preco: arredondar(preco * 1.9) }
        ];
    }
    if (tipo === "refri") {
        return [
            { nome: "Lata 350 ml", preco },
            { nome: "Garrafa 600 ml", preco: 8.5 },
            { nome: "Garrafa 2 L", preco: 14 }
        ];
    }
    if (tipo === "shake") {
        return [[300, 0], [400, 3], [500, 6]].map(([ml, extra]) =>
            ({ nome: `${ml} ml`, preco: preco + extra }));
    }
    if (tipo === "suco") {
        return [[300, 0], [400, 2], [500, 4], [700, 7]].map(([ml, extra]) =>
            ({ nome: `${ml} ml`, preco: preco + extra }));
    }
    return [];
}

const ACOMPANHAMENTOS = ["Batata frita", "Batata cheddar e bacon", "Onion rings", "Polenta frita", "Mandioca frita", "Nuggets"];
const REFRIS = ["Coca-Cola", "Coca-Cola Zero", "Guaraná", "Fanta Laranja", "Fanta Uva", "Sprite"];
const SUCOS = ["Laranja", "Limão", "Abacaxi com hortelã", "Maracujá", "Morango"];
const SHAKES = ["Chocolate", "Morango", "Ovomaltine", "Ninho"];
const LANCHES = ["Brasa Clássico", "Cheese Bacon", "Frango Crispy", "Veggie Burger"];
const SOBREMESAS = ["Petit Gâteau", "Brownie com sorvete", "Pudim", "Torta de limão"];

const acomp = ["Acompanhamento", ACOMPANHAMENTOS];
const refri = ["Refrigerante", REFRIS];
const suco = ["Sabor do suco", SUCOS];

const ESCOLHAS = {
    "combo-classico": [acomp, refri],
    "combo-bacon": [acomp, refri],
    "combo-casal": [acomp, ["Refrigerante 1", REFRIS], ["Refrigerante 2", REFRIS]],
    "combo-familia": [["Acompanhamento 1", ACOMPANHAMENTOS], ["Acompanhamento 2", ACOMPANHAMENTOS], refri],
    "combo-completo": [["Hambúrguer", LANCHES], acomp, suco, ["Sobremesa", SOBREMESAS]],
    "combo-sobremesa": [["Hambúrguer", LANCHES], acomp, refri, ["Sobremesa", SOBREMESAS]],
    "combo-shake": [["Hambúrguer", LANCHES], acomp, ["Sabor do milk shake", SHAKES]],
    "kids-burger": [suco],
    "kids-nuggets": [suco]
};

// Quanto cada opção soma ao preço do combo (o que não está aqui não soma).
const EXTRAS = {
    "Onion rings": 4, "Polenta frita": 2, "Mandioca frita": 3,
    "Batata cheddar e bacon": 7, "Nuggets": 5,
    "Cheese Bacon": 5, "Frango Crispy": 2, "Veggie Burger": 3,
    "Petit Gâteau": 6, "Brownie com sorvete": 4, "Torta de limão": 2,
    "Ovomaltine": 2, "Ninho": 2
};

function extraEscolhas(id) {
    return [...document.querySelectorAll(`select[data-escolha="${id}"]`)]
        .reduce((soma, s) => soma + (EXTRAS[s.value] || 0), 0);
}

function escolhasSelecionadas(id) {
    return [...document.querySelectorAll(`select[data-escolha="${id}"]`)]
        .map(s => `${s.dataset.rotulo}: ${s.value}`).join(" | ");
}

function adicionarProduto(id, irParaCarrinho = false) {
    const produto = produtos[id];

    if (!produto) {
        alert("Produto não encontrado.");
        return;
    }

    const carrinho = carregarCarrinho();
    const escolha = document.querySelector(`input[name="tamanho-${id}"]:checked`);
    const tamanho = tamanhosDoProduto(id)[escolha ? Number(escolha.value) : 0];
    const nome = tamanho ? `${produto.nome} (${tamanho.nome})` : produto.nome;
    const preco = (tamanho ? tamanho.preco : produto.preco) + extraEscolhas(id);

    // Produtos iguais, sem personalização, ficam na mesma linha do carrinho.
    const itemExistente = carrinho.find(item =>
        item.produtoId === id &&
        item.nome === nome &&
        (item.detalhes || "") === escolhasSelecionadas(id) &&
        item.adicionais.length === 0 &&
        (!item.observacao || item.observacao.trim() === "")
    );

    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({
            itemId: gerarIdItem(),
            produtoId: id,
            nome,
            preco,
            detalhes: escolhasSelecionadas(id),
            quantidade: 1,
            adicionais: [],
            observacao: ""
        });
    }

    salvarCarrinho(carrinho);

    if (irParaCarrinho) {
        window.location.href = "carrinho.html";
    } else {
        animarProdutoAteCarrinho(id);
    }
}

function animarProdutoAteCarrinho(id) {
    const botao = document.querySelector(
        `[data-add-product][data-id="${id}"]`
    );
    const carrinhoTopo = document.querySelector(".link-carrinho");

    if (!botao || !carrinhoTopo) return;

    const origem = botao.getBoundingClientRect();
    const destino = carrinhoTopo.getBoundingClientRect();
    const produto = produtos[id];
    const voador = document.createElement("span");

    voador.className = "animacao-carrinho";
    voador.setAttribute("aria-hidden", "true");

    if (produto.tipo === "refri") {
        const latinha = document.createElement("span");
        latinha.className = "latinha";
        latinha.style.setProperty("--cor", produto.cor || "#d62828");
        voador.append(latinha);
    } else {
        voador.textContent = produto.emoji;
    }

    const x = origem.left + origem.width / 2;
    const y = origem.top + origem.height / 2;
    voador.style.left = `${x}px`;
    voador.style.top = `${y}px`;
    document.body.append(voador);

    // Se o topo saiu da tela (celular), o item voa até a borda de cima.
    const dx = destino.left + destino.width / 2 - x;
    const dy = Math.max(destino.top + destino.height / 2, 20) - y;

    const voo = voador.animate([
        { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
        { transform: `translate(calc(-50% + ${dx / 2}px), calc(-50% + ${dy / 2 - 90}px)) scale(1.3) rotate(15deg)`, opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.4)`, opacity: 0.4 }
    ], { duration: 800, easing: "ease-in-out" });

    voo.onfinish = () => voador.remove();

    carrinhoTopo.classList.remove("carrinho-pulsando");
    void carrinhoTopo.offsetWidth;
    carrinhoTopo.classList.add("carrinho-pulsando");
}

function atualizarContadores() {
    const carrinho = carregarCarrinho();
    const quantidade = carrinho.reduce(
        (total, item) => total + item.quantidade,
        0
    );

    document.querySelectorAll(".contador-carrinho").forEach(contador => {
        contador.textContent = quantidade;
    });
}

const CUPONS = {
    BRASA10: { percentual: 0.10 },
    PRIMEIRA5: { valor: 5, minimo: 40 },
    DOCE15: { percentual: 0.15, tipos: ["doce", "shake"] }
};
const CHAVE_CUPOM = "brasaBurgerCupom";

function calcularDesconto(carrinho, total) {
    const cupom = CUPONS[localStorage.getItem(CHAVE_CUPOM)];
    if (!cupom || total < (cupom.minimo || 0)) return 0;
    if (cupom.valor) return cupom.valor;

    const base = cupom.tipos
        ? carrinho.filter(i => cupom.tipos.includes(produtos[i.produtoId]?.tipo))
            .reduce((soma, i) => soma + i.preco * i.quantidade, 0)
        : total;

    return Math.round(base * cupom.percentual * 100) / 100;
}

function calcularTotais(carrinho) {
    let subtotal = 0;
    let totalAdicionais = 0;

    carrinho.forEach(item => {
        subtotal += item.preco * item.quantidade;

        const precoAdicionais = item.adicionais.reduce(
            (total, adicionalNome) => {
                const adicional = adicionais.find(
                    opcao => opcao.nome === adicionalNome
                );

                return total + (adicional ? adicional.preco : 0);
            },
            0
        );

        totalAdicionais += precoAdicionais * item.quantidade;
    });

    return {
        subtotal,
        totalAdicionais,
        desconto: calcularDesconto(carrinho, subtotal + totalAdicionais),
        total: subtotal + totalAdicionais - calcularDesconto(carrinho, subtotal + totalAdicionais)
    };
}

function alterarQuantidade(itemId, alteracao) {
    const carrinho = carregarCarrinho();
    const item = carrinho.find(produto => produto.itemId === itemId);

    if (!item) return;

    item.quantidade += alteracao;

    const carrinhoAtualizado = carrinho.filter(
        produto => produto.quantidade > 0
    );

    salvarCarrinho(carrinhoAtualizado);
    renderizarCarrinho();
}

function removerItem(itemId) {
    const carrinho = carregarCarrinho().filter(
        item => item.itemId !== itemId
    );

    salvarCarrinho(carrinho);
    renderizarCarrinho();
}

function atualizarPersonalizacao(itemId, campo, valor, nomeAdicional = "") {
    const carrinho = carregarCarrinho();
    const item = carrinho.find(produto => produto.itemId === itemId);

    if (!item) return;

    if (campo === "observacao") {
        item.observacao = valor;
    }

    if (campo === "adicional") {
        const jaSelecionado = item.adicionais.includes(nomeAdicional);

        if (valor && !jaSelecionado) {
            item.adicionais.push(nomeAdicional);
        }

        if (!valor && jaSelecionado) {
            item.adicionais = item.adicionais.filter(
                nome => nome !== nomeAdicional
            );
        }
    }

    salvarCarrinho(carrinho);
    atualizarResumoCarrinho();
}

function criarPersonalizacao(item) {
    const area = document.createElement("section");
    area.className = "personalizacao-item";

    const fieldset = document.createElement("fieldset");
    const legenda = document.createElement("legend");
    legenda.textContent = "Adicionais deste item";
    fieldset.append(legenda);

    const opcoes = adicionaisDoProduto(item.produtoId);

    opcoes.forEach(adicional => {
        const label = document.createElement("label");
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = item.adicionais.includes(adicional.nome);

        checkbox.addEventListener("change", () => {
            atualizarPersonalizacao(
                item.itemId,
                "adicional",
                checkbox.checked,
                adicional.nome
            );
        });

        const texto = document.createTextNode(
            `${adicional.nome} (+${formatarDinheiro(adicional.preco)})`
        );

        label.append(checkbox, texto);
        fieldset.append(label);
    });

    const campoObservacao = document.createElement("label");
    campoObservacao.textContent = "Observações";

    const textarea = document.createElement("textarea");
    textarea.placeholder = "Ex.: sem cebola, molho à parte...";
    textarea.value = item.observacao || "";

    textarea.addEventListener("change", () => {
        atualizarPersonalizacao(
            item.itemId,
            "observacao",
            textarea.value
        );
    });

    campoObservacao.append(textarea);
    if (opcoes.length > 0) area.append(fieldset);
    else campoObservacao.style.gridColumn = "1 / -1";
    area.append(campoObservacao);

    return area;
}

function renderizarCarrinho() {
    const area = document.querySelector("#itens-carrinho");

    if (!area) return;

    const carrinho = carregarCarrinho();
    area.innerHTML = "";

    if (carrinho.length === 0) {
        const vazio = document.createElement("section");
        vazio.className = "estado-vazio";

        const icone = document.createElement("span");
        icone.textContent = "";

        const titulo = document.createElement("h3");
        titulo.textContent = "Seu carrinho está vazio";

        const texto = document.createElement("p");
        texto.textContent = "Escolha alguma delícia no nosso cardápio.";

        const link = document.createElement("a");
        link.className = "botao";
        link.href = "cardapio.html";
        link.textContent = "Ir para o cardápio";

        vazio.append(icone, titulo, texto, link);
        area.append(vazio);
        atualizarResumoCarrinho();
        return;
    }

    carrinho.forEach(item => {
        const artigo = document.createElement("article");
        artigo.className = "item-carrinho";

        const topo = document.createElement("section");
        topo.className = "item-carrinho-topo";

        const informacoes = document.createElement("section");
        const nome = document.createElement("h3");
        nome.textContent = item.nome;

        const preco = document.createElement("span");
        preco.className = "preco-item";
        preco.textContent = formatarDinheiro(item.preco * item.quantidade);

        informacoes.append(nome, preco);

        if (item.detalhes) {
            const detalhes = document.createElement("p");
            detalhes.className = "detalhes-item";
            detalhes.textContent = item.detalhes;
            informacoes.append(detalhes);
        }

        const controles = document.createElement("section");
        controles.className = "controles-quantidade";

        const diminuir = document.createElement("button");
        diminuir.type = "button";
        diminuir.textContent = "−";
        diminuir.setAttribute("aria-label", "Diminuir quantidade");
        diminuir.addEventListener("click", () => {
            alterarQuantidade(item.itemId, -1);
        });

        const quantidade = document.createElement("strong");
        quantidade.textContent = item.quantidade;

        const aumentar = document.createElement("button");
        aumentar.type = "button";
        aumentar.textContent = "+";
        aumentar.setAttribute("aria-label", "Aumentar quantidade");
        aumentar.addEventListener("click", () => {
            alterarQuantidade(item.itemId, 1);
        });

        const remover = document.createElement("button");
        remover.type = "button";
        remover.className = "remover-item";
        remover.textContent = "×";
        remover.setAttribute("aria-label", "Remover " + item.nome);
        remover.title = "Remover produto";
        remover.addEventListener("click", () => {
            removerItem(item.itemId);
        });

        controles.append(diminuir, quantidade, aumentar, remover);
        topo.append(informacoes, controles);

        artigo.append(topo, criarPersonalizacao(item));
        area.append(artigo);
    });

    atualizarResumoCarrinho();
}

function atualizarResumoCarrinho() {
    const subtotalElemento = document.querySelector("#subtotal");
    const adicionaisElemento = document.querySelector("#total-adicionais");
    const totalElemento = document.querySelector("#total");

    if (!subtotalElemento || !adicionaisElemento || !totalElemento) return;

    const totais = calcularTotais(carregarCarrinho());

    subtotalElemento.textContent = formatarDinheiro(totais.subtotal);
    adicionaisElemento.textContent = formatarDinheiro(totais.totalAdicionais);
    totalElemento.textContent = formatarDinheiro(totais.total);
    document.querySelector("#desconto").textContent = "- " + formatarDinheiro(totais.desconto);

    const codigo = localStorage.getItem(CHAVE_CUPOM);
    document.querySelector("#aviso-cupom").textContent = !codigo ? ""
        : !CUPONS[codigo] ? "Cupom inválido."
        : totais.desconto > 0 ? `Cupom ${codigo} aplicado.`
        : "Seu pedido ainda não atende às regras deste cupom.";
}

function configurarOpcoesCheckout() {
    const opcoesRecebimento = document.querySelectorAll(
        'input[name="recebimento"]'
    );

    opcoesRecebimento.forEach(opcao => {
        opcao.addEventListener("change", () => {
            const entrega = document.querySelector(
                'input[name="recebimento"]:checked'
            ).value === "Entrega";

            document.querySelector("#dados-entrega").hidden = !entrega;
            document.querySelector("#endereco").required = entrega;
        });
    });

    const opcoesPagamento = document.querySelectorAll(
        'input[name="pagamento"]'
    );

    opcoesPagamento.forEach(opcao => {
        opcao.addEventListener("change", () => {
            const dinheiro = document.querySelector(
                'input[name="pagamento"]:checked'
            ).value === "Dinheiro";

            document.querySelector("#campo-troco").hidden = !dinheiro;
        });
    });
}

function finalizarPedido(evento) {
    evento.preventDefault();

    const carrinho = carregarCarrinho();

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio.");
        return;
    }

    const nome = document.querySelector("#nome").value.trim();
    const telefone = document.querySelector("#telefone").value.trim();
    const recebimento = document.querySelector(
        'input[name="recebimento"]:checked'
    ).value;
    const pagamento = document.querySelector(
        'input[name="pagamento"]:checked'
    ).value;

    const endereco = document.querySelector("#endereco").value.trim();
    const referencia = document.querySelector("#referencia").value.trim();

    if (recebimento === "Entrega" && !endereco) {
        alert("Informe o endereço para entrega.");
        document.querySelector("#endereco").focus();
        return;
    }

    const totais = calcularTotais(carrinho);

    const linhas = [
        "*NOVO PEDIDO - BRASA BURGER*",
        "",
        "*Cliente:* " + nome,
        "*WhatsApp:* " + telefone,
        "",
        "*PRODUTOS:*"
    ];

    carrinho.forEach(item => {
        linhas.push(
            `- ${item.quantidade}x ${item.nome} - ${formatarDinheiro(item.preco * item.quantidade)}`
        );

        if (item.detalhes) {
            linhas.push("  Escolhas: " + item.detalhes);
        }

        if (item.adicionais.length > 0) {
            linhas.push("  Adicionais: " + item.adicionais.join(", "));
        }

        if (item.observacao) {
            linhas.push("  Observação: " + item.observacao);
        }
    });

    linhas.push("");
    linhas.push("*Recebimento:* " + recebimento);

    if (recebimento === "Entrega") {
        linhas.push("*Endereço:* " + endereco);

        if (referencia) {
            linhas.push("*Referência:* " + referencia);
        }
    }

    linhas.push("*Pagamento:* " + pagamento);

    if (pagamento === "Dinheiro") {
        const troco = document.querySelector("#troco").value;

        if (troco) {
            linhas.push("*Troco para:* R$ " + troco);
        }
    }

    linhas.push("");
    linhas.push("*Subtotal:* " + formatarDinheiro(totais.subtotal));
    linhas.push("*Adicionais:* " + formatarDinheiro(totais.totalAdicionais));
    if (totais.desconto > 0) {
        linhas.push(`*Cupom ${localStorage.getItem(CHAVE_CUPOM)}:* - ${formatarDinheiro(totais.desconto)}`);
    }
    linhas.push("*TOTAL:* " + formatarDinheiro(totais.total));

    if (WHATSAPP_DA_HAMBURGUERIA === "5511999999999") {
        alert(
            "Antes de usar, abra o arquivo script.js e coloque o WhatsApp real da hamburgueria."
        );
        return;
    }

    const mensagem = encodeURIComponent(linhas.join("\n"));
    const url = `https://wa.me/${WHATSAPP_DA_HAMBURGUERIA}?text=${mensagem}`;

    window.open(url, "_blank", "noopener");
}

// Seletor de tamanho nos cartões do cardápio.
document.querySelectorAll("[data-add-product]").forEach(botao => {
    const id = botao.dataset.id;
    const tamanhos = tamanhosDoProduto(id);
    if (tamanhos.length === 0) return;

    const rodape = botao.closest(".produto-rodape");
    const valor = rodape.querySelector("strong");
    const grupo = document.createElement("fieldset");
    grupo.className = "tamanhos";
    grupo.style.setProperty("--colunas", tamanhos.length === 4 ? 2 : 3);

    const legenda = document.createElement("legend");
    legenda.textContent = "Escolha o tamanho";
    grupo.append(legenda);

    tamanhos.forEach((t, indice) => {
        const label = document.createElement("label");
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "tamanho-" + id;
        radio.value = indice;
        radio.checked = indice === 0;
        radio.addEventListener("change", () => {
            valor.textContent = formatarDinheiro(t.preco);
        });

        const caixa = document.createElement("span");
        const partes = [["b", t.nome.replace("Garrafa ", "").replace(" 350 ml", "")]];
        if (t.info) partes.push(["small", t.info.replace("serve ", "")]);
        else if (t.nome.startsWith("Lata")) partes.push(["small", "350 ml"]);
        else if (t.nome.startsWith("Garrafa")) partes.push(["small", "garrafa"]);
        partes.push(["em", formatarDinheiro(t.preco)]);

        partes.forEach(([tag, texto]) => {
            const parte = document.createElement(tag);
            parte.textContent = texto;
            caixa.append(parte);
        });

        label.append(radio, caixa);
        grupo.append(label);
    });

    valor.textContent = formatarDinheiro(tamanhos[0].preco);
    rodape.before(grupo);
});

// Listas de escolha nos combos.
document.querySelectorAll("[data-add-product]").forEach(botao => {
    const id = botao.dataset.id;

    (ESCOLHAS[id] || []).forEach(([rotulo, opcoes]) => {
        const label = document.createElement("label");
        label.className = "escolha";
        label.textContent = rotulo;

        const select = document.createElement("select");
        select.dataset.escolha = id;
        select.dataset.rotulo = rotulo;
        opcoes.forEach(opcao => {
            const extra = EXTRAS[opcao];
            select.add(new Option(
                extra ? `${opcao} (+${formatarDinheiro(extra)})` : opcao, opcao));
        });

        select.addEventListener("change", () => {
            botao.closest(".produto-rodape").querySelector("strong").textContent =
                formatarDinheiro(produtos[id].preco + extraEscolhas(id));
        });

        label.append(select);
        botao.closest(".produto-rodape").before(label);
    });
});

// Botões do cardápio: adicionar ao carrinho e comprar agora.
document.querySelectorAll("[data-add-product]").forEach(botao => {
    botao.addEventListener("click", () => {
        adicionarProduto(botao.dataset.id, false);
    });
});

document.querySelectorAll("[data-buy-now]").forEach(botao => {
    botao.addEventListener("click", () => {
        adicionarProduto(botao.dataset.id, true);
    });
});

// Inicialização das páginas.
atualizarContadores();
renderizarCarrinho();
configurarOpcoesCheckout();

const formulario = document.querySelector("#form-finalizar");

if (formulario) {
    formulario.addEventListener("submit", finalizarPedido);
}

// Fotos reais dos itens novos, vindas da Wikipédia (precisa de internet).
// Para usar uma foto sua, salve como imagens/ID-DO-PRODUTO.jpg (ex.: imagens/coca.jpg).
const FOTOS = {
    "combo-classico": "Hamburger", "combo-bacon": "Cheeseburger",
    "combo-casal": "Fast_food", "combo-familia": "Fast_food",
    "combo-completo": "Hamburger", "combo-sobremesa": "Cheeseburger",
    "combo-shake": "Milkshake",
    "frango-crispy": "Chicken_sandwich", "costela-bbq": "Hamburger",
    "gorgonzola": "Cheeseburger", "picante": "Hamburger",
    "onion-rings": "Onion_ring", "polenta-frita": "Polenta",
    "mandioca-frita": "Fried_cassava", "nuggets": "Chicken_nugget",
    "coca": "Coca-Cola", "coca-zero": "Coca-Cola_Zero_Sugar",
    "guarana": "Guaraná_Antarctica", "fanta-laranja": "Fanta",
    "fanta-uva": "Fanta", "sprite": "Sprite_(drink)",
    "suco-laranja": "Orange_juice", "suco-limao": "Lemonade",
    "suco-abacaxi": "Pineapple_juice", "suco-maracuja": "Passion_fruit",
    "suco-morango": "Strawberry_juice"
};

Object.entries(FOTOS).forEach(([id, artigo]) => {
    const area = document.querySelector(`[data-id="${id}"]`)
        ?.closest(".produto")?.querySelector(".produto-emoji");

    if (!area) return;

    // O emoji só sai quando a foto carrega de verdade.
    const mostrar = (endereco, aoFalhar) => {
        const img = new Image();
        img.alt = produtos[id].nome;
        img.onload = () => area.replaceChildren(img);
        img.onerror = aoFalhar || null;
        area.removeAttribute("aria-hidden");
        img.src = endereco;
    };

    mostrar(`imagens/${id}.jpg`, () => {
        fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(artigo)}`)
            .then(resposta => resposta.json())
            .then(dados => {
                if (dados.thumbnail) mostrar(dados.thumbnail.source);
            })
            .catch(() => {});
    });
});

// Cupons: resgatar na aba e escolher no carrinho.
const CHAVE_RESGATADOS = "brasaBurgerResgatados";

function cuponsResgatados() {
    try {
        return (JSON.parse(localStorage.getItem(CHAVE_RESGATADOS)) || []).filter(c => CUPONS[c]);
    } catch (erro) {
        return [];
    }
}

function resgatar(codigo) {
    localStorage.setItem(CHAVE_RESGATADOS,
        JSON.stringify([...new Set([...cuponsResgatados(), codigo])]));
}

function mostrarCupons() {
    document.querySelectorAll("[data-cupom]").forEach(botao => {
        const tem = cuponsResgatados().includes(botao.dataset.cupom);
        botao.textContent = tem ? "Resgatado ✓" : "Resgatar";
        botao.disabled = tem;
    });

    const lista = document.querySelector("#meus-cupons");
    if (!lista) return;

    lista.replaceChildren();
    const ativo = localStorage.getItem(CHAVE_CUPOM);

    cuponsResgatados().forEach(codigo => {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "cupom-chip";
        botao.textContent = codigo;
        botao.setAttribute("aria-pressed", codigo === ativo);
        botao.addEventListener("click", () => {
            localStorage.setItem(CHAVE_CUPOM, codigo === ativo ? "" : codigo);
            mostrarCupons();
            atualizarResumoCarrinho();
        });
        lista.append(botao);
    });

    if (!lista.children.length) lista.textContent = "Nenhum cupom resgatado ainda.";
}

document.querySelectorAll("[data-cupom]").forEach(botao => {
    botao.addEventListener("click", () => {
        resgatar(botao.dataset.cupom);
        mostrarCupons();
    });
});

document.querySelector("#adicionar-cupom")?.addEventListener("click", () => {
    const campo = document.querySelector("#cupom");
    const codigo = campo.value.trim().toUpperCase();

    if (!CUPONS[codigo]) {
        document.querySelector("#aviso-cupom").textContent = "Cupom inválido.";
        return;
    }

    resgatar(codigo);
    localStorage.setItem(CHAVE_CUPOM, codigo);
    campo.value = "";
    mostrarCupons();
    atualizarResumoCarrinho();
});

mostrarCupons();
atualizarResumoCarrinho();
