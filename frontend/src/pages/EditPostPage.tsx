import { useParams, useNavigate } from 'react-router-dom';
import { usePost } from '../hooks/usePost';
import { useAuth } from '../context/AuthContext';
import { updatePost } from '../api/postApi';
import { PostForm } from '../features/posts/PostForm';
import type { Post } from '../types/post';

export function EditPostPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { post, loading, error } = usePost(id);
  const { email: currentUserEmail } = useAuth();

  if (loading) return <p style={{ textAlign: 'center' }}>Načítám příspěvek...</p>;
  if (error || !post) return <p style={{ color: 'red', textAlign: 'center' }}>Chyba: nepodařilo se načíst příspěvek.</p>;

  const isAuthor = !!(currentUserEmail && post.email && currentUserEmail.toLowerCase() === post.email.toLowerCase());

  if (!isAuthor) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '1rem' }}>
        <button
          type="button"
          onClick={() => navigate(-1)}
          style={{ marginBottom: '1.25rem', background: 'none', border: 'none', color: '#002b49', cursor: 'pointer', fontWeight: 500, padding: 0 }}
        >
          &larr; Zpět
        </button>
        <div style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '1rem', borderRadius: '6px' }}>
          Tento příspěvek může upravovat pouze jeho autor.
        </div>
      </div>
    );
  }

  const handleUpdate = async (data: Omit<Post, 'postId'>) => {
    await updatePost(post.postId, data);
    navigate(`/prispevek/${post.postId}`, { replace: true });
  };

  return (
    <PostForm
      key={post.postId}
      title="Upravit příspěvek"
      submitLabel="Uložit změny"
      initialValues={post}
      onSubmit={handleUpdate}
      onCancel={() => navigate(-1)}
    />
  );
}
