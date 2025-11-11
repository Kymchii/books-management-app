import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config/api';
import BookForm from './BookForm';

function BookList({ token }) {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingBook, setEditingBook] = useState(null);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/books`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                }
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setBooks(data.data);
            }
        } catch (error) {
            console.error('Error fetching books:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Apakah Anda yakin ingin menghapus buku ini?')) {
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/api/books/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                }
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setMessage('Buku berhasil dihapus');
                fetchBooks();
                setTimeout(() => setMessage(''), 3000);
            }
        } catch (error) {
            console.error('Error deleting book:', error);
            setMessage('Gagal menghapus buku');
        }
    };

    const handleEdit = (book) => {
        setEditingBook(book);
        setShowForm(true);
    };

    const handleFormSuccess = () => {
        setShowForm(false);
        setEditingBook(null);
        fetchBooks();
        setMessage(editingBook ? 'Buku berhasil diperbarui' : 'Buku berhasil ditambahkan');
        setTimeout(() => setMessage(''), 3000);
    };

    const handleCancelForm = () => {
        setShowForm(false);
        setEditingBook(null);
    };

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    return (
        <div className="book-list-container">
            <div className="book-list-header">
                <h2>Daftar Buku</h2>
                {!showForm && (
                    <button
                        onClick={() => setShowForm(true)}
                        className="btn btn-primary"
                    >
                        + Tambah Buku
                    </button>
                )}
            </div>

            {message && <div className="alert alert-success">{message}</div>}

            {showForm && (
                <BookForm
                    token={token}
                    book={editingBook}
                    onSuccess={handleFormSuccess}
                    onCancel={handleCancelForm}
                />
            )}

            {!showForm && (
                <div className="books-grid">
                    {books.length === 0 ? (
                        <p className="no-books">Belum ada buku. Tambahkan buku pertama Anda!</p>
                    ) : (
                        books.map(book => (
                            <div key={book.id} className="book-card">
                                <h3>{book.title}</h3>
                                <p className="book-author">oleh {book.author}</p>
                                <p className="book-year">Tahun Terbit: {book.publication_year}</p>
                                {book.isbn && <p className="book-isbn">ISBN: {book.isbn}</p>}

                                <div className="book-actions">
                                    <button
                                        onClick={() => handleEdit(book)}
                                        className="btn btn-edit"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(book.id)}
                                        className="btn btn-delete"
                                    >
                                        Hapus
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}

export default BookList;