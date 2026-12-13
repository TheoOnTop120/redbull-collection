import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Minus,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import './App.css';

type Can = {
  id: string;
  name: string;
  family: string;
  edition: string;
  flavor: string;
  color: string;
  colorName: string;
  colorRank: number;
  image: string | null;
  source: string;
  sugarfree?: boolean;
};

const official = 'https://www.redbull.com/gb-en/energydrink/products/';
const imageBase =
  'https://www.redbull.com/energydrink/v1/resources/storyblok/images/f/287059/528x1348/';
const cans: Can[] = [
  {
    id: 'original-250',
    name: 'Red Bull Energy Drink',
    family: 'Classique',
    edition: 'Original',
    flavor: 'Original',
    color: '#237fce',
    colorName: 'Bleu',
    colorRank: 4,
    image: `${imageBase}53e078bcb9/gb_ed_250ml_energy-drink_country_rgb__cold_closed_front_com_full.png/m/400x0`,
    source: `${official}red-bull-energy-drink`,
  },
  {
    id: 'sugarfree-250',
    name: 'Red Bull Sugarfree',
    family: 'Sans sucre',
    edition: 'Sugarfree',
    flavor: 'Original sans sucre',
    color: '#d9dce1',
    colorName: 'Argent',
    colorRank: 6,
    image: `${imageBase}4b21f6a617/gb_sf_250ml_sugarfree_country_rgb__cold_closed_front_com_full.png/m/400x0`,
    source: `${official}red-bull-sugarfree`,
    sugarfree: true,
  },
  {
    id: 'zero-250',
    name: 'Red Bull Zero',
    family: 'Sans sucre',
    edition: 'Zero',
    flavor: 'Original sans sucre',
    color: '#343e48',
    colorName: 'Gris',
    colorRank: 7,
    image: `${imageBase}e4d03d54d0/int_zr_250ml_energy-drink_country__cold_closed_front_com_full.png/m/400x0`,
    source: `${official}red-bull-zero`,
    sugarfree: true,
  },
  {
    id: 'red-watermelon-250',
    name: 'Red Bull Red Edition',
    family: 'Éditions',
    edition: 'Red Edition',
    flavor: 'Pastèque',
    color: '#d84145',
    colorName: 'Rouge',
    colorRank: 0,
    image: `${imageBase}f2a9093e5b/gb_wm_250ml_the-red-edition_country_rgb_master_cold_closed_front_com_full.png/m/400x0`,
    source: `${official}red-bull-red-edition`,
  },
  {
    id: 'yellow-citrus-250',
    name: 'Red Bull Yellow Edition',
    family: 'Éditions',
    edition: 'Yellow Edition',
    flavor: 'Agrumes',
    color: '#e5c335',
    colorName: 'Jaune',
    colorRank: 2,
    image:
      'https://www.redbull.com/energydrink/v1/resources/storyblok/images/f/287059/870x2200/15dc879613/gb_sl_250ml_ac_the-yellow-edition_country_rgb_advertising-can_cold_closed_front_com_25.png/m/400x0',
    source: `${official}red-bull-yellow-edition`,
  },
  {
    id: 'tropical-fruits-250',
    name: 'Red Bull Tropical Edition',
    family: 'Éditions',
    edition: 'Tropical Edition',
    flavor: 'Fruits tropicaux',
    color: '#e6b83d',
    colorName: 'Or',
    colorRank: 1,
    image: `${imageBase}6684e26f2e/gb_yl_250ml_the-tropical-edition_country_rgb__cold_closed_front_com_full.png/m/400x0`,
    source: `${official}red-bull-tropical-edition`,
  },
  {
    id: 'apricot-strawberry-250',
    name: 'Red Bull Apricot Edition',
    family: 'Éditions',
    edition: 'Apricot Edition',
    flavor: 'Abricot & fraise',
    color: '#e48747',
    colorName: 'Corail',
    colorRank: 1.5,
    image: `${imageBase}52dfdb8e0d/gb_as_250ml_the-apricot-edition_country_rgb_master_cold_closed_front_com_full.png/m/400x0`,
    source: `${official}red-bull-apricot-edition`,
  },
  {
    id: 'ruby-pear-250',
    name: 'Red Bull Ruby Edition',
    family: 'Éditions',
    edition: 'Ruby Edition',
    flavor: 'Poire épicée',
    color: '#b04a62',
    colorName: 'Rose',
    colorRank: 0.5,
    image: `${imageBase}92fd5d883a/gb_pc_250ml_the-ruby-edition_country_rgb__cold_closed_front_com_full.png/m/400x0`,
    source: `${official}red-bull-ruby-edition`,
  },
  {
    id: 'cherry-sakura-250',
    name: 'Red Bull Cherry Edition',
    family: 'Éditions',
    edition: 'Cherry Edition',
    flavor: 'Cerise & sakura',
    color: '#bb3449',
    colorName: 'Rouge cerise',
    colorRank: 0.25,
    image: `${imageBase}e643a7985c/gb_cs_250ml_ac_the-cherry-edition_country_rgb_packrq-5105_cold_closed_front_com_full.png/m/400x0`,
    source: `${official}red-bull-cherry-edition`,
  },
  {
    id: 'apple-ginger-250',
    name: 'Red Bull Apple Edition',
    family: 'Éditions',
    edition: 'Apple Edition',
    flavor: 'Pomme Fuji & gingembre',
    color: '#9eae46',
    colorName: 'Vert olive',
    colorRank: 3,
    image: `${imageBase}929a8c5e48/gb_fai_250ml_ac_the-apple-edition_country_rgb_packrq-3953_cold_closed_front_com_full.png/m/400x0`,
    source: `${official}red-bull-apple-edition`,
  },
  {
    id: 'green-curuba-250',
    name: 'Red Bull Green Edition',
    family: 'Éditions',
    edition: 'Green Edition',
    flavor: 'Curuba & fleur de sureau',
    color: '#58a56e',
    colorName: 'Vert',
    colorRank: 3.5,
    image: `${imageBase}c7434fa576/gb_ce_250ml_the-green-edition_country_rgb_packrq-1726_cold_closed_front_com_full.png/m/400x0`,
    source: `${official}red-bull-green-edition`,
  },
  {
    id: 'coconut-berry-250',
    name: 'Red Bull Coconut Edition',
    family: 'Éditions',
    edition: 'Coconut Edition',
    flavor: 'Noix de coco & fruits rouges',
    color: '#e4dfd2',
    colorName: 'Blanc',
    colorRank: 5,
    image: `${imageBase}d9e83d7f40/gb_cc_250ml_the-coconut-edition_country_rgb__cold_closed_front_com_full.png/m/400x0`,
    source: `${official}red-bull-coconut-edition`,
  },
  {
    id: 'blue-juneberry-250',
    name: 'Red Bull Blue Edition',
    family: 'Éditions',
    edition: 'Blue Edition',
    flavor: 'Juneberry',
    color: '#398bc5',
    colorName: 'Bleu',
    colorRank: 4.5,
    image: null,
    source: `${official}red-bull-blue-edition`,
  },
  {
    id: 'winter-pistachio-250',
    name: 'Red Bull Winter Edition',
    family: 'Saisonnières',
    edition: 'Winter Edition',
    flavor: 'Pistache & fruits rouges',
    color: '#d9a8bd',
    colorName: 'Rose pâle',
    colorRank: 0.75,
    image:
      'https://www.redbull.com/energydrink/v1/resources/storyblok/images/f/287059/870x2200/135dbb61e5/gb_pb_250ml_ac_the-winter-edition_country_rgb_packrq-4708_cold_closed_front_com_25.png/m/400x0',
    source: `${official}red-bull-winter-edition`,
  },
  {
    id: 'glacier-raspberry-250',
    name: 'Red Bull Glacier Edition',
    family: 'Saisonnières',
    edition: 'Glacier Edition',
    flavor: 'Framboise givrée',
    color: '#8bb8d1',
    colorName: 'Bleu glacier',
    colorRank: 5.5,
    image:
      'https://www.redbull.com/energydrink/v1/resources/storyblok/images/f/287059/870x2200/1f9a6d3121/gb_gi_250ml_ac_the-glacier-edition_country_rgb_packrq-4790_cold_closed_front_com_25.png/m/400x0',
    source: `${official}red-bull-glacier-edition`,
  },
  {
    id: 'peach-white-250',
    name: 'Red Bull Peach Edition',
    family: 'Éditions',
    edition: 'Peach Edition',
    flavor: 'Pêche blanche',
    color: '#e6a1a0',
    colorName: 'Pêche',
    colorRank: 0.8,
    image: null,
    source: `${official}red-bull-peach-edition`,
  },
  {
    id: 'ice-vanilla-250',
    name: 'Red Bull Ice Edition',
    family: 'Saisonnières',
    edition: 'Ice Edition',
    flavor: 'Vanille glacée & fruits rouges',
    color: '#9bb7dd',
    colorName: 'Bleu glacier',
    colorRank: 5.25,
    image: null,
    source: `${official}red-bull-ice-edition`,
  },
  {
    id: 'winter-sugarfree-250',
    name: 'Red Bull Winter Edition Sugarfree',
    family: 'Éditions sans sucre',
    edition: 'Winter Edition Sugarfree',
    flavor: 'Pistache & fruits rouges',
    color: '#d9a8bd',
    colorName: 'Rose pâle',
    colorRank: 0.75,
    image: null,
    source: `${official}red-bull-winter-edition-sugarfree`,
    sugarfree: true,
  },
  {
    id: 'yellow-sugarfree-250',
    name: 'Red Bull Yellow Edition Sugarfree',
    family: 'Éditions sans sucre',
    edition: 'Yellow Edition Sugarfree',
    flavor: 'Agrumes',
    color: '#e5c335',
    colorName: 'Jaune',
    colorRank: 2,
    image: null,
    source: `${official}red-bull-yellow-edition-sugarfree`,
    sugarfree: true,
  },
  {
    id: 'apple-sugarfree-250',
    name: 'Red Bull Apple Edition Sugarfree',
    family: 'Éditions sans sucre',
    edition: 'Apple Edition Sugarfree',
    flavor: 'Pomme Fuji & gingembre',
    color: '#9eae46',
    colorName: 'Vert olive',
    colorRank: 3,
    image: null,
    source: `${official}red-bull-apple-edition-sugarfree`,
    sugarfree: true,
  },
  {
    id: 'peach-sugarfree-250',
    name: 'Red Bull Peach Edition Sugarfree',
    family: 'Éditions sans sucre',
    edition: 'Peach Edition Sugarfree',
    flavor: 'Pêche blanche',
    color: '#e6a1a0',
    colorName: 'Pêche',
    colorRank: 0.8,
    image: null,
    source: `${official}red-bull-peach-edition-sugarfree`,
    sugarfree: true,
  },
  {
    id: 'ice-sugarfree-250',
    name: 'Red Bull Ice Edition Sugarfree',
    family: 'Éditions sans sucre',
    edition: 'Ice Edition Sugarfree',
    flavor: 'Vanille glacée & fruits rouges',
    color: '#9bb7dd',
    colorName: 'Bleu glacier',
    colorRank: 5.25,
    image: null,
    source: `${official}red-bull-ice-edition-sugarfree`,
    sugarfree: true,
  },
  {
    id: 'lilac-sugarfree-250',
    name: 'Red Bull Lilac Edition Sugarfree',
    family: 'Éditions sans sucre',
    edition: 'Lilac Edition Sugarfree',
    flavor: 'Saveur non documentée',
    color: '#a384bd',
    colorName: 'Lilas',
    colorRank: 6.5,
    image: null,
    source: `${official}red-bull-lilac-edition-sugarfree`,
    sugarfree: true,
  },
  {
    id: 'pink-sugarfree-250',
    name: 'Red Bull Pink Edition Sugarfree',
    family: 'Éditions sans sucre',
    edition: 'Pink Edition Sugarfree',
    flavor: 'Saveur non documentée',
    color: '#dc8da7',
    colorName: 'Rose',
    colorRank: 0.6,
    image: null,
    source: `${official}red-bull-pink-edition-sugarfree`,
    sugarfree: true,
  },
  {
    id: 'blue-sugarfree-250',
    name: 'Red Bull Blue Edition Sugarfree',
    family: 'Éditions sans sucre',
    edition: 'Blue Edition Sugarfree',
    flavor: 'Juneberry',
    color: '#398bc5',
    colorName: 'Bleu',
    colorRank: 4.5,
    image: null,
    source: `${official}red-bull-blue-edition-sugarfree`,
    sugarfree: true,
  },
  {
    id: 'coconut-sugarfree-250',
    name: 'Red Bull Coconut Edition Sugarfree',
    family: 'Éditions sans sucre',
    edition: 'Coconut Edition Sugarfree',
    flavor: 'Noix de coco & fruits rouges',
    color: '#e4dfd2',
    colorName: 'Blanc',
    colorRank: 5,
    image: null,
    source: `${official}red-bull-coconut-edition-sugarfree`,
    sugarfree: true,
  },
  {
    id: 'green-sugarfree-250',
    name: 'Red Bull Green Edition Sugarfree',
    family: 'Éditions sans sucre',
    edition: 'Green Edition Sugarfree',
    flavor: 'Curuba & fleur de sureau',
    color: '#58a56e',
    colorName: 'Vert',
    colorRank: 3.5,
    image: null,
    source: `${official}red-bull-green-edition-sugarfree`,
    sugarfree: true,
  },
  {
    id: 'ruby-sugarfree-250',
    name: 'Red Bull Ruby Edition Sugarfree',
    family: 'Éditions sans sucre',
    edition: 'Ruby Edition Sugarfree',
    flavor: 'Poire épicée',
    color: '#b04a62',
    colorName: 'Rose',
    colorRank: 0.5,
    image: null,
    source: `${official}red-bull-ruby-edition-sugarfree`,
    sugarfree: true,
  },
];

type SavedState = {
  quantities: Record<string, number>;
  order: string[];
  preferences: {
    page: 'catalogue' | 'rangement';
    family: string;
    colorFilter: string;
    ownedOnly: boolean;
    search: string;
  };
};
const storageKey = 'redbull-collection-v1';
const defaultPreferences: SavedState['preferences'] = {
  page: 'catalogue',
  family: 'Toutes',
  colorFilter: 'Toutes',
  ownedOnly: false,
  search: '',
};

function readSavedState(): SavedState {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<SavedState>;
      const preferences = parsed.preferences;
      return {
        quantities:
          parsed.quantities && typeof parsed.quantities === 'object' ? parsed.quantities : {},
        order: Array.isArray(parsed.order)
          ? parsed.order.filter((id): id is string => typeof id === 'string')
          : [],
        preferences:
          preferences && typeof preferences === 'object'
            ? { ...defaultPreferences, ...preferences }
            : defaultPreferences,
      };
    }
  } catch {
    // Ignore unavailable or malformed local data.
  }
  return { quantities: {}, order: [], preferences: defaultPreferences };
}

function App() {
  const [saved, setSaved] = useState(readSavedState);
  const [page, setPage] = useState<SavedState['preferences']['page']>(saved.preferences.page);
  const [search, setSearch] = useState(saved.preferences.search);
  const [family, setFamily] = useState(saved.preferences.family);
  const [ownedOnly, setOwnedOnly] = useState(saved.preferences.ownedOnly);
  const [colorFilter, setColorFilter] = useState(saved.preferences.colorFilter);
  const searchInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch {
      // Keep the collection usable when browser storage is unavailable.
    }
  }, [saved]);

  useEffect(() => {
    function handleSearchShortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInput.current?.focus();
      }
    }
    window.addEventListener('keydown', handleSearchShortcut);
    return () => window.removeEventListener('keydown', handleSearchShortcut);
  }, []);

  const totalCans = Object.values(saved.quantities).reduce(
    (sum, quantity) => sum + (Number(quantity) || 0),
    0,
  );
  const ownedCount = cans.filter((can) => (saved.quantities[can.id] ?? 0) > 0).length;
  const filtered = useMemo(
    () =>
      cans.filter((can) => {
        const searchMatch = `${can.name} ${can.edition} ${can.flavor} ${can.colorName}`
          .toLocaleLowerCase('fr')
          .includes(search.toLocaleLowerCase('fr'));
        const colorMatch =
          colorFilter === 'Toutes' ||
          can.colorName.toLocaleLowerCase('fr').includes(colorFilter.toLocaleLowerCase('fr'));
        return (
          searchMatch &&
          (family === 'Toutes' || can.family === family) &&
          (!ownedOnly || (saved.quantities[can.id] ?? 0) > 0) &&
          colorMatch
        );
      }),
    [family, search, ownedOnly, colorFilter, saved.quantities],
  );

  const shelf = useMemo(() => {
    const owned = cans.filter((can) => (saved.quantities[can.id] ?? 0) > 0);
    const orderIndex = new Map(saved.order.map((id, index) => [id, index]));
    return [...owned].sort((a, b) => {
      const indexA = orderIndex.get(a.id);
      const indexB = orderIndex.get(b.id);
      if (indexA !== undefined && indexB !== undefined) return indexA - indexB;
      if (indexA !== undefined) return -1;
      if (indexB !== undefined) return 1;
      return a.colorRank - b.colorRank || a.name.localeCompare(b.name);
    });
  }, [saved.quantities, saved.order]);

  function changeQuantity(id: string, delta: number) {
    setSaved((current) => ({
      ...current,
      quantities: {
        ...current.quantities,
        [id]: Math.max(0, (current.quantities[id] ?? 0) + delta),
      },
    }));
  }

  function moveCan(id: string, direction: -1 | 1) {
    const currentOrder = shelf.map((can) => can.id);
    const index = currentOrder.indexOf(id);
    const destination = index + direction;
    if (destination < 0 || destination >= currentOrder.length) return;
    [currentOrder[index], currentOrder[destination]] = [
      currentOrder[destination],
      currentOrder[index],
    ];
    setSaved((current) => ({ ...current, order: currentOrder }));
  }

  function resetCollection() {
    if (
      window.confirm(
        'Réinitialiser toutes les quantités, préférences et l’ordre de rangement ? Cette action est définitive.',
      )
    ) {
      setSaved({ quantities: {}, order: [], preferences: defaultPreferences });
      setPage('catalogue');
      setFamily('Toutes');
      setColorFilter('Toutes');
      setOwnedOnly(false);
      setSearch('');
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#catalogue" onClick={() => setPage('catalogue')}>
          <span className="brand-mark">RB</span>
          <span>
            RedBull<span className="brand-light">Collection</span>
          </span>
        </a>
        <div className="side-label">COLLECTION</div>
        <nav className="side-nav" aria-label="Navigation principale">
          <button
            className={page === 'catalogue' ? 'nav-item active' : 'nav-item'}
            onClick={() => {
              setPage('catalogue');
              setSaved((current) => ({
                ...current,
                preferences: { ...current.preferences, page: 'catalogue' },
              }));
            }}
          >
            <span className="nav-dot" />
            Catalogue <span className="nav-count">{cans.length}</span>
          </button>
          <button
            className={page === 'rangement' ? 'nav-item active' : 'nav-item'}
            onClick={() => {
              setPage('rangement');
              setSaved((current) => ({
                ...current,
                preferences: { ...current.preferences, page: 'rangement' },
              }));
            }}
          >
            <span className="nav-shelf" />
            Mon rangement <span className="nav-count">{ownedCount}</span>
          </button>
        </nav>
        <div className="sidebar-bottom">
          <span className="status-dot" />
          Sauvegarde locale active
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Ma collection</span>
            <span className="crumb-slash">/</span>
            <strong>{page === 'catalogue' ? 'Catalogue' : 'Mon rangement'}</strong>
          </div>
          <div className="top-actions">
            <span className="save-indicator">
              <Check size={14} /> Enregistré
            </span>
            <button
              className="icon-button reset-button"
              onClick={resetCollection}
              title="Réinitialiser la collection"
              aria-label="Réinitialiser la collection"
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </header>
        {page === 'catalogue' ? (
          <section className="content">
            <div className="page-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" />
                  CATALOGUE DES CANETTES
                </div>
                <h1>
                  La collection, <em>à vous.</em>
                </h1>
                <p className="subtitle">
                  Référencez chaque canette et composez votre propre collection.
                </p>
              </div>
              <div className="collection-stat">
                <strong>
                  {ownedCount}
                  <span> / {cans.length}</span>
                </strong>
                <small>références possédées</small>
                <div className="stat-track">
                  <i style={{ width: `${(ownedCount / cans.length) * 100}%` }} />
                </div>
              </div>
            </div>
            <div className="summary-strip">
              <div>
                <span className="summary-label">CANETTES EN COLLECTION</span>
                <strong>{totalCans}</strong>
              </div>
              <div className="summary-divider" />
              <div>
                <span className="summary-label">RÉFÉRENCES</span>
                <strong>
                  {ownedCount}
                  <small> / {cans.length}</small>
                </strong>
              </div>
              <div className="summary-divider" />
              <div className="summary-note">
                <span className="live-dot" /> Quantités sauvegardées automatiquement
              </div>
            </div>
            <div className="toolbar">
              <label className="search-box">
                <Search size={17} />
                <input
                  ref={searchInput}
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setSaved((current) => ({
                      ...current,
                      preferences: { ...current.preferences, search: event.target.value },
                    }));
                  }}
                  placeholder="Rechercher une canette…"
                />
                <kbd>Ctrl K</kbd>
              </label>
              <div className="filter-select">
                <SlidersHorizontal size={15} />
                <select
                  aria-label="Filtrer par famille"
                  value={family}
                  onChange={(event) => {
                    setFamily(event.target.value);
                    setSaved((current) => ({
                      ...current,
                      preferences: { ...current.preferences, family: event.target.value },
                    }));
                  }}
                >
                  {[
                    'Toutes',
                    'Classique',
                    'Sans sucre',
                    'Éditions',
                    'Éditions sans sucre',
                    'Saisonnières',
                  ].map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
                <ChevronDown size={14} />
              </div>
              <label className="toggle-filter">
                <input
                  type="checkbox"
                  checked={ownedOnly}
                  onChange={(event) => {
                    setOwnedOnly(event.target.checked);
                    setSaved((current) => ({
                      ...current,
                      preferences: { ...current.preferences, ownedOnly: event.target.checked },
                    }));
                  }}
                />
                <span className="toggle-track" />
                <span>Possédées</span>
              </label>
            </div>
            <div className="catalogue-meta">
              <span>{filtered.length} références</span>
              <div className="color-filters">
                <span>Couleur</span>
                {['Toutes', 'Rouge', 'Jaune', 'Vert', 'Bleu', 'Argent', 'Blanc'].map((color) => (
                  <button
                    key={color}
                    className={colorFilter === color ? 'color-filter selected' : 'color-filter'}
                    onClick={() => {
                      setColorFilter(color);
                      setSaved((current) => ({
                        ...current,
                        preferences: { ...current.preferences, colorFilter: color },
                      }));
                    }}
                  >
                    {color !== 'Toutes' && (
                      <i
                        className="color-swatch"
                        style={{
                          backgroundColor:
                            cans.find((can) => can.colorName === color)?.color ?? '#888',
                        }}
                      />
                    )}
                    {color}
                  </button>
                ))}
              </div>
            </div>
            {filtered.length ? (
              <div className="can-grid">
                {filtered.map((can) => (
                  <CanCard
                    key={can.id}
                    can={can}
                    quantity={saved.quantities[can.id] ?? 0}
                    onChange={changeQuantity}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-results">
                <Search size={24} />
                <strong>Aucune référence trouvée</strong>
                <span>Essayez un autre nom ou modifiez les filtres.</span>
              </div>
            )}
            <footer className="source-note">
              Références et visuels issus des pages produits officielles Red Bull. Le catalogue est
              évolutif ; certaines références internationales ou historiques restent à documenter.
            </footer>
          </section>
        ) : (
          <section className="content shelf-page">
            <div className="page-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-line" />
                  VOTRE SÉLECTION
                </div>
                <h1>
                  Mon <em>rangement.</em>
                </h1>
                <p className="subtitle">
                  Une proposition ordonnée par couleur, ajustable à votre goût.
                </p>
              </div>
              <button
                className="auto-order"
                onClick={() => setSaved((current) => ({ ...current, order: [] }))}
              >
                <SlidersHorizontal size={15} /> Trier par couleur
              </button>
            </div>
            <div className="shelf-overview">
              <div>
                <strong>{totalCans}</strong>
                <span>canettes au total</span>
              </div>
              <div>
                <strong>{ownedCount}</strong>
                <span>références différentes</span>
              </div>
              <div className="gradient-key">
                <span /> Dégradé chromatique
              </div>
            </div>
            {shelf.length ? (
              <div className="shelf-board">
                <div className="shelf-caption">
                  <span>ÉTAGÈRE PRINCIPALE</span>
                  <span>{totalCans} canettes</span>
                </div>
                <div className="shelf-scroll">
                  <div className="shelf-cans">
                    {shelf.map((can, index) => {
                      const quantity = saved.quantities[can.id] ?? 0;
                      return (
                        <div className="shelf-item" key={can.id}>
                          <div className="shelf-can-stack">
                            {can.image ? (
                              <div className="can-stack-images">
                                {Array.from({ length: Math.min(quantity, 3) }, (_, copy) => (
                                  <img
                                    key={copy}
                                    src={can.image!}
                                    alt={copy === 0 ? can.name : ''}
                                    aria-hidden={copy > 0}
                                    style={{ left: `${copy * 13}px`, zIndex: copy + 1 }}
                                  />
                                ))}
                              </div>
                            ) : (
                              <div className="can-missing shelf-missing">
                                Image
                                <br />
                                indisponible
                              </div>
                            )}
                            {quantity > 3 && <span className="stack-count">×{quantity}</span>}
                          </div>
                          <div className="shelf-item-name">{can.edition}</div>
                          <div className="shelf-order">
                            <button
                              onClick={() => moveCan(can.id, -1)}
                              disabled={index === 0}
                              aria-label={`Déplacer ${can.edition} vers la gauche`}
                              title="Déplacer vers la gauche"
                            >
                              <ArrowLeft size={13} />
                            </button>
                            <button
                              onClick={() => moveCan(can.id, 1)}
                              disabled={index === shelf.length - 1}
                              aria-label={`Déplacer ${can.edition} vers la droite`}
                              title="Déplacer vers la droite"
                            >
                              <ArrowRight size={13} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="shelf-plank" />
                </div>
                <div className="shelf-footnote">
                  Chaque doublon est représenté jusqu’à trois unités ; le total exact est indiqué
                  au-delà.
                </div>
              </div>
            ) : (
              <div className="empty-shelf">
                <div className="empty-shelf-icon">
                  <SlidersHorizontal size={25} />
                </div>
                <h2>Votre étagère est encore vide</h2>
                <p>
                  Ajoutez vos premières canettes depuis le catalogue. Le dégradé se composera
                  automatiquement.
                </p>
                <button
                  className="primary-button"
                  onClick={() => {
                    setPage('catalogue');
                    setSaved((current) => ({
                      ...current,
                      preferences: { ...current.preferences, page: 'catalogue' },
                    }));
                  }}
                >
                  Parcourir le catalogue
                </button>
              </div>
            )}
            <div className="shelf-tip">
              <span className="tip-mark">i</span>
              <p>
                Les quantités sont prises en compte dès leur modification. Utilisez les flèches pour
                affiner manuellement la composition.
              </p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

function CanCard({
  can,
  quantity,
  onChange,
}: {
  can: Can;
  quantity: number;
  onChange: (id: string, delta: number) => void;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <article className={quantity > 0 ? 'can-card owned' : 'can-card'}>
      <div className="can-visual" style={{ '--can-color': can.color } as React.CSSProperties}>
        {can.image && !imageFailed ? (
          <img src={can.image} alt={can.name} loading="lazy" onError={() => setImageFailed(true)} />
        ) : (
          <div className="can-missing">
            <span className="missing-icon">◫</span>
            <span>Image indisponible</span>
            <a href={can.source} target="_blank" rel="noreferrer">
              Voir la référence ↗
            </a>
          </div>
        )}
        {quantity > 0 && (
          <span className="owned-badge">
            <Check size={11} /> Possédée
          </span>
        )}
        <span className="can-id">{can.id.toUpperCase()}</span>
      </div>
      <div className="can-details">
        <div className="can-family">
          {can.family}
          <i style={{ background: can.color }} />
        </div>
        <h2>{can.edition}</h2>
        <p className="can-name">{can.name}</p>
        <div className="can-flavor">
          {can.flavor}
          {can.sugarfree && <span className="sugar-tag">SANS SUCRE</span>}
        </div>
        <div className="card-bottom">
          <div className="color-name">
            <i style={{ backgroundColor: can.color }} />
            {can.colorName}
          </div>
          <div className="quantity-control">
            <button
              onClick={() => onChange(can.id, -1)}
              disabled={quantity === 0}
              aria-label={`Retirer une ${can.edition}`}
              title="Retirer une canette"
            >
              <Minus size={13} />
            </button>
            <span className={quantity > 0 ? 'quantity owned-quantity' : 'quantity'}>
              {quantity}
            </span>
            <button
              onClick={() => onChange(can.id, 1)}
              aria-label={`Ajouter une ${can.edition}`}
              title="Ajouter une canette"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default App;
