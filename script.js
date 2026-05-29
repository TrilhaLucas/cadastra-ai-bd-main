// URL do seu script PHP
const API_URL = 'api.php'; 

const ApiService = {
    async get() {
        const r = await fetch(API_URL);
        return await r.json();
    },
    async post(data) {
        return await fetch(API_URL, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },
    async put(id, data) {
        return await fetch(`${API_URL}?id=${id}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },
    async delete(id) {
        return await fetch(`${API_URL}?id=${id}`, {
            method: 'DELETE'
        });
    }
};

// --- Lógica da Interface ---
const form = document.getElementById("employeeForm");
let funcionarioIdEdicao = null; // Para saber se estamos editando ou inserindo

// 1. CONSULTAR e mostrar na consola (ou pode criar uma tabela para exibir)
async function atualizarLista() {
    const lista = await ApiService.get();
    console.log("Funcionários no Postgres:", lista);
    // Aqui você pode renderizar uma tabela HTML com os dados
}

// 2. INSERIR ou ALTERAR
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const dados = {
        nome: document.getElementById("fullName").value,
        cpf: document.getElementById("cpf").value,
        cargo: document.getElementById("role").value,
        email: document.getElementById("email").value
    };

    if (funcionarioIdEdicao) {
        // Alterar
        await ApiService.put(funcionarioIdEdicao, dados);
        alert("Alterado com sucesso!");
        funcionarioIdEdicao = null;
        document.getElementById("btnCadastrar").innerText = "Finalizar Cadastro";
    } else {
        // Inserir
        await ApiService.post(dados);
        alert("Inserido no PostgreSQL com sucesso!");
    }

    form.reset();
    atualizarLista();
});

// 3. EXCLUIR (exemplo de chamada)
async function excluir(id) {
    if(confirm("Deseja eliminar este registo?")) {
        await ApiService.delete(id);
        atualizarLista();
    }
}

// Inicializar
atualizarLista();