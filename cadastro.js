// A função de validar CPF que você já tem (mantenha ela aqui)
function validarCPF(cpf) {
    cpf = cpf.replace(/[^\d]+/g, "");
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;
    // ... resto da lógica de cálculo do CPF
    return true;
}

const handleSubmit = async (event) => {
    event.preventDefault();
    
    // Captura os dados dos inputs do seu HTML
    const nome = document.getElementById("fullName").value;
    const cpf = document.getElementById("cpf").value;
    const cargo = document.getElementById("role").value;
    const email = document.getElementById("email").value;

    // 1. Validação no Frontend
    if (!validarCPF(cpf)) {
        alert("CPF Inválido!");
        return;
    }

    // 2. Monta o objeto para enviar (as chaves devem ser iguais às que o PHP espera)
    const dadosParaEnviar = {
        nome: nome,
        cpf: cpf,
        cargo: cargo,
        email: email
    };

    try {
        // 3. ENVIA PARA O PHP
        const response = await fetch('api.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dadosParaEnviar)
        });

        const resultado = await response.json();

        if (response.ok) {
            alert("Sucesso: " + resultado.message);
            window.location.href = "lista-funcionarios.html"; // Redireciona após salvar
        } else {
            alert("Erro do Servidor: " + resultado.error);
        }
    } catch (error) {
        console.error("Erro na requisição:", error);
        alert("Não foi possível conectar à API PHP.");
    }
};

// Certifique-se de que o formulário está ouvindo o evento
document.getElementById("employeeForm").addEventListener("submit", handleSubmit);