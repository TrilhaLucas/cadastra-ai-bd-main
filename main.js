import { ApiService } from './api.js';
import { Validators } from './validators.js';

const formEmpresa = document.querySelector('#form-empresa');
const inputCNPJ = document.querySelector('#cnpj');
const btnSubmit = document.querySelector('#btn-cadastrar');

inputCNPJ?.addEventListener('input', (e) => {
    e.target.value = Validators.maskCNPJ(e.target.value);
});

formEmpresa?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(formEmpresa);
    const dados = Object.fromEntries(formData.entries());

    // valida antes de enviar
    if (!Validators.isCNPJValid(dados.cnpj)) {
        alert('Por favor, insira um CNPJ válido com 14 dígitos.');
        return;
    }

    try {
        
        btnSubmit.disabled = true;
        btnSubmit.textContent = 'Cadastrando...';

        await ApiService.post('/empresas', dados);

        alert('Empresa cadastrada com sucesso! 🎉');
        formEmpresa.reset();
    } catch (error) {
        alert(`Erro ao cadastrar: ${error.message}`);
    } finally {
        btnSubmit.disabled = false;
        btnSubmit.textContent = 'Cadastrar';
    }
});