import React, { useState } from 'react';
import { addBookAPI } from '../../service/BookService';
import './AddBook.css';
import { useNavigate } from 'react-router-dom';

function AddBook() {

    const [bookData, setBookData] = useState({
        bookName: '',
        author: '',
        isbn: '',
        categoryName: '',
        total_copies: '',
        self_no: ''
    });

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setBookData({
            ...bookData,
            [name]: value
        });

        setErrors({
            ...errors,
            [name]: ''
        });
    };

    const validateForm = () => {
        const newErrors = {};

        if (!bookData.bookName.trim()) {
            newErrors.bookName = "Book name is required";
        }

        if (!bookData.author.trim()) {
            newErrors.author = "Author is required";
        }

        if (!bookData.isbn.trim()) {
            newErrors.isbn = "ISBN is required";
        }

        if (!bookData.categoryName.trim()) {
            newErrors.categoryName = "Category name is required";
        }

        if (!bookData.total_copies.trim()) {
            newErrors.total_copies = "Total copies is required";
        } else if (
            !Number.isInteger(Number(bookData.total_copies)) ||
            Number(bookData.total_copies) <= 0
        ) {
            newErrors.total_copies = "Enter a valid positive number";
        }

        if (!bookData.self_no.trim()) {
            newErrors.self_no = "Shelf number is required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage('');
        setError('');

        if (!validateForm()) {
            return;
        }

        try {
            setLoading(true);

            const request = {
                ...bookData,
                total_copies: Number(bookData.total_copies)
            };

            const response = await addBookAPI(request);

            setMessage(response.message || 'Book added successfully!');

            navigate('/book/get-all');

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Unable to add book. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-book-container">

            <h2>Add New Book</h2>

            {message && <p className="success-message">{message}</p>}
            {error && <p className="error-message">{error}</p>}

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label>Book Name</label>
                    <input
                        type="text"
                        name="bookName"
                        value={bookData.bookName}
                        onChange={handleChange}
                    />
                    {errors.bookName && <span className="error-message">{errors.bookName}</span>}
                </div>

                <div className="form-group">
                    <label>Author</label>
                    <input
                        type="text"
                        name="author"
                        value={bookData.author}
                        onChange={handleChange}
                    />
                    {errors.author && <span className="error-message">{errors.author}</span>}
                </div>

                <div className="form-group">
                    <label>ISBN</label>
                    <input
                        type="text"
                        name="isbn"
                        value={bookData.isbn}
                        onChange={handleChange}
                    />
                    {errors.isbn && <span className="error-message">{errors.isbn}</span>}
                </div>

                <div className="form-group">
                    <label>Category Name</label>
                    <input
                        type="text"
                        name="categoryName"
                        value={bookData.categoryName}
                        onChange={handleChange}
                    />
                    {errors.categoryName && <span className="error-message">{errors.categoryName}</span>}
                </div>

                <div className="form-group">
                    <label>Total Copies</label>
                    <input
                        type="number"
                        name="total_copies"
                        min="1"
                        value={bookData.total_copies}
                        onChange={handleChange}
                    />
                    {errors.total_copies && <span className="error-message">{errors.total_copies}</span>}
                </div>

                <div className="form-group">
                    <label>Self Number</label>
                    <input
                        type="text"
                        name="self_no"
                        value={bookData.self_no}
                        onChange={handleChange}
                    />
                    {errors.self_no && <span className="error-message">{errors.self_no}</span>}
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? 'Adding...' : 'Add Book'}
                </button>

            </form>
        </div>
    );
}

export default AddBook;
