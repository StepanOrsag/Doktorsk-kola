import { usePosts } from '../hooks/usePosts';
import { PostList } from '../features/posts/PostList';
import { useNavigate } from 'react-router-dom';

export function OfferHelpPage() {
  const { posts: allPosts, loading, error } = usePosts();
  const navigate = useNavigate();

  const offerHelpPosts = allPosts.filter((post) => post.postType === 'OFFERHELP');

  if (loading) return <p style={{ textAlign: 'center' }}>Načítám nabídky pomoci...</p>;
  if (error) return <p style={{ color: 'red', textAlign: 'center' }}>Chyba: {error}</p>;

  return (
    <div style={{ padding: '0 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <h2>Nabídka pomoci</h2>
        <button 
          onClick={() => navigate('/pridat-prispevek')}
          style={{ backgroundColor: '#002b49', color: 'white', padding: '0.55rem 1.1rem', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}
        >
          + Přidat příspěvek
        </button>
      </div>
      <PostList posts={offerHelpPosts} emptyMessage="Zatím zde nejsou žádné nabídky pomoci." />
    </div>
  );
}
