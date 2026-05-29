console.log("Script iniciado com sucesso!");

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
    // 1. Busca os dados no PostgreSQL
    const lista = await ApiService.get();
    console.log("Funcionários no Postgres:", lista);

    // 2. Localiza a tabela no HTML
    const tableBody = document.getElementById('employeeTableBody');
    const emptyMessage = document.getElementById('emptyMessage');

    // Trava de segurança: se não estiver na página certa, ignora
    if (!tableBody) return;

    // 3. Limpa a tabela
    tableBody.innerHTML = "";

    // 4. Renderiza os dados ou a mensagem de vazio
    if (lista.length === 0) {
        if (emptyMessage) emptyMessage.style.display = "block";
        return;
    } 

    if (emptyMessage) emptyMessage.style.display = "none";
    
    lista.forEach(func => {
        tableBody.innerHTML += `
            <tr>
                <td>${func.nome}</td>
                <td>${func.cpf}</td>
                <td>${func.cargo}</td>
                <td class="actions">
                    <button class="btn-edit" onclick="prepararEdicao(${func.id}, '${func.nome}', '${func.cpf}', '${func.cargo}', '${func.email}')">Editar</button>
                    <button class="btn-delete" onclick="excluir(${func.id})">Excluir</button>
                </td>
            </tr>
        `;
    });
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
        document.getElementById("btnSalvar").innerText = "Finalizar Cadastro"; // <-- CORREÇÃO AQUI
    } else {
        // Inserir
        await ApiService.post(dados);
        alert("Inserido no PostgreSQL com sucesso!");
    }

    form.reset();
    atualizarLista();
});

window.prepararEdicao = function(id, nome, cpf, cargo, email) {
    document.getElementById("fullName").value = nome;
    document.getElementById("cpf").value = cpf;
    document.getElementById("role").value = cargo;
    document.getElementById("email").value = email;

    // Trava o estado do formulário para MODO EDIÇÃO
    funcionarioIdEdicao = id; 
    document.getElementById("btnSalvar").innerText = "Salvar Alterações";
    
    // Rola a página suavemente para o formulário no topo
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// 3. EXCLUIR (exemplo de chamada)
async function excluir(id) {
    if(confirm("Deseja eliminar este registo?")) {
        await ApiService.delete(id);
        atualizarLista();
    }
}

document.getElementById('cpf').addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não é número
    if (value.length > 11) value = value.slice(0, 11); // Trava em 11 dígitos numéricos
    
    // Aplica a formatação via Regex
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    
    e.target.value = value;
});

// Inicializar
atualizarLista();