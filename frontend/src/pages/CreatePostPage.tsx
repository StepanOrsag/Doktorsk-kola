import { useNavigate } from 'react-router-dom';
import { createPost } from '../api/postApi';
import { PostForm } from '../features/posts/PostForm';
import type { Post } from '../types/post';

export function CreatePostPage() {
  const navigate = useNavigate();

  const handleCreate = async (data: Omit<Post, 'postId'>) => {
    await createPost(data);
    if (data.postType === 'OFFERHELP') navigate('/nabidka-pomoci');
    else if (data.postType === 'SEEKHELP') navigate('/poptavka-pomoci');
    else navigate('/nabidka-spoluprace');
  };

  return (
    <PostForm
      title="Přidat nový příspěvek"
      submitLabel="Přidat příspěvek"
      onSubmit={handleCreate}
      onCancel={() => navigate(-1)}
    />
  );
}
