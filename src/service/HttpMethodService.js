import api from '../api/axiosConfig';

export const postMethod = async (url, payload) => {
    const response = await api.post(url, payload);
    return response.data;
};

export const getMethod = async (url) => {
    const response = await api.get(url);
    return response.data;
};

export const putMethod = async (url, payload) => {
    const response = await api.put(url, payload);
    return response.data;
};

export const deleteMethod = async (url) => {
    const response = await api.delete(url);
    return response.data;
};


