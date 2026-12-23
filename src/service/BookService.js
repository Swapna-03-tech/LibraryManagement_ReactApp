import { postMethod, putMethod  } from './HttpMethodService';

import { ADD_BOOK_URL, UPDATE_BOOK_URL } from './UrlConstant';

export const addBookAPI = async (bookData) => {
    return await postMethod(ADD_BOOK_URL, bookData);

};

export const updateBookAPI = async (id, bookData) => {
    return await putMethod(`${UPDATE_BOOK_URL}/${id}`, bookData);

};