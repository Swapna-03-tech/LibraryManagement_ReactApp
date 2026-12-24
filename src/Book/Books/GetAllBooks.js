import React, { useEffect, useState } from 'react';
import { getMethod } from '../../service/HttpMethodService';
import './GetAllBooks.css';
import { useNavigate } from 'react-router-dom';


function GetAllBooks() {

    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [filterKey, setFilterKey] = useState('');
    const [isActive, setIsActive] = useState('');
    const [page, setPage] = useState(0);
    const [size, setSize] = useState(10);
    const [totalPage, setTotalPage] = useState(0);
    const [sortBy, setSortBy] = useState('createdDate');
    const [sortDirection, setSortDirection] = useState('DESC');
    const navigate = useNavigate();


    const handleSort = (column) => {

    if (sortBy === column) {
        setSortDirection(sortDirection === 'ASC' ? 'DESC' : 'ASC');
    } else {
        setSortBy(column);
        setSortDirection('ASC');
    }

    setPage(0);
};

    const fetchBooks = async () => {
        try {
            setLoading(true);
            setError('');

            const params = new URLSearchParams();

            params.append('filterKey', filterKey);
            params.append('page', page);
            params.append('size', size);
            params.append('sortBy', sortBy);
            params.append('sortDirection', sortDirection);

            if (isActive !== '') {
                params.append('isActive', isActive);
            }

            const response = await getMethod(
                `/book/getAll?${params.toString()}`
            );

            setBooks(response.data || []);
            setTotalPage(response.totalPage || 0);

        } catch (error) {
            console.error('Error fetching books:', error);
            setError('Unable to fetch books.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBooks();
    }, [filterKey, isActive, page, size, sortBy, sortDirection]);

    return (
        <div className="books-container">

            <h2>All Books</h2>

            <div className="book-search-section">

                <input
                    type="text"
                    placeholder="Search by book name, author or category..."
                    value={filterKey}
                    onChange={(e) => {
                        setFilterKey(e.target.value);
                        setPage(0);
                    }}
                />

                <select
                    value={isActive}
                    onChange={(e) => {
                        setIsActive(e.target.value);
                        setPage(0);
                    }}
                >
                    <option value="">All Books</option>
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                </select>

            </div>

            <select
                value={size}
                onChange={(e) => {
                    setSize(Number(e.target.value));
                    setPage(0);
                }}
            >
                <option value={5}>5 /page</option>
                <option value={10}>10 /page</option>
                <option value={20}>20 /page</option>
            </select>


            {loading && <p>Loading books...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (
                <table>
                    <thead>
    <tr>
        <th className="sortable-column" onClick={() => handleSort('id')}>
            ID
            {sortBy === 'id' && (sortDirection === 'ASC' ? ' ▲' : ' ▼')}
        </th>

        <th className="sortable-column" onClick={() => handleSort('bookName')}>
            Book Name
            {sortBy === 'bookName' && (sortDirection === 'ASC' ? ' ▲' : ' ▼')}
        </th>

        <th className="sortable-column" onClick={() => handleSort('author')}>
            Author
            {sortBy === 'author' && (sortDirection === 'ASC' ? ' ▲' : ' ▼')}
        </th>

        <th className="sortable-column" onClick={() => handleSort('isbn')}>
            ISBN
            {sortBy === 'isbn' && (sortDirection === 'ASC' ? ' ▲' : ' ▼')}
        </th>

        <th className="sortable-column" onClick={() => handleSort('category.categoryName')}>
            Category
            {sortBy === 'category.categoryName' && (sortDirection === 'ASC' ? ' ▲' : ' ▼')}
        </th>

        <th>Total Copies</th>
        <th>Available Copies</th>
        <th>Self No.</th>
        <th>Active</th>
        <th>Action</th>
    </tr>
</thead>

                    <tbody>
                        {books.length > 0 ? (
                            books.map((book) => (
                                <tr key={book.id}>
                                    <td>{book.id}</td>
                                    <td>{book.bookName}</td>
                                    <td>{book.author}</td>
                                    <td>{book.isbn}</td>
                                    <td>{book.categoryName}</td>
                                    <td>{book.total_copies}</td>
                                    <td>{book.available_copies}</td>
                                    <td>{book.self_no}</td>
                                    <td>{book.active ? 'Yes' : 'No'}</td>
                                    <td>
                                        <button onClick={() => navigate(`/book/update/${book.id}`)}>
                                            Edit
                                        </button>
                                    </td>
                                </tr>

                            ))
                        ) : (
                            <tr>
                                <td colSpan="10">No books found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            )}

            <div className="pagination">

                <button
                    disabled={page === 0}
                    onClick={() => setPage(page - 1)}
                >
                    Previous
                </button>

                <span>
                    Page {page + 1} of {totalPage}
                </span>

                <button
                    disabled={page + 1 >= totalPage}
                    onClick={() => setPage(page + 1)}
                >
                    Next
                </button>

            </div>

        </div>
    );
}

export default GetAllBooks;
