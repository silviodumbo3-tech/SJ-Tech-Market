let carrinho = [];

function adicionarCarrinho(nome, preco) {

    carrinho.push({
        nome: nome,
        preco: preco
    });

    atualizarCarrinho();

    alert(nome + " foi adicionado ao carrinho!");
}

function atualizarCarrinho() {

    document.getElementById("cart-count").textContent = carrinho.length;

    let total = 0;

    let html = "";

    carrinho.forEach((produto, index) => {

        total += produto.preco;

        html += `
            <div class="cart-item">
                <span>${produto.nome} - ${produto.preco.toLocaleString("pt-PT")} Kz</span>
                <button class="remove-button" onclick="removerProduto(${index})">
                    Remover
                </button>
            </div>
        `;

    });

    document.getElementById("cart-items").innerHTML =
        html || "<p>O carrinho está vazio.</p>";

    document.getElementById("cart-total").textContent =
        total.toLocaleString("pt-PT");
}

function removerProduto(index) {

    carrinho.splice(index, 1);

    atualizarCarrinho();
}

function abrirCarrinho() {

    atualizarCarrinho();

    document.getElementById("cart-modal").style.display = "flex";
}

function fecharCarrinho() {

    document.getElementById("cart-modal").style.display = "none";
}

function encomendarServico(servico) {

    const mensagem = "Olá! Gostaria de solicitar o seguinte serviço: " + servico;

    window.open(
        "https://wa.me/244936952470?text=" + encodeURIComponent(mensagem),
        "_blank"
    );
}

function finalizarCompra() {

    if (carrinho.length === 0) {

        alert("O teu carrinho está vazio!");

        return;
    }

    let mensagem = "Olá! Quero fazer uma encomenda na SJ TECH MARKET:%0A%0A";

    let total = 0;

    carrinho.forEach(produto => {

        mensagem += "- " + produto.nome + ": " + produto.preco + " Kz%0A";

        total += produto.preco;

    });

    mensagem += "%0ATotal: " + total + " Kz";

    window.open(
        "https://wa.me/244936952470?text=" + mensagem,
        "_blank"
    );

}
