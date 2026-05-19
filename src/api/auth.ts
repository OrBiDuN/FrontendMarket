import api from './axios';

export const authApi = {
    verifyKey: async (apiKey: string) => {
        const response = await api.get('/auth/verify', {
            headers: { 'X-API-Key': apiKey }
        });
        return response.data;
    },

    registerKey: async (name: string, role: string) => {
        const response = await api.post(`/auth/register?name=${name}&role=${role}`);
        return response.data;
    },

    revokeKey: async (apiKey: string) => {
        const response = await api.post(`/auth/revoke?apiKey=${apiKey}`);
        return response.data;
    },
};