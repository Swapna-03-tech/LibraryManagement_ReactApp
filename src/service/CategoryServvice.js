import { postMethod } from './HttpMethodService';
import { ADD_CATEGORY_URL } from './UrlConstant';

export const addCategoryAPI = async (categoryData) => {
    return await postMethod(ADD_CATEGORY_URL, categoryData);
};