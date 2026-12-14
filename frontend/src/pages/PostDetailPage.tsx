import { useParams, useNavigate } from 'react-router-dom';
import { usePost } from '../hooks/usePost';
import { formatPaymentType } from '../utils/formatters';
import { useAuth } from '../context/AuthContext';
import { deletePost } from '../api/postApi';
import './PostDetailPage.css';

export function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { post, loading, error } = usePost(id);
  const { email: currentUserEmail } = useAuth();

  if (loading) return <p style={{ textAlign: 'center' }}>Načítám detail příspěvku...</p>;
  if (error || !post) return <p style={{ color: 'red', textAlign: 'center' }}>Chyba: nepodařilo se načíst příspěvek.</p>;

  const isAuthor = !!(currentUserEmail && post.email && currentUserEmail.toLowerCase() === post.email.toLowerCase());

  const handleDelete = async () => {
    if (!window.confirm('Opravdu si přejete tento příspěvek smazat?')) {
      return;
    }

    try {
      await deletePost(post.postId);
      navigate(-1);
    } catch (err: any) {
      alert(err.message || 'Nepodařilo se smazat příspěvek.')
    }
  };

  const getPaymentTagClass = (type: string) => {
    switch (type) {
      case 'FREE':
        return 'post-detail-tag-free';
      case 'PAID':
        return 'post-detail-tag-paid';
      default:
        return 'post-detail-tag-agreement';
    }
  };

 return (
  <div className="post-detail-container">
    <button 
      onClick={() => navigate(-1)} 
      className="post-detail-back-btn"
    >
      &larr; Zpět na seznam
    </button>
 
    <div className="post-detail-card">
      {/* Hlavička s názvem a akcemi autora */}
      <div className="post-detail-header">
        <h2 className="post-detail-title">{post.name}</h2>
        {isAuthor && (
          <div className="post-detail-actions">
            <button
              onClick={() => navigate(`/upravit-prispevek/${post.postId}`)}
              className="post-detail-edit-btn"
            >
              Upravit příspěvek
            </button>
            <button
              onClick={handleDelete}
              className="post-detail-delete-btn"
            >
              Smazat příspěvek
            </button>
          </div>
        )}
      </div>

      {/* Štítky kategorie a platby */}
      <div className="post-detail-tags">
        <span className="post-detail-tag-category">
          {post.category?.name}
        </span>
        <span className={getPaymentTagClass(post.paymentType)}>
          {formatPaymentType(post.paymentType)}
        </span>
      </div>

      {/* Popis */}
      <div className="post-detail-section">
        <h3 className="post-detail-section-title">Podrobnosti</h3>
        <p className="post-detail-description">
          {post.description}
        </p>
      </div>

      {/* Kontakt */}
      <div className="post-detail-section">
        <h3 className="post-detail-section-title">Kontakt na autora</h3>
        <div className="post-detail-contact-list">
          {post.email && (
            <p style={{ margin: 0 }}>
              <strong>E-mail:</strong> <a href={`mailto:${post.email}`}>{post.email}</a>
            </p>
          )}
          {post.phone && (
            <p style={{ margin: 0 }}>
              <strong>Telefon:</strong> <a href={`tel:${post.phone}`}>{post.phone}</a>
            </p>
          )}
          {!post.email && !post.phone && (
            <p style={{ color: '#6b7280', margin: 0 }}>Žádné kontaktní údaje nebyly poskytnuty.</p>
          )}
        </div>
      </div>
    </div>
  </div>
  );
}