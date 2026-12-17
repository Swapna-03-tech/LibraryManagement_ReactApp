import { postMethod } from './HttpMethodService';


export const loginAPI = async (payload) => {
    return await postMethod('/auth/login', payload);
};

export const registerAPI = async (payload) => {
    return await postMethod('/auth/register', payload);
};

