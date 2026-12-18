import { postMethod } from './HttpMethodService';

import { LOGIN_URL,REGISTER_URL,FORGOT_PASSWORD_URL,RESET_PASSWORD_URL } from './UrlConstant';


export const loginAPI = async (payload) => {
    return await postMethod(LOGIN_URL, payload);
};

export const registerAPI = async (payload) => {
    return await postMethod(REGISTER_URL, payload);
};

export const forgotPasswordAPI = async (payload) => {
    return await postMethod(FORGOT_PASSWORD_URL, payload);
};

export const resetPasswordAPI = async (payload) => {
    return await postMethod(RESET_PASSWORD_URL, payload);
};

