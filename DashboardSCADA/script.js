// ===============================
// VARIÁVEIS GLOBAIS
// ===============================

let emergenciaAtivada = false;

// Temperatura individual das máquinas
let temperaturasMaquinas = {};


// ===============================
// VALIDAR ACESSO
// ===============================

function validarAcesso() {

    let nome = document.getElementById("nomeOperador").value;

    let mensagem = document.getElementById("mensagemLogin");

    let painel = document.getElementById("painelSistema");


    // IF / ELSE
    if (nome === "") {

        mensagem.innerHTML =
            "ERRO: Digite o nome do operador.";

        mensagem.className = "erro";

    } else {

        mensagem.innerHTML =
            "Acesso liberado. Bem-vindo, " + nome;

        mensagem.className = "";

        painel.classList.remove("oculto");

        gerarListaMaquinas();
    }
}


// ===============================
// GERAR MÁQUINAS COM FOR
// ===============================

function gerarListaMaquinas() {

    let select =
        document.getElementById("listaMaquinas");


    // Evita repetir opções
    select.innerHTML =
        '<option value="">Selecione uma máquina</option>';


    let maquinas = [

        "Prensa",
        "Torno",
        "CNC",
        "Esteira",
        "Robô"

    ];


    // FOR
    for (let i = 0; i < maquinas.length; i++) {

        let opcao =
            document.createElement("option");

        opcao.value = maquinas[i];

        opcao.text = maquinas[i];

        select.appendChild(opcao);
    }
}


// ===============================
// STATUS DAS MÁQUINAS
// ===============================

function verificarStatus() {

    if (emergenciaAtivada) {
        return;
    }

    let maquina =
        document.getElementById("listaMaquinas").value;

    let status =
        document.getElementById("statusMaquina");


    // SWITCH
    switch (maquina) {

        case "Prensa":

            status.innerHTML =
                "Em operação";

            break;


        case "Torno":

            status.innerHTML =
                "Manutenção necessária";

            break;


        case "CNC":

            status.innerHTML =
                "Desligada";

            break;


        case "Esteira":

            status.innerHTML =
                "Funcionando normalmente";

            break;


        case "Robô":

            status.innerHTML =
                "Calibração em andamento";

            break;


        default:

            status.innerHTML =
                "Nenhuma máquina selecionada";
    }


    // Atualiza sensor
    monitorarSensor(maquina);
}


// ===============================
// SENSOR TÉRMICO
// ===============================

function monitorarSensor(maquina) {

    if (maquina === "") {
        return;
    }

    // Gera temperatura
    let temperatura =
        Math.floor(Math.random() * 120);

    temperaturasMaquinas[maquina] =
        temperatura;

    let visorTemp =
        document.getElementById("temperatura");

    let situacao =
        document.getElementById("situacao");


    // Mostra temperatura
    visorTemp.innerHTML =
        temperatura + "°C";


    // Remove classes antigas
    situacao.className = "";


    // ===============================
    // CASCATA LÓGICA
    // ===============================

    // NORMAL
    if (temperatura < 50) {

        situacao.innerHTML =
            "NORMAL";

        situacao.classList.add("normal");
    }

    // ALERTA
    else if (temperatura >= 50 &&
             temperatura <= 80) {

        situacao.innerHTML =
            "ALERTA";

        situacao.classList.add("alerta");
    }

    // PERIGO
    else {

        situacao.innerHTML =
            "PERIGO - SUPERAQUECIMENTO";

        situacao.classList.add("perigo");


        // ===============================
        // DESAFIO EXTRA
        // ===============================

        if (temperatura > 95) {

            // Mostra temperatura antes do bloqueio
            visorTemp.innerHTML =
                temperatura + "°C";


            setTimeout(function () {

                // Evita múltiplos alerts
                if (!emergenciaAtivada) {

                    emergenciaAtivada = true;

                    alert(
                        "PARADA DE EMERGÊNCIA ATIVADA!\n\n" +
                        "Máquina: " + maquina + "\n" +
                        "Temperatura: " + temperatura + "°C"
                    );


                    // Bloqueia painel
                    document.getElementById(
                        "listaMaquinas"
                    ).disabled = true;

                    document.querySelector(
                        "button"
                    ).disabled = true;
                }

            }, 5000);
        }
    }
}