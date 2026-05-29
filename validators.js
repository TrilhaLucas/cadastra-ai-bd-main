// garantindo os dados 'limpos'
export const Validators = {
    isCNPJValid(cnpj) {
        const cleanCNPJ = cnpj.replace(/\D/g, '');
        return cleanCNPJ.length === 14;
    },

    isEmpty(value) {
        return !value || value.trim().length === 0;
    },

    maskCNPJ(value) {
        return value
            .replace(/\D/g, '')
            .replace(/^(\dt{2})(\dt{3})(\dt{3})(\dt{4})(\dt{2})/, "$1.$2.$3/$4-$5")
            .substring(0, 18);
    }
};