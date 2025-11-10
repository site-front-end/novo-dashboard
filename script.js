function filtrarProdutos(categoria) {
    const produtos = document.querySelectorAll('.produto');

    produtos.forEach(produto => {
        const cat = produto.getAttribute('data-cat');
        produto.style.display = (categoria === 'todos' || cat === categoria) ? 'block' : 'none';
    });

    mostrarInfoCategoria(categoria);
}

function mostrarInfoCategoria(cat) {
    const stats = {
        todos: "✔ Exibindo todos os produtos futuristas.",
        acessorios: "✨ Acessórios high-tech — 1 item listado.",
        wearables: "🧠 Wearables inteligentes — Popularidade: 87%",
        imersao: "🌌 Tecnologia imersiva — 2 produtos com muita demanda!"
    };

    document.getElementById('modalTitulo').textContent = "Informações";
    document.getElementById('modalTexto').textContent = stats[cat];
    document.getElementById('modalExtra').textContent = "Explore mais clicando nos produtos!";
    document.getElementById('modal').style.display = "flex";
}

function mostrarDetalhes(produto) {
    const dados = {
        pulseira: {
            titulo: "Pulseira Holográfica",
            texto: "Projeta hologramas com controle por IA. Perfeita para comunicação futurista.",
            extra: "💸 R$ 8.990 — 📦 12 unidades"
        },
        oculos: {
            titulo: "Óculos de Realidade Mista",
            texto: "Combina o real ao digital com conforto e precisão.",
            extra: "💸 R$ 15.000 — 📦 9 unidades"
        },
        luvas: {
            titulo: "Luvas Hápticas",
            texto: "Sinta texturas digitais no mundo virtual.",
            extra: "💸 R$ 12.500 — 📦 5 unidades"
        },
        pod: {
            titulo: "Pod Neural",
            texto: "Simulação sensorial e cognitiva — o futuro do entretenimento.",
            extra: "💸 R$ 65.000 — 📦 1 unidade"
        }
    };

    document.getElementById('modalTitulo').textContent = dados[produto].titulo;
    document.getElementById('modalTexto').textContent = dados[produto].texto;
    document.getElementById('modalExtra').textContent = dados[produto].extra;
    document.getElementById('modal').style.display = "flex";
}

function fecharModal() {
    document.getElementById('modal').style.display = "none";
}
