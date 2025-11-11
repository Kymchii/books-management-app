import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config/api';

function BookForm({ token, book, onSuccess, onCancel }) {
    const [formData, setFormData] = useState({
        title: '',
        author: '',
        publication_year: '',
        isbn: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (book) {
            setFormData({
                title: book.title || '',
                author: book.author || '',
                publication_year: book.publication_year || '',
                isbn: book.isbn || ''
            });
        }
    }, [book]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        // Clear error saat user mulai mengetik
        if (errors[e.target.name]) {
            setErrors({
                ...errors,
                [e.target.name]: ''
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});

        const url = book
            ? `${API_BASE_URL}/api/books/${book.id}`
            : `${API_BASE_URL}/api/books`;

        const method = book ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok && data.success) {
                onSuccess();
            } else {
                if (data.errors) {
                    setErrors(data.errors);
                }
            }
        } catch (error) {
            console.error('Error saving book:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="book-form-container">
            <h3>{book ? 'Edit Buku' : 'Tambah Buku Baru'}</h3>

            <form onSubmit={handleSubmit} className="book-form">
                <div className="form-group">
                    <label>Judul Buku *</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className={errors.title ? 'error' : ''}
                        required
                    />
                    {errors.title && <span className="error-message">{errors.title[0]}</span>}
                </div>

                <div className="form-group">
                    <label>Penulis *</label>
                    <input
                        type="text"
                        name="author"
                        value={formData.author}
                        onChange={handleChange}
                        className={errors.author ? 'error' : ''}
                        required
                    />
                    {errors.author && <span className="error-message">{errors.author[0]}</span>}
                </div>

                <div className="form-group">
                    <label>Tahun Terbit *</label>
                    <input
                        type="number"
                        name="publication_year"
                        value={formData.publication_year}
                        onChange={handleChange}
                        className={errors.publication_year ? 'error' : ''}
                        required
                    />
                    {errors.publication_year && <span className="error-message">{errors.publication_year[0]}</span>}
                </div>

                <div className="form-group">
                    <label>ISBN (Opsional)</label>
                    <input
                        type="text"
                        name="isbn"
                        value={formData.isbn}
                        onChange={handleChange}
                        className={errors.isbn ? 'error' : ''}
                    />
                    {errors.isbn && <span className="error-message">{errors.isbn[0]}</span>}
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Menyimpan...' : (book ? 'Update' : 'Simpan')}
                    </button>
                    <button type="button" onClick={onCancel} className="btn btn-secondary">
                        Batal
                    </button>
                </div>
            </form>
        </div>
    );
}

export default BookForm;