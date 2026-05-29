// centralizando as chamadas fetch para o backend
const API_URL = 'api.php'; // só exemplo, ajustar para a nossa porta

export const ApiService = {
    async post(endpoint, data) {
        try {
            const response = await fetch(`${API_URL}${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Erro na requisição');
            }

            return await response.json();
        } catch (error) {
            console.error(`Erro em ${endpoint}:`, error);
            throw error;
        }
    },

    async get(endpoint) {
        const response = await fetch(`${API_URL}${endpoint}`);
        return await response.json();
    }
};
