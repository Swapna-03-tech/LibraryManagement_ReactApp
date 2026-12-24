import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addCategoryAPI } from '../../service/CategoryService';
import './Category.css';

function AddCategory() {

    const [categoryName, setCategoryName] = useState('');
    const [error, setError] = useState('');
    const [fieldError, setFieldError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setFieldError('');

        if (!categoryName.trim()) {
            setFieldError('Category name is required');
            return;
        }

        try {
            setLoading(true);

            const response = await addCategoryAPI({
                categoryName: categoryName.trim()
            });

            if (response.code === 201 || response.code === 200) {
                navigate('/category/get-all');
            } else {
                setError(response.message || 'Unable to add category.');
            }

        } catch (err) {
            setError(
                err.response?.data?.message || 'Unable to add category.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="category-container">

            <h2>Add Category</h2>

            {error && <p className="error-message">{error}</p>}

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label>Category Name</label>

                    <input
                        type="text"
                        value={categoryName}
                        onChange={(e) => {
                            setCategoryName(e.target.value);
                            setFieldError('');
                        }}
                        placeholder="Enter category name"
                    />

                    {fieldError && (
                        <span className="error-message">
                            {fieldError}
                        </span>
                    )}
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? 'Adding...' : 'Add Category'}
                </button>

            </form>

        </div>
    );
}

export default AddCategory;
