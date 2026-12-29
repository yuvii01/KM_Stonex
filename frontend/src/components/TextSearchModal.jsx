import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { CSV_PRODUCTS, ROYAL_GEM_STONE_PRODUCTS } from '../utils/constants';
import '../styles/visual-search.css';

function normalizeSearchText(text) {
  return String(text || '')
    .trim()
    .replace(/^[.,!?;:।'"`\s]+|[.,!?;:।'"`\s]+$/g, '')
    .replace(/\s+/g, ' ');
}

export default function TextSearchModal({
  isOpen,
  onClose,
  initialQuery,
  onQueryChange,
  onVoiceSearch,
  isListening
}) {
  const navigate = useNavigate();
  const [query, setQuery] = useState(normalizeSearchText(initialQuery));

  useEffect(() => {
    if (isOpen) {
      setQuery(normalizeSearchText(initialQuery));
    }
  }, [isOpen, initialQuery]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const allSearchableProducts = useMemo(() => {
    const seen = new Set();
    const merged = [];
    for (const item of [...CSV_PRODUCTS, ...ROYAL_GEM_STONE_PRODUCTS]) {
      const key = (item?.name || '').trim().toLowerCase();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      merged.push(item);
    }
    return merged;
  }, []);

  const cleanQuery = normalizeSearchText(query);

  const getMatchScore = (product, searchQuery) => {
    const normalized = searchQuery.toLowerCase();
    if (normalized.length < 2) return 0;

    const lowerName = (product.name || '').toLowerCase();
    const aliases = Array.isArray(product.aliases) ? product.aliases.map((a) => a.toLowerCase()) : [];
    const lowerCat = (product.category || '').toLowerCase();
    const lowerMat = (product.material || '').toLowerCase();
    const combinedMeta = `${lowerName} ${aliases.join(' ')} ${lowerCat} ${lowerMat}`.trim();

    if (lowerName === normalized || aliases.includes(normalized)) return 120;
    if (lowerName.startsWith(normalized) || aliases.some((a) => a.startsWith(normalized))) return 105;
    if (lowerName.includes(normalized) || aliases.some((a) => a.includes(normalized))) return 90;

    const queryWords = normalized.split(' ').filter((w) => w.length > 0);
    if (queryWords.length === 0) return 0;

    const nameMatchesAll = queryWords.every((word) => lowerName.includes(word));
    if (nameMatchesAll) return 80;

    const combinedMatchesAll = queryWords.every((word) => combinedMeta.includes(word));
    if (combinedMatchesAll) return 70;

    let matchedWords = 0;
    for (const word of queryWords) {
      if (combinedMeta.includes(word)) {
        matchedWords++;
      }
    }

    if (matchedWords > 0) {
      return Math.round((matchedWords / queryWords.length) * 55);
    }

    return 0;
  };

  const topMatches = useMemo(() => {
    if (cleanQuery.length < 2) return [];
    return allSearchableProducts
      .map((product, index) => ({
        product,
        index,
        score: getMatchScore(product, cleanQuery)
      }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.index - b.index))
      .slice(0, 8)
      .map((entry) => entry.product);
  }, [allSearchableProducts, cleanQuery]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="km-spotlight-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search stone collections"
    >
      <div className="km-spotlight-card" onClick={(e) => e.stopPropagation()}>
        <div className="km-spotlight-header">
          <div className="km-spotlight-input-box">
            <input
              type="text"
              className="km-spotlight-input"
              value={query}
              onChange={(e) => {
                const val = e.target.value;
                setQuery(val);
                if (onQueryChange) onQueryChange(val);
              }}
              placeholder={
                isListening
                  ? 'Listening for stone name...'
                  : 'Search Exclusive Marble Collections (Products only)'
              }
              autoFocus
            />

            <div className="km-spotlight-input-tools">
              {onVoiceSearch && (
                <button
                  type="button"
                  className={`km-search-tool-btn ${isListening ? 'listening' : ''}`}
                  onClick={onVoiceSearch}
                  title="Voice Search"
                  aria-label="Voice Search"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                    <line x1="12" y1="19" x2="12" y2="22" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          <button
            type="button"
            className="km-spotlight-close"
            onClick={onClose}
            aria-label="Close search"
            title="Close"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="km-spotlight-body">
          {cleanQuery.length < 2 ? (
            <p className="km-spotlight-hint">Type at least 2 characters...</p>
          ) : topMatches.length === 0 ? (
            <p className="km-spotlight-hint">No matching stone products found for &ldquo;{cleanQuery}&rdquo;.</p>
          ) : (
            <div className="km-spotlight-list" role="listbox" aria-label="Search suggestions">
              {topMatches.map((product, idx) => {
                const badgeLabel = product.category || product.material || 'Natural Stone';
                return (
                  <button
                    key={`${product.name}-${idx}`}
                    type="button"
                    className="km-spotlight-row"
                    role="option"
                    onClick={() => {
                      onClose();
                      navigate(`/products/${encodeURIComponent(product.name)}`, { state: { product } });
                    }}
                  >
                    <img src={product.image}
                      alt={product.name}
                      className="km-spotlight-thumb"
                      loading="lazy" decoding="async" />
                    <span className="km-spotlight-meta">
                      <span className="km-spotlight-title-line">
                        <span className="km-spotlight-title">{product.name}</span>
                        <span className="km-spotlight-badge">{badgeLabel}</span>
                      </span>
                      <span className="km-spotlight-sub">Product</span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
