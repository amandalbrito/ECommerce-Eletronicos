document.addEventListener('DOMContentLoaded', () => {
    
    const menuLinks = document.querySelectorAll('.menu a[data-page]');
    const submenuToggles = document.querySelectorAll('.submenu-toggle');

    function showPage(pageId) {
        document.querySelectorAll('.page-content').forEach(sec => {
            sec.classList.add('hidden');
            sec.classList.remove('block');
        });

        const page = document.getElementById(`page-${pageId}`);
        if (page) {
            page.classList.remove('hidden');
            page.classList.add('block');
        }

        if (pageId === 'dashboard') desenharGraficos();
    }

    showPage('home');

    menuLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            showPage(e.currentTarget.getAttribute('data-page'));
        });
    });

    submenuToggles.forEach(toggle => {
        toggle.addEventListener('click', e => {
            e.preventDefault();
            const submenu = toggle.closest('.submenu-parent').querySelector('.submenu');
            submenu.classList.toggle('hidden');
        });
    });


    let produtos = [
        { id: 1, nome: "Notebook Gamer X", valor: 7500.00, estoque: 15 },
        { id: 2, nome: "Smartphone Ultra Z", valor: 3200.00, estoque: 40 },
        { id: 3, nome: "Monitor LED 27'", valor: 1250.00, estoque: 22 }
    ];

    let clientes = [
        { id: 101, nome: "Ana Silva", telefone: "99123-4567", email: "ana@email.com" },
        { id: 102, nome: "Bruno Costa", telefone: "98765-4321", email: "bruno@email.com" },
    ];

    function renderizarTabelaProdutos() {
        const tabelaBody = document.getElementById('tabela-produtos');
        tabelaBody.innerHTML = '';

        produtos.forEach(prod => {
            const row = tabelaBody.insertRow();
            row.innerHTML = `
                <td>${prod.nome}</td>
                <td>R$ ${prod.valor.toFixed(2).replace('.', ',')}</td>
                <td>${prod.estoque}</td>
                <td><button class="btn-action" data-id="${prod.id}">Editar</button></td>
            `;
        });
    }
    renderizarTabelaProdutos();

    const formProduto = document.getElementById('form-produto');
    if (formProduto) {
        formProduto.addEventListener('submit', e => {
            e.preventDefault();

            const novoProduto = {
                id: produtos.length + 1,
                nome: document.getElementById('prod-nome').value,
                descricao: document.getElementById('prod-descricao').value,
                caracteristicas: document.getElementById('prod-caracteristicas').value,
                valor: parseFloat(document.getElementById('prod-valor').value),
                estoque: parseInt(document.getElementById('prod-estoque').value)
            };

            produtos.push(novoProduto);
            renderizarTabelaProdutos();
            formProduto.reset();
            alert(`Produto "${novoProduto.nome}" cadastrado!`);
            showPage('produtos-listar');
        });
    }


    function renderizarTabelaClientes() {
        const tabelaBody = document.getElementById('tabela-clientes');
        tabelaBody.innerHTML = '';

        clientes.forEach(cli => {
            const row = tabelaBody.insertRow();
            row.innerHTML = `
                <td>${cli.nome}</td>
                <td>${cli.email}</td>
                <td>${cli.telefone}</td>
                <td><button class="btn-action" data-id="${cli.id}">Editar</button></td>
            `;
        });
    }
    renderizarTabelaClientes();


    const formCliente = document.getElementById('form-cliente');
    if (formCliente) {
        formCliente.addEventListener('submit', e => {
            e.preventDefault();

            const novoCliente = {
                id: clientes.length + 101,
                nome: document.getElementById('cli-nome').value,
                endereco: document.getElementById('cli-endereco').value,
                telefone: document.getElementById('cli-telefone').value,
                email: document.getElementById('cli-email').value
            };

            clientes.push(novoCliente);
            renderizarTabelaClientes();
            formCliente.reset();
            alert(`Cliente "${novoCliente.nome}" cadastrado!`);
            showPage('clientes-listar');
        });
    }


    let vendasChartInstance = null;
    let categoriaChartInstance = null;
    const PRIMARY_COLOR = '#29e361';

    function desenharGraficos() {

        if (vendasChartInstance) vendasChartInstance.destroy();
        if (categoriaChartInstance) categoriaChartInstance.destroy();

        const ctxVendas = document.getElementById('vendasChart');
        if (ctxVendas) {
            vendasChartInstance = new Chart(ctxVendas, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
                    datasets: [{
                        data: [10, 12, 9, 15, 14, 18],
                        borderColor: PRIMARY_COLOR,
                        backgroundColor: PRIMARY_COLOR + '33',
                        fill: true,
                        tension: 0.3
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });
        }

        const ctxCategoria = document.getElementById('categoriaChart');
        if (ctxCategoria) {
            categoriaChartInstance = new Chart(ctxCategoria, {
                type: 'doughnut',
                data: {
                    labels: ['Notebooks', 'Smartphones', 'Periféricos', 'Acessórios'],
                    datasets: [{
                        data: [45, 35, 15, 5],
                        backgroundColor: [
                            PRIMARY_COLOR,
                            '#3498db',
                            '#f39c12',
                            '#e74c3c'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });
        }
    }
});
