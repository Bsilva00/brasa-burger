// ======================================================
// BRASA BURGER - CARRINHO E FINALIZAÇÃO
// ======================================================

// Altere este número para o WhatsApp real da hamburgueria.
// Use somente números: código do país + DDD + número.
const WHATSAPP_DA_HAMBURGUERIA = "5511968473637";

const produtos = {
    "brasa-classico": {
        nome: "Brasa Clássico",
        preco: 24.90
    },
    "cheese-bacon": {
        nome: "Cheese Bacon",
        preco: 29.90
    },
    "brasa-duplo": {
        nome: "Brasa Duplo",
        preco: 36.90
    },
    "veggie-burger": {
        nome: "Veggie Burger",
        preco: 27.90
    },
    "batata-frita": {
        nome: "Batata Frita",
        preco: 12.00
    },
    "batata-cheddar": {
        nome: "Batata Cheddar e Bacon",
        preco: 19.90
    },
    "refrigerante": {
        nome: "Refrigerante Lata",
        preco: 6.00
    },
    "suco-natural": {
        nome: "Suco Natural",
        preco: 8.00
    }
};

const adicionais = [
    { nome: "Bacon extra", preco: 4.00 },
    { nome: "Cheddar extra", preco: 3.50 },
    { nome: "Ovo", preco: 2.50 },
    { nome: "Cebola caramelizada", preco: 3.00 },
    { nome: "Hambúrguer extra 150g", preco: 9.00 }
];

const CHAVE_CARRINHO = "brasaBurgerCarrinho";

function carregarCarrinho() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_CARRINHO)) || [];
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

function adicionarProduto(id, irParaCarrinho = false) {
    const produto = produtos[id];

    if (!produto) {
        alert("Produto não encontrado.");
        return;
    }

    const carrinho = carregarCarrinho();

    // Produtos iguais, sem personalização, ficam na mesma linha do carrinho.
    const itemExistente = carrinho.find(item =>
        item.produtoId === id &&
        item.adicionais.length === 0 &&
        (!item.observacao || item.observacao.trim() === "")
    );

    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({
            itemId: gerarIdItem(),
            produtoId: id,
            nome: produto.nome,
            preco: produto.preco,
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
    const bolinha = document.createElement("span");

    bolinha.className = "animacao-carrinho";
    bolinha.textContent = "+";
    bolinha.style.left = `${origem.left + origem.width / 2}px`;
    bolinha.style.top = `${origem.top + origem.height / 2}px`;

    document.body.append(bolinha);

    const deslocamentoX =
        destino.left + destino.width / 2 - (origem.left + origem.width / 2);
    const deslocamentoY =
        destino.top + destino.height / 2 - (origem.top + origem.height / 2);

    requestAnimationFrame(() => {
        bolinha.style.transform =
            `translate(${deslocamentoX}px, ${deslocamentoY}px) scale(0.35)`;
        bolinha.style.opacity = "0.2";
    });

    window.setTimeout(() => bolinha.remove(), 750);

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
        total: subtotal + totalAdicionais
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

    adicionais.forEach(adicional => {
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
    area.append(fieldset, campoObservacao);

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
