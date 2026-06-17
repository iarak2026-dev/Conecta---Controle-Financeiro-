const navButtons =
document.querySelectorAll('.nav-btn');

const sections =
document.querySelectorAll('.section');

navButtons.forEach(button => {

    button.addEventListener('click', () => {

        navButtons.forEach(btn =>
            btn.classList.remove('active')
        );

        sections.forEach(section =>
            section.classList.remove('active')
        );

        button.classList.add('active');

        const target =
        button.dataset.section;

        document
        .getElementById(target)
        .classList.add('active');

    });

});

let transacoes =
JSON.parse(
    localStorage.getItem("conectaTransacoes")
) || [];
function salvarDados(){

    localStorage.setItem(
        "conectaTransacoes",
        JSON.stringify(transacoes)
    );

}
function atualizarDashboard(){

    const receitas =
    transacoes
    .filter(t => t.tipo === "receita")
    .reduce(
        (acc,t) => acc + t.valor,
        0
    );

    const despesas =
    transacoes
    .filter(t => t.tipo === "despesa")
    .reduce(
        (acc,t) => acc + t.valor,
        0
    );

    const saldo =
    receitas - despesas;

    document.getElementById(
        "totalReceitas"
    ).textContent =
    `R$ ${receitas.toFixed(2)}`;

    document.getElementById(
        "totalDespesas"
    ).textContent =
    `R$ ${despesas.toFixed(2)}`;

    document.getElementById(
        "saldoTotal"
    ).textContent =
    `R$ ${saldo.toFixed(2)}`;

    document.getElementById(
        "valorDisponivel"
    ).textContent =
    `R$ ${saldo.toFixed(2)}`;

}

const form =
document.getElementById(
    "formLancamento"
);

form.addEventListener(
    "submit",
    function(e){

        e.preventDefault();

        const novaTransacao = {

            descricao:
            document.getElementById(
                "descricao"
            ).value,

            valor:
            parseFloat(
                document.getElementById(
                    "valor"
                ).value
            ),

            tipo:
            document.getElementById(
                "tipo"
            ).value,

            categoria:
            document.getElementById(
                "categoria"
            ).value,

            data:
            document.getElementById(
                "data"
            ).value

        };

        transacoes.push(
            novaTransacao
        );

        salvarDados();

        atualizarDashboard();

        atualizarHistorico();

        form.reset();

        document.getElementById(
            "mensagem"
        ).textContent =
        "Lançamento adicionado com sucesso!";

    }
);

function atualizarHistorico(){

    const lista =
    document.getElementById(
        "listaHistorico"
    );

    lista.innerHTML = "";

    transacoes
    .slice()
    .reverse()
    .forEach(transacao => {

        const item =
        document.createElement("div");

        item.classList.add(
            "item-historico"
        );

        item.innerHTML = `

            <div>
                <strong>
                    ${transacao.descricao}
                </strong>

                <p>
                    ${transacao.categoria}
                </p>
            </div>

            <div>
                ${transacao.tipo === 'receita'
                ? '🟢'
                : '🔴'}

                R$ ${transacao.valor.toFixed(2)}
            </div>

        `;

        lista.appendChild(item);

    });

}

atualizarDashboard();
atualizarHistorico();