import type { Post } from '../../types/post';
import { PostRow } from './PostRow';
import { useCategories } from '../../hooks/useCategories';
import { useState } from 'react';
import './PostList.css';

interface PostListProps {
  posts: Post[];
  emptyMessage: string;
}

const PAYMENT_OPTIONS = [
  { value: '', label: 'Vše', activeClass: 'active-all', dotClass: '' },
  { value: 'FREE', label: 'Zdarma', activeClass: 'active-free', dotClass: 'payment-dot-free' },
  { value: 'PAID', label: 'Placené', activeClass: 'active-paid', dotClass: 'payment-dot-paid' },
  { value: 'AGREEMENT', label: 'Dohodou', activeClass: 'active-agreement', dotClass: 'payment-dot-agreement' },
] as const;

export function PostList({ posts, emptyMessage }: PostListProps) {
  const { categories } = useCategories();
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedPayment, setSelectedPayment] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const hasActiveFilters = Boolean(selectedCategory || selectedPayment || searchTerm);

  const resetFilters = () => {
    setSelectedCategory('');
    setSelectedPayment('');
    setSearchTerm('');
  };

  const filteredPosts = posts.filter((post) => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !normalizedSearch ||
      post.name.toLowerCase().includes(normalizedSearch) ||
      post.description.toLowerCase().includes(normalizedSearch);

    const matchesCategory =
      !selectedCategory || post.category?.postCategoryId === Number(selectedCategory);
    const matchesPayment =
      !selectedPayment || post.paymentType === selectedPayment;

    return matchesSearch && matchesCategory && matchesPayment;
  });

  const getPostsCountLabel = (count: number) => {
    if (count === 1) return '1 příspěvek';
    if (count >= 2 && count <= 4) return `${count} příspěvky`;
    return `${count} příspěvků`;
  };

  return (
    <div className="post-list-wrapper">
      <div className="post-filter-panel">
        <div className="post-filter-top">
          <div className="search-input-wrapper">
            <span className="search-input-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>
            <input
              type="text"
              className="search-input"
              placeholder="Hledat podle názvu nebo popisu..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Hledat v příspěvcích"
            />
            {searchTerm && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchTerm('')}
                aria-label="Vymazat hledaný text"
                title="Vymazat hledání"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
          </div>

          <div className="category-select-wrapper">
            <span className="category-select-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                <line x1="7" y1="7" x2="7.01" y2="7" />
              </svg>
            </span>
            <select
              className="category-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filtrovat podle kategorie"
            >
              <option value="">Všechny kategorie</option>
              {categories.map((cat) => (
                <option key={cat.postCategoryId} value={cat.postCategoryId}>
                  {cat.name}
                </option>
              ))}
            </select>
            <span className="category-select-chevron" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </span>
          </div>
        </div>

        <div className="post-filter-bottom">
          <div className="payment-filter-group" role="group" aria-label="Typ platby">
            <span className="payment-filter-label">Platba:</span>
            {PAYMENT_OPTIONS.map((opt) => {
              const isActive = selectedPayment === opt.value;
              return (
                <button
                  key={opt.value || 'all'}
                  type="button"
                  onClick={() => setSelectedPayment(opt.value)}
                  className={`payment-pill ${isActive ? opt.activeClass : ''}`}
                  aria-pressed={isActive}
                >
                  {opt.dotClass && <span className={`payment-dot ${opt.dotClass}`} aria-hidden="true" />}
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="post-filter-meta">
            <span className="post-results-count">
              {hasActiveFilters
                ? `Zobrazeno ${filteredPosts.length} z ${posts.length}`
                : getPostsCountLabel(posts.length)}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                className="filter-reset-btn"
                onClick={resetFilters}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                Zrušit filtry
              </button>
            )}
          </div>
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="post-empty-state">
          <div className="post-empty-icon" aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          <p>
            {posts.length === 0
              ? emptyMessage
              : 'Žádné příspěvky neodpovídají zvoleným filtrům.'}
          </p>
          {posts.length > 0 && hasActiveFilters && (
            <button
              type="button"
              className="post-empty-reset-btn"
              onClick={resetFilters}
            >
              Zrušit všechny filtry
            </button>
          )}
        </div>
      ) : (
        <div className="post-table-container">
          <div className="post-table-header">
            <div className="col-name">název</div>
            <div className="col-category">kategorie</div>
            <div className="col-payment">typ platby</div>
          </div>
          <div className="post-table-body">
            {filteredPosts.map((post, index) => (
              <PostRow key={post.postId} post={post} index={index} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
