import { useState } from 'react';
import { useCategories } from '../../hooks/useCategories';
import type { Post, PostType, PaymentType } from '../../types/post';

interface PostFormProps {
  title: string;
  submitLabel: string;
  initialValues?: Pick<Post, 'name' | 'postType' | 'description' | 'paymentType' | 'category'>;
  onSubmit: (data: Omit<Post, 'postId'>) => Promise<void>;
  onCancel: () => void;
}

export function PostForm({ title, submitLabel, initialValues, onSubmit, onCancel }: PostFormProps) {
  const { categories, loading: catsLoading } = useCategories();

  const [name, setName] = useState(initialValues?.name ?? '');
  const [postType, setPostType] = useState<PostType>(initialValues?.postType ?? 'SEEKHELP');
  const [description, setDescription] = useState(initialValues?.description ?? '');
  const [paymentType, setPaymentType] = useState<PaymentType>(initialValues?.paymentType ?? 'FREE');
  const [categoryId, setCategoryId] = useState<number | ''>(
    initialValues?.category?.postCategoryId ?? ''
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryId) {
      setError('Vyberte prosím kategorii.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await onSubmit({
        name,
        postType,
        description,
        paymentType,
        category: { postCategoryId: Number(categoryId), name: '', isDefault: false },
      });
    } catch (err: any) {
      setError(err.message || 'Nepodařilo se uložit příspěvek.');
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '2rem' }}>
      <button
        type="button"
        onClick={onCancel}
        style={{ marginBottom: '1.25rem', background: 'none', border: 'none', color: '#002b49', cursor: 'pointer', fontWeight: 500, padding: 0 }}
      >
        &larr; Zpět
      </button>

      <div style={{
        backgroundColor: '#ffffff',
        padding: '2rem',
        borderRadius: '8px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
      }}>
        <h2 style={{ margin: 0, color: '#0f172a' }}>{title}</h2>
        {error && (
          <div style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '0.75rem', borderRadius: '4px', marginTop: '1rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', marginTop: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label htmlFor="name" style={{ fontWeight: 600, fontSize: '0.9rem' }}>Název *</label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ padding: '0.6rem', borderRadius: '4px', border: '1px solid #d1d5db' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: '1 1 200px' }}>
              <label htmlFor="postType" style={{ fontWeight: 600, fontSize: '0.9rem' }}>Typ příspěvku *</label>
              <select
                id="postType"
                value={postType}
                onChange={(e) => setPostType(e.target.value as PostType)}
                style={{ padding: '0.6rem', borderRadius: '4px', border: '1px solid #d1d5db', backgroundColor: 'white' }}
              >
                <option value="OFFERHELP">Nabídka pomoci</option>
                <option value="SEEKHELP">Poptávka pomoci</option>
                <option value="OFFERCOLLABORATION">Nabídka spolupráce</option>
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: '1 1 200px' }}>
              <label htmlFor="categoryId" style={{ fontWeight: 600, fontSize: '0.9rem' }}>Kategorie *</label>
              <select
                id="categoryId"
                required
                value={categoryId}
                onChange={(e) => setCategoryId(Number(e.target.value))}
                style={{ padding: '0.6rem', borderRadius: '4px', border: '1px solid #d1d5db', backgroundColor: 'white' }}
                disabled={catsLoading}
              >
                <option value="" disabled>Vyberte kategorii...</option>
                {categories.map((cat) => (
                  <option key={cat.postCategoryId} value={cat.postCategoryId}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label htmlFor="paymentType" style={{ fontWeight: 600, fontSize: '0.9rem' }}>Typ platby *</label>
            <select
              id="paymentType"
              value={paymentType}
              onChange={(e) => setPaymentType(e.target.value as PaymentType)}
              style={{ padding: '0.6rem', borderRadius: '4px', border: '1px solid #d1d5db', backgroundColor: 'white' }}
            >
              <option value="FREE">Zdarma</option>
              <option value="PAID">Placené</option>
              <option value="AGREEMENT">Dohodou</option>
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label htmlFor="description" style={{ fontWeight: 600, fontSize: '0.9rem' }}>Podrobný popis *</label>
            <textarea
              id="description"
              required
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ padding: '0.6rem', borderRadius: '4px', border: '1px solid #d1d5db', fontFamily: 'inherit' }}
            />
          </div>

          <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                backgroundColor: isSubmitting ? '#9ca3af' : '#002b49',
                color: 'white',
                padding: '0.7rem 1.5rem',
                border: 'none',
                borderRadius: '4px',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                fontWeight: 600
              }}
            >
              {isSubmitting ? 'Ukládám...' : submitLabel}
            </button>

            <button
              type="button"
              onClick={onCancel}
              style={{
                backgroundColor: '#f1f5f9',
                color: '#334155',
                padding: '0.7rem 1.5rem',
                border: '1px solid #cbd5e1',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              Zrušit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
