import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getMethod } from '../../service/HttpMethodService';
import { updateBookAPI } from '../../service/BookService';
import './UpdateBook.css';

function UpdateBook() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [bookData, setBookData] = useState({
        bookName: '',
        author: '',
        isbn: '',
        categoryName: '',
        total_copies: '',
        self_no: '',
        isActive: true
    });

    const [errors, setErrors] = useState({});
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Fetch existing book details
    useEffect(() => {
        const fetchBook = async () => {
            try {
                setLoading(true);

                const response = await getMethod(`/book/getById/${id}`);

                if (response.data) {
                    setBookData({
                        bookName: response.data.bookName || '',
                        author: response.data.author || '',
                        isbn: response.data.isbn || '',
                        categoryName: response.data.categoryName || '',
                        total_copies: response.data.total_copies || '',
                        self_no: response.data.self_no || '',
                        isActive: response.data.isActive
                    });
                }

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    'Unable to fetch book details.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchBook();
    }, [id]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setBookData({
            ...bookData,
            [name]: type === 'checkbox' ? checked : value
        });

        setErrors({
            ...errors,
            [name]: ''
        });
    };

    const validateForm = () => {
        const newErrors = {};

        if (!bookData.bookName.trim()) {
            newErrors.bookName = 'Book name is required';
        }

        if (!bookData.author.trim()) {
            newErrors.author = 'Author is required';
        }

        if (!bookData.isbn.trim()) {
            newErrors.isbn = 'ISBN is required';
        }

        if (!bookData.categoryName.trim()) {
            newErrors.categoryName = 'Category name is required';
        }

        if (
            !bookData.total_copies ||
            !Number.isInteger(Number(bookData.total_copies)) ||
            Number(bookData.total_copies) <= 0
        ) {
            newErrors.total_copies = 'Enter a valid positive number';
        }

        if (!bookData.self_no.trim()) {
            newErrors.self_no = 'Self number is required';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            setLoading(true);
            setError('');

            const request = {
                ...bookData,
                total_copies: Number(bookData.total_copies)
            };

            const response = await updateBookAPI(id, request);

            if (response.status === 'Success') {

                navigate('/book/get-all');
                
            } else {
                setError(response.message || 'Unable to update book.');
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to update book. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <p>Loading...</p>;
    }

    return (
        <div className="update-book-container">

            <h2>Update Book</h2>

            {error && <p className="error-message">{error}</p>}

            <form onSubmit={handleSubmit}>

                {[
                    ['bookName', 'Book Name'],
                    ['author', 'Author'],
                    ['isbn', 'ISBN'],
                    ['categoryName', 'Category Name'],
                    ['total_copies', 'Total Copies'],
                    ['self_no', 'Shelf Number']
                ].map(([name, label]) => (
                    <div className="form-group" key={name}>
                        <label>{label}</label>

                        <input
                            type={name === 'total_copies' ? 'number' : 'text'}
                            name={name}
                            value={bookData[name]}
                            onChange={handleChange}
                        />

                        {errors[name] && (
                            <span className="error-message">
                                {errors[name]}
                            </span>
                        )}
                    </div>
                ))}

                <div className="form-group">
                    <label>
                        <input
                            type="checkbox"
                            name="isActive"
                            checked={bookData.isActive}
                            onChange={handleChange}
                        />
                        Active
                    </label>
                </div>

                <button type="submit" disabled={loading}>
                    Update Book
                </button>

            </form>
        </div>
    );
}

export default UpdateBook;
