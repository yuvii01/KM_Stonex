import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { useDemand } from '../context/DemandContext';
import { useDbProducts } from '../utils/useDbProducts';
import {
  EXPORT_GRANITE_CATALOG,
  EXPORT_FINISHES,
  EXPORT_METADATA,
  INCOTERM_OPTIONS,
  PACKING_OPTIONS,
  SQM_TO_SQFT,
  THICKNESS_OPTIONS,
  calculateExportLine,
  formatVideoEmbedUrl
} from '../utils/exportData';
import '../styles/ExportQuoteSheet.css';

const createRowId = () => `row-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

function parseSlabSize(slabSizeStr) {
  if (!slabSizeStr) return { lengthCm: 300, heightCm: 170 };
  const match = String(slabSizeStr).match(/(\d{2,3})\s*[x×]\s*(\d{2,3})/i);
  if (match) {
    return { lengthCm: Number(match[1]), heightCm: Number(match[2]) };
  }
  return { lengthCm: 300, heightCm: 170 };
}

function buildQuoteRow(item, overrides = {}) {
  const { lengthCm, heightCm } = parseSlabSize(item?.slabDimensions || item?.slabSize);
  const finishVal = Array.isArray(item?.finish)
    ? item.finish[0] || 'Polished'
    : item?.defaultFinish || item?.finish || 'Polished';

  return {
    id: createRowId(),
    name: item?.name || 'Custom Granite Slab',
    image: item?.image || item?.images?.[0] || '/granite_images/Absolute Black Granite.webp',
    lotNumber: item?.lotNumber || '',
    hsCode: item?.hsCode || EXPORT_METADATA.hsCodeSlabs,
    thicknessCm: overrides.thicknessCm || '2',
    finish: overrides.finish || finishVal,
    lengthCm: overrides.lengthCm || lengthCm,
    heightCm: overrides.heightCm || heightCm,
    slabCount: overrides.slabCount !== undefined ? overrides.slabCount : 45,
    priceUsdSqm: item?.fobUsdSqm !== undefined ? String(item.fobUsdSqm || '') : ''
  };
}

function getDefaultQuoteNumber() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `KMS-EXP-${y}${m}${day}-01`;
}

function getDefaultValidUntil() {
  const d = new Date();
  d.setDate(d.getDate() + 15);
  return d.toISOString().split('T')[0];
}

export default function ExportQuoteSheet({ defaultTab }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { demands, addDemand } = useDemand();
  const dbGranites = useDbProducts('Granite', EXPORT_GRANITE_CATALOG);

  const resolvedInitialTab =
    defaultTab ||
    (location.pathname.includes('export-quote') || searchParams.get('tab') === 'quote'
      ? 'quote'
      : 'catalog');

  const [activeTab, setActiveTab] = useState(resolvedInitialTab);
  const [selectedColor, setSelectedColor] = useState('All');
  const [catalogThickness, setCatalogThickness] = useState('2');
  const [catalogFinish, setCatalogFinish] = useState('Polished');
  const [catalogSearch, setCatalogSearch] = useState('');
  const [videoModalItem, setVideoModalItem] = useState(null);
  const [addStoneValue, setAddStoneValue] = useState('');
  const [notice, setNotice] = useState('');

  // Merge DB granite products with verified local catalog so videoUrl / lotNumber / export fields pass through
  const catalogList = useMemo(() => {
    const map = new Map();
    EXPORT_GRANITE_CATALOG.forEach((item) => {
      map.set(item.name.toLowerCase(), { ...item });
    });
    if (Array.isArray(dbGranites)) {
      dbGranites.forEach((dbItem) => {
        if (!dbItem?.name) return;
        const key = dbItem.name.toLowerCase();
        const existing = map.get(key) || {};
        const safeImg =
          existing.image ||
          (dbItem.image && !String(dbItem.image).includes('regattagranitesindia.com') ? dbItem.image : '') ||
          (Array.isArray(dbItem.images) && dbItem.images[0] ? dbItem.images[0] : '') ||
          '/granite_images/Absolute Black Granite.webp';

        map.set(key, {
          ...existing,
          ...dbItem,
          color: existing.color || dbItem.colorCategory || dbItem.category || 'Granite',
          image: safeImg,
          hsCode: dbItem.hsCode || existing.hsCode || EXPORT_METADATA.hsCodeSlabs,
          slabSize: dbItem.slabDimensions || existing.slabSize || '300 × 175 cm',
          defaultFinish:
            (Array.isArray(dbItem.finish) ? dbItem.finish[0] : dbItem.finish) ||
            existing.defaultFinish ||
            'Polished',
          videoUrl: dbItem.videoUrl || existing.videoUrl || '',
          lotNumber: dbItem.lotNumber || existing.lotNumber || '',
          fobUsdSqm: dbItem.fobUsdSqm || ''
        });
      });
    }
    return Array.from(map.values());
  }, [dbGranites]);

  const colorOptions = useMemo(() => {
    const set = new Set(['All']);
    EXPORT_GRANITE_CATALOG.forEach((g) => set.add(g.color));
    return Array.from(set);
  }, []);

  const filteredCatalog = useMemo(() => {
    return catalogList.filter((item) => {
      const colorOk =
        selectedColor === 'All' ||
        String(item.color || '').toLowerCase() === selectedColor.toLowerCase();
      const q = catalogSearch.trim().toLowerCase();
      const searchOk =
        !q ||
        String(item.name || '').toLowerCase().includes(q) ||
        String(item.origin || '').toLowerCase().includes(q) ||
        String(item.color || '').toLowerCase().includes(q);
      return colorOk && searchOk;
    });
  }, [catalogList, selectedColor, catalogSearch]);

  // Quote header & commercial terms
  const [quoteMeta, setQuoteMeta] = useState({
    quoteNumber: getDefaultQuoteNumber(),
    date: new Date().toISOString().split('T')[0],
    validUntil: getDefaultValidUntil(),
    buyerCompany: '',
    buyerContact: '',
    buyerCountry: '',
    destinationPort: '',
    incoterms: INCOTERM_OPTIONS[0],
    packing: PACKING_OPTIONS[0],
    leadTime: EXPORT_METADATA.defaultLeadTime,
    moq: EXPORT_METADATA.defaultMoq,
    paymentTerms: EXPORT_METADATA.defaultPaymentTerms,
    maxStoneMt: EXPORT_METADATA.defaultMaxStoneMt,
    packingWeightMt: EXPORT_METADATA.defaultPackingWeightMt,
    notes: 'Tolerance: ±1 mm thickness. Natural stone shows inherent vein & shade variation; pre-shipment natural-light lot photos & SGS/BV inspection available before container sealing.'
  });

  // Initialize quote rows from URL ?stone=, DemandContext, or 2 clear defaults
  const [rows, setRows] = useState(() => {
    const stoneParam = searchParams.get('stone');
    const thicknessParam = searchParams.get('thickness');
    const finishParam = searchParams.get('finish');

    if (stoneParam) {
      const found =
        EXPORT_GRANITE_CATALOG.find((g) => g.name.toLowerCase() === stoneParam.toLowerCase()) || {
          name: stoneParam,
          image: '/granite_images/Absolute Black Granite.webp',
          slabSize: '300 × 175 cm',
          defaultFinish: finishParam || 'Polished'
        };
      return [
        buildQuoteRow(found, {
          thicknessCm: thicknessParam === '3' ? '3' : '2',
          finish: finishParam || found.defaultFinish,
          slabCount: thicknessParam === '3' ? 58 : 84
        })
      ];
    }

    if (demands && demands.length > 0) {
      return demands.map((d) =>
        buildQuoteRow(d, {
          slabCount: Math.max(20, Math.floor(84 / demands.length))
        })
      );
    }

    return [
      buildQuoteRow(EXPORT_GRANITE_CATALOG[0], { thicknessCm: '2', slabCount: 40 }),
      buildQuoteRow(EXPORT_GRANITE_CATALOG[4], { thicknessCm: '2', slabCount: 40 })
    ];
  });

  useEffect(() => {
    setActiveTab(resolvedInitialTab);
  }, [resolvedInitialTab]);

  // If URL ?stone= changes on navigation
  useEffect(() => {
    const stoneParam = searchParams.get('stone');
    const thicknessParam = searchParams.get('thickness');
    const finishParam = searchParams.get('finish');
    if (stoneParam) {
      const matched = catalogList.find((g) => g.name.toLowerCase() === stoneParam.toLowerCase());
      setRows((prev) => {
        if (prev.some((r) => r.name.toLowerCase() === stoneParam.toLowerCase())) return prev;
        return [
          ...prev,
          buildQuoteRow(matched || { name: stoneParam }, {
            thicknessCm: thicknessParam === '3' ? '3' : '2',
            finish: finishParam || matched?.defaultFinish || 'Polished',
            slabCount: thicknessParam === '3' ? 58 : 84
          })
        ];
      });
    }
  }, [searchParams, catalogList]);

  const showToast = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3000);
  };

  const handleMetaChange = (field, value) => {
    setQuoteMeta((prev) => ({ ...prev, [field]: value }));
  };

  const updateRow = (id, field, value) => {
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        if (field === 'priceUsdSqft') {
          const parsed = value === '' ? '' : Number(value);
          const converted =
            parsed !== '' && !isNaN(parsed) ? (parsed * SQM_TO_SQFT).toFixed(2) : '';
          return { ...row, priceUsdSqm: converted };
        }
        return { ...row, [field]: value };
      })
    );
  };

  const removeRow = (id) => {
    setRows((prev) => prev.filter((row) => row.id !== id));
  };

  const handleAddStoneToQuote = (item, goToQuote = false) => {
    setRows((prev) => {
      const exists = prev.some((r) => r.name.toLowerCase() === item.name.toLowerCase());
      if (exists) return prev;
      return [
        ...prev,
        buildQuoteRow(item, {
          thicknessCm: catalogThickness,
          finish: catalogFinish,
          slabCount: catalogThickness === '3' ? 30 : 42
        })
      ];
    });
    if (!demands.some((d) => d.name === item.name)) {
      addDemand({
        name: item.name,
        image: item.image,
        color: item.color,
        finish: catalogFinish,
        thickness: `${catalogThickness} cm`
      });
    }
    showToast(`Added ${item.name} (${catalogThickness} cm, ${catalogFinish}) to Export Quote Sheet`);
    if (goToQuote) {
      setActiveTab('quote');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleImportDemands = () => {
    if (!demands || demands.length === 0) {
      showToast('No items in your saved portfolio yet. Add stones from the Catalog tab.');
      return;
    }
    setRows((prev) => {
      const existingNames = new Set(prev.map((r) => r.name.toLowerCase()));
      const additions = demands
        .filter((d) => !existingNames.has(String(d.name || '').toLowerCase()))
        .map((d) => buildQuoteRow(d, { slabCount: 30 }));
      if (additions.length === 0) {
        showToast('All portfolio items are already in your Export Quote Sheet.');
        return prev;
      }
      showToast(`Imported ${additions.length} stone(s) from your saved portfolio.`);
      return [...prev, ...additions];
    });
  };

  const handleAddFromDropdown = () => {
    if (!addStoneValue) return;
    const found = catalogList.find((g) => g.name === addStoneValue);
    if (found) {
      setRows((prev) => [
        ...prev,
        buildQuoteRow(found, {
          thicknessCm: catalogThickness,
          finish: catalogFinish,
          slabCount: catalogThickness === '3' ? 30 : 42
        })
      ]);
      showToast(`Added ${found.name} row.`);
    }
    setAddStoneValue('');
  };

  const handleAddBlankRow = () => {
    setRows((prev) => [
      ...prev,
      buildQuoteRow(
        { name: 'Custom Granite Variety', image: '/granite_images/Absolute Black Granite.webp' },
        { thicknessCm: '2', finish: 'Polished', slabCount: 40 }
      )
    ]);
  };

  const computedRows = useMemo(() => {
    return rows.map((row) => ({
      ...row,
      calc: calculateExportLine(row)
    }));
  }, [rows]);

  const totals = useMemo(() => {
    return computedRows.reduce(
      (acc, { calc, slabCount }) => {
        acc.totalSlabs += Number(slabCount) || 0;
        acc.totalSqm += calc.totalSqm;
        acc.totalSqft += calc.totalSqft;
        acc.netStoneMt += calc.weightMt;
        if (calc.lineTotalUsd !== null) {
          acc.totalUsd += calc.lineTotalUsd;
          acc.pricedRows += 1;
        }
        return acc;
      },
      { totalSlabs: 0, totalSqm: 0, totalSqft: 0, netStoneMt: 0, totalUsd: 0, pricedRows: 0 }
    );
  }, [computedRows]);

  const maxStoneMt = Math.max(1, Number(quoteMeta.maxStoneMt) || 24);
  const packingWeightMt = Math.max(0, Number(quoteMeta.packingWeightMt) || 0);
  const grossContainerMt = totals.netStoneMt + (totals.totalSlabs > 0 ? packingWeightMt : 0);
  const loadPercent = Math.min(130, (totals.netStoneMt / maxStoneMt) * 100);
  const loadStatus =
    totals.netStoneMt > maxStoneMt
      ? 'over'
      : loadPercent >= 80
      ? 'optimal'
      : 'light';

  const handlePrintPdf = () => {
    setActiveTab('quote');
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const handleDownloadCsv = () => {
    const headers = [
      'Item #',
      'Granite Name',
      'Lot #',
      'HS Code',
      'Thickness (cm)',
      'Finish',
      'Slab Size (cm)',
      'Slab Count',
      'Area (sq.m)',
      'Area (sq.ft)',
      'Est. Weight (MT)',
      'Price (USD/sq.m)',
      'Price (USD/sq.ft)',
      'Line Total (USD)'
    ];
    const csvRows = [
      [`Quote #: ${quoteMeta.quoteNumber}`, `Incoterms: ${quoteMeta.incoterms}`, `Date: ${quoteMeta.date}`, `Valid Until: ${quoteMeta.validUntil}`],
      [`Exporter: ${EXPORT_METADATA.companyName}`, `Factory: ${EXPORT_METADATA.factoryAddress}`, `Packing: ${quoteMeta.packing}`],
      [`Buyer: ${quoteMeta.buyerCompany || '-'}`, `Country/Port: ${quoteMeta.buyerCountry || '-'} / ${quoteMeta.destinationPort || '-'}`, `Lead Time: ${quoteMeta.leadTime}`, `MOQ: ${quoteMeta.moq}`],
      [],
      headers,
      ...computedRows.map((r, i) => [
        i + 1,
        r.name,
        r.lotNumber || '-',
        r.hsCode,
        r.thicknessCm,
        r.finish,
        `${r.lengthCm}x${r.heightCm}`,
        r.slabCount,
        r.calc.totalSqm.toFixed(2),
        r.calc.totalSqft.toFixed(1),
        r.calc.weightMt.toFixed(2),
        r.calc.priceUsdSqm !== null ? r.calc.priceUsdSqm.toFixed(2) : 'TBD',
        r.calc.priceUsdSqft !== null ? r.calc.priceUsdSqft.toFixed(2) : 'TBD',
        r.calc.lineTotalUsd !== null ? r.calc.lineTotalUsd.toFixed(2) : 'On Request'
      ]),
      [],
      [
        'TOTAL',
        '',
        '',
        '',
        '',
        '',
        '',
        totals.totalSlabs,
        totals.totalSqm.toFixed(2),
        totals.totalSqft.toFixed(1),
        `${totals.netStoneMt.toFixed(2)} MT net / ${grossContainerMt.toFixed(2)} MT gross`,
        '',
        '',
        totals.pricedRows > 0 ? totals.totalUsd.toFixed(2) : 'Price on Request'
      ]
    ];

    const escapeCsv = (val) => {
      const s = String(val ?? '');
      return s.includes(',') || s.includes('"') || s.includes('\n')
        ? `"${s.replace(/"/g, '""')}"`
        : s;
    };
    const csvContent = csvRows.map((r) => r.map(escapeCsv).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${quoteMeta.quoteNumber || 'KM-Stonex-Export-Quote'}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Export Quote Sheet CSV downloaded!');
  };

  const buildShareText = () => {
    const lines = computedRows.map((r, i) => {
      const priceText =
        r.calc.priceUsdSqm !== null
          ? `$${r.calc.priceUsdSqm.toFixed(2)}/m² ($${r.calc.priceUsdSqft.toFixed(2)}/sq.ft) = $${r.calc.lineTotalUsd.toFixed(2)}`
          : 'Price on Request';
      return `${i + 1}. ${r.name}${r.lotNumber ? ` [Lot: ${r.lotNumber}]` : ''} | ${r.thicknessCm} cm | ${r.finish} | ${r.lengthCm}×${r.heightCm} cm | ${r.slabCount} slabs (${r.calc.totalSqm.toFixed(1)} m² / ${r.calc.totalSqft.toFixed(0)} sq.ft, ~${r.calc.weightMt.toFixed(2)} MT) | ${priceText}`;
    });

    return (
      `*${EXPORT_METADATA.companyName} — EXPORT QUOTE SHEET (${quoteMeta.incoterms})*\n` +
      `Ref: ${quoteMeta.quoteNumber} | Date: ${quoteMeta.date} | Valid Until: ${quoteMeta.validUntil}\n` +
      `Factory: ${EXPORT_METADATA.factoryAddress}\n\n` +
      (quoteMeta.buyerCompany || quoteMeta.buyerCountry
        ? `*Buyer:* ${quoteMeta.buyerCompany || '-'} (${quoteMeta.buyerCountry || '-'}) | Port: ${quoteMeta.destinationPort || '-'}\n\n`
        : '') +
      `*Selected Granite Slabs:*\n${lines.join('\n')}\n\n` +
      `*Container Summary (20 ft):*\n` +
      `• Total Slabs: ${totals.totalSlabs}\n` +
      `• Total Area: ${totals.totalSqm.toFixed(2)} sq.m (${totals.totalSqft.toFixed(1)} sq.ft)\n` +
      `• Est. Weight: ${totals.netStoneMt.toFixed(2)} MT net / ${grossContainerMt.toFixed(2)} MT gross\n` +
      `• Packing: ${quoteMeta.packing}\n` +
      `• Lead Time: ${quoteMeta.leadTime}\n` +
      `• MOQ: ${quoteMeta.moq}\n` +
      `• Payment: ${quoteMeta.paymentTerms}\n` +
      (totals.pricedRows > 0
        ? `• *Quoted Total (${quoteMeta.incoterms}):* USD $${totals.totalUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n`
        : `• *Pricing:* Please share best ${quoteMeta.incoterms} USD/sq.m & USD/sq.ft quotation.\n`)
    );
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(buildShareText());
    window.open(`https://wa.me/91${EXPORT_METADATA.phone}?text=${text}`, '_blank');
  };

  const handleEmailShare = () => {
    const subject = encodeURIComponent(
      `${EXPORT_METADATA.companyName} Export Quote Sheet (${quoteMeta.incoterms}) — ${quoteMeta.quoteNumber}`
    );
    const body = encodeURIComponent(buildShareText().replace(/\*/g, ''));
    window.open(`mailto:${EXPORT_METADATA.email}?subject=${subject}&body=${body}`, '_self');
  };

  const handleRequestLotVideo = (item) => {
    const text = encodeURIComponent(
      `Hello ${EXPORT_METADATA.companyName}, please share natural-light lot photos and a live walk-around video for ${item.name} (${catalogThickness} cm, ${catalogFinish}) available at your Kishangarh factory for export (${quoteMeta.incoterms}).`
    );
    window.open(`https://wa.me/91${EXPORT_METADATA.phone}?text=${text}`, '_blank');
  };

  const embeddedVideo = videoModalItem ? formatVideoEmbedUrl(videoModalItem.videoUrl) : null;

  return (
    <div className="exp-page">
      {/* ================= HERO BANNER (Screen only) ================= */}
      <section className="exp-hero no-print">
        <div className="exp-hero-overlay" />
        <div className="exp-hero-inner">
          <div className="exp-hero-pill">
            Direct Kishangarh Factory • Worldwide Export • FOB Mundra Port
          </div>
          <h1>Digital Export Catalog &amp; Quote Sheet</h1>
          <p>
            High-resolution granite lots, 2 cm / 3 cm export specifications, finish options,
            ISPM-15 fumigated packing, and live 20 ft container load estimation.
          </p>

          <div className="exp-tab-switch">
            <button
              type="button"
              className={`exp-tab-btn ${activeTab === 'catalog' ? 'active' : ''}`}
              onClick={() => setActiveTab('catalog')}
            >
              Digital Export Catalog ({filteredCatalog.length})
            </button>
            <button
              type="button"
              className={`exp-tab-btn ${activeTab === 'quote' ? 'active' : ''}`}
              onClick={() => setActiveTab('quote')}
            >
              FOB Mundra Quote Sheet ({rows.length})
            </button>
          </div>
        </div>
      </section>

      {notice && <div className="exp-toast no-print">{notice}</div>}

      <div className="exp-container">
        {/* ============================================================
            TAB 1: DIGITAL EXPORT CATALOG
        ============================================================ */}
        {activeTab === 'catalog' && (
          <div className="exp-catalog-view no-print">
            {/* Filter & Global Export Spec Bar */}
            <div className="exp-filter-bar">
              <div className="exp-filter-group">
                <label>Search Variety</label>
                <input
                  type="text"
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  placeholder="e.g. Black Galaxy, Alaska White..."
                  className="exp-input"
                />
              </div>

              <div className="exp-filter-group">
                <label>Export Thickness</label>
                <div className="exp-pill-group">
                  {THICKNESS_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={`exp-chip ${catalogThickness === opt.value ? 'active' : ''}`}
                      onClick={() => setCatalogThickness(opt.value)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="exp-filter-group">
                <label>Preferred Finish</label>
                <select
                  value={catalogFinish}
                  onChange={(e) => setCatalogFinish(e.target.value)}
                  className="exp-input"
                >
                  {EXPORT_FINISHES.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="exp-color-strip">
              {colorOptions.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`exp-color-pill ${selectedColor === c ? 'active' : ''}`}
                  onClick={() => setSelectedColor(c)}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Quick Export Container Reference */}
            <div className="exp-ref-strip">
              <div>
                <span className="exp-ref-label">Selected Thickness</span>
                <strong>{catalogThickness} cm ({catalogThickness === '2' ? '20' : '30'} mm)</strong>
              </div>
              <div>
                <span className="exp-ref-label">Approx. Weight</span>
                <strong>
                  {catalogThickness === '2' ? '~54 kg/m² (~5.0 kg/sq.ft)' : '~81 kg/m² (~7.5 kg/sq.ft)'}
                </strong>
              </div>
              <div>
                <span className="exp-ref-label">Est. 20 ft Container Load</span>
                <strong>
                  {catalogThickness === '2'
                    ? '~420–450 m² (80–95 slabs)'
                    : '~280–300 m² (55–65 slabs)'}
                </strong>
              </div>
              <div>
                <span className="exp-ref-label">HS Code (Worked Slabs)</span>
                <strong>{EXPORT_METADATA.hsCodeSlabs}</strong>
              </div>
            </div>

            {/* Product Grid */}
            <div className="exp-catalog-grid">
              {filteredCatalog.map((item) => {
                const inQuote = rows.some((r) => r.name.toLowerCase() === item.name.toLowerCase());
                return (
                  <article key={item.name} className="exp-card">
                    <div
                      className="exp-card-media"
                      onClick={() => navigate(`/products/${encodeURIComponent(item.name)}`)}
                    >
                      <img src={item.image} alt={item.name} loading="lazy" decoding="async" />
                      <span className="exp-card-hs">HS {item.hsCode || '6802.93'}</span>
                      <span className="exp-card-color">{item.color}</span>
                      {item.videoUrl ? (
                        <button
                          type="button"
                          className="exp-video-badge has-video"
                          onClick={(e) => {
                            e.stopPropagation();
                            setVideoModalItem(item);
                          }}
                        >
                          ▶ Natural-Light Video
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="exp-video-badge"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRequestLotVideo(item);
                          }}
                          title="Request live natural-light lot video on WhatsApp"
                        >
                          Request Lot Video
                        </button>
                      )}
                    </div>

                    <div className="exp-card-body">
                      <h3>{item.name}</h3>
                      <p className="exp-card-origin">
                        Origin: <strong>{item.origin || 'India'}</strong>
                        {item.lotNumber ? ` • Lot #${item.lotNumber}` : ''}
                      </p>

                      <div className="exp-card-specs">
                        <span>Thickness: <strong>2 cm / 3 cm</strong></span>
                        <span>Size: <strong>{item.slabSize || '300 × 175 cm'}</strong></span>
                        <span>Finish: <strong>{catalogFinish}</strong></span>
                      </div>

                      <div className="exp-card-actions">
                        <button
                          type="button"
                          className={`exp-btn ${inQuote ? 'exp-btn-added' : 'exp-btn-primary'}`}
                          onClick={() =>
                            inQuote ? setActiveTab('quote') : handleAddStoneToQuote(item)
                          }
                        >
                          {inQuote ? '✓ View in Quote Sheet' : '+ Add to Quote Sheet'}
                        </button>
                        <button
                          type="button"
                          className="exp-btn exp-btn-outline"
                          onClick={() =>
                            navigate(
                              `/products/${encodeURIComponent(item.name)}`,
                              { state: { product: item } }
                            )
                          }
                        >
                          Specs
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {filteredCatalog.length === 0 && (
              <div className="exp-empty-box">
                <h3>No matching granite varieties found</h3>
                <p>Clear your search or choose a different color filter.</p>
                <button
                  type="button"
                  className="exp-btn exp-btn-primary"
                  onClick={() => {
                    setSelectedColor('All');
                    setCatalogSearch('');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            )}

            {/* Factory Address & Export Trust Block */}
            <section className="exp-trust-section">
              <div className="exp-trust-grid">
                <div className="exp-trust-info">
                  <span className="exp-kicker">Verified Kishangarh Processing Facility</span>
                  <h2>{EXPORT_METADATA.companyName} — Est. {EXPORT_METADATA.established}</h2>
                  <p className="exp-trust-address">
                    <strong>Factory &amp; Stockyard:</strong> {EXPORT_METADATA.factoryAddress}
                  </p>
                  <ul className="exp-trust-list">
                    <li><strong>Primary Export Port:</strong> {EXPORT_METADATA.portOfLoading}</li>
                    <li><strong>Packing Standard:</strong> {EXPORT_METADATA.defaultPacking}</li>
                    <li><strong>Production Lead Time:</strong> {EXPORT_METADATA.defaultLeadTime}</li>
                    <li><strong>Minimum Order (MOQ):</strong> {EXPORT_METADATA.defaultMoq}</li>
                    <li><strong>Quality Inspection:</strong> Third-party SGS / Bureau Veritas inspection welcome before sealing</li>
                    <li><strong>Export Desk:</strong> +91-{EXPORT_METADATA.phone} • {EXPORT_METADATA.email}</li>
                  </ul>
                  <div className="exp-trust-actions">
                    <button
                      type="button"
                      className="exp-btn exp-btn-primary"
                      onClick={() => setActiveTab('quote')}
                    >
                      Open FOB Mundra Quote Sheet →
                    </button>
                    <a
                      href={EXPORT_METADATA.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="exp-btn exp-btn-outline"
                    >
                      Open Google Maps
                    </a>
                  </div>
                </div>

                <div className="exp-trust-map">
                  <iframe
                    src={EXPORT_METADATA.mapsEmbedUrl}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="KM Stonex Kishangarh Factory Location"
                  />
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ============================================================
            TAB 2: OFFICIAL EXPORT QUOTE SHEET (FOB MUNDRA)
            Printable to clean PDF via window.print()
        ============================================================ */}
        {activeTab === 'quote' && (
          <div className="exp-quote-wrapper">
            {/* Screen Action Toolbar */}
            <div className="exp-toolbar no-print">
              <div className="exp-toolbar-left">
                <button
                  type="button"
                  className="exp-btn exp-btn-outline"
                  onClick={() => setActiveTab('catalog')}
                >
                  ← Add More From Catalog
                </button>
                <button
                  type="button"
                  className="exp-btn exp-btn-outline"
                  onClick={handleImportDemands}
                >
                  Import Saved Portfolio ({demands.length})
                </button>
              </div>
              <div className="exp-toolbar-right">
                <button
                  type="button"
                  className="exp-btn exp-btn-outline"
                  onClick={handleDownloadCsv}
                >
                  Download CSV
                </button>
                <button
                  type="button"
                  className="exp-btn exp-btn-primary"
                  onClick={handlePrintPdf}
                >
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  className="exp-btn exp-btn-whatsapp"
                  onClick={handleWhatsAppShare}
                >
                  Send via WhatsApp
                </button>
                <button
                  type="button"
                  className="exp-btn exp-btn-dark"
                  onClick={handleEmailShare}
                >
                  Email Quote
                </button>
              </div>
            </div>

            {/* Official Printable Quote Sheet Document */}
            <div className="exp-sheet">
              {/* Sheet Header */}
              <div className="exp-sheet-header">
                <div className="exp-sheet-brand">
                  <h2>{EXPORT_METADATA.companyName}</h2>
                  <p className="exp-sheet-tagline">Natural Granite Manufacturer &amp; Exporter • Est. {EXPORT_METADATA.established}</p>
                  <p>{EXPORT_METADATA.factoryAddress}</p>
                  <p>Tel / WhatsApp: +91-{EXPORT_METADATA.phone} &nbsp;|&nbsp; Email: {EXPORT_METADATA.email}</p>
                </div>
                <div className="exp-sheet-docmeta">
                  <div className="exp-doc-title">EXPORT QUOTATION</div>
                  <div className="exp-doc-subtitle">{quoteMeta.incoterms}</div>
                  <div className="exp-doc-kv">
                    <span>Quote Ref:</span>
                    <input
                      type="text"
                      value={quoteMeta.quoteNumber}
                      onChange={(e) => handleMetaChange('quoteNumber', e.target.value)}
                      className="exp-inline-input"
                    />
                  </div>
                  <div className="exp-doc-kv">
                    <span>Date:</span>
                    <input
                      type="date"
                      value={quoteMeta.date}
                      onChange={(e) => handleMetaChange('date', e.target.value)}
                      className="exp-inline-input"
                    />
                  </div>
                  <div className="exp-doc-kv">
                    <span>Valid Until:</span>
                    <input
                      type="date"
                      value={quoteMeta.validUntil}
                      onChange={(e) => handleMetaChange('validUntil', e.target.value)}
                      className="exp-inline-input"
                    />
                  </div>
                </div>
              </div>

              {/* Buyer & Shipment Details */}
              <div className="exp-meta-grid">
                <div className="exp-meta-card">
                  <h4>Buyer / Consignee Details</h4>
                  <div className="exp-meta-fields">
                    <label>
                      Company Name
                      <input
                        type="text"
                        value={quoteMeta.buyerCompany}
                        onChange={(e) => handleMetaChange('buyerCompany', e.target.value)}
                        placeholder="e.g. ABC Stone Imports LLC"
                      />
                    </label>
                    <label>
                      Contact Person
                      <input
                        type="text"
                        value={quoteMeta.buyerContact}
                        onChange={(e) => handleMetaChange('buyerContact', e.target.value)}
                        placeholder="Name / Title"
                      />
                    </label>
                    <label>
                      Country
                      <input
                        type="text"
                        value={quoteMeta.buyerCountry}
                        onChange={(e) => handleMetaChange('buyerCountry', e.target.value)}
                        placeholder="e.g. USA / UAE / UK / Germany"
                      />
                    </label>
                    <label>
                      Destination Port
                      <input
                        type="text"
                        value={quoteMeta.destinationPort}
                        onChange={(e) => handleMetaChange('destinationPort', e.target.value)}
                        placeholder="e.g. Houston / Jebel Ali / Felixstowe"
                      />
                    </label>
                  </div>
                </div>

                <div className="exp-meta-card">
                  <h4>Shipment &amp; Commercial Terms</h4>
                  <div className="exp-meta-fields">
                    <label>
                      Incoterms &amp; Loading Port
                      <select
                        value={quoteMeta.incoterms}
                        onChange={(e) => handleMetaChange('incoterms', e.target.value)}
                      >
                        {INCOTERM_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Packing Type
                      <select
                        value={quoteMeta.packing}
                        onChange={(e) => handleMetaChange('packing', e.target.value)}
                      >
                        {PACKING_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Production Lead Time
                      <input
                        type="text"
                        value={quoteMeta.leadTime}
                        onChange={(e) => handleMetaChange('leadTime', e.target.value)}
                      />
                    </label>
                    <label>
                      MOQ (Minimum Order)
                      <input
                        type="text"
                        value={quoteMeta.moq}
                        onChange={(e) => handleMetaChange('moq', e.target.value)}
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* Add Row Bar (Screen only) */}
              <div className="exp-add-bar no-print">
                <select
                  value={addStoneValue}
                  onChange={(e) => setAddStoneValue(e.target.value)}
                  className="exp-input"
                >
                  <option value="">+ Select a Granite Variety to Add...</option>
                  {catalogList.map((g) => (
                    <option key={g.name} value={g.name}>
                      {g.name} ({g.color})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="exp-btn exp-btn-primary"
                  onClick={handleAddFromDropdown}
                >
                  Add Granite
                </button>
                <button
                  type="button"
                  className="exp-btn exp-btn-outline"
                  onClick={handleAddBlankRow}
                >
                  + Blank Custom Row
                </button>
              </div>

              {/* Line Items Table */}
              <div className="exp-table-wrap">
                <table className="exp-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Granite / Lot #</th>
                      <th>Thickness</th>
                      <th>Finish</th>
                      <th>Slab Size (cm)</th>
                      <th>Slabs</th>
                      <th>Area (sq.m / sq.ft)</th>
                      <th>Est. Wt (MT)</th>
                      <th>USD / sq.m</th>
                      <th>USD / sq.ft</th>
                      <th>Total (USD)</th>
                      <th className="no-print"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {computedRows.map((row, idx) => (
                      <tr key={row.id}>
                        <td className="exp-td-num">{idx + 1}</td>
                        <td className="exp-td-stone">
                          <div className="exp-stone-cell">
                            <img src={row.image} alt={row.name} loading="lazy" decoding="async" />
                            <div>
                              <input
                                type="text"
                                value={row.name}
                                onChange={(e) => updateRow(row.id, 'name', e.target.value)}
                                className="exp-cell-name"
                              />
                              <div className="exp-cell-sub">
                                <span>HS {row.hsCode}</span>
                                <input
                                  type="text"
                                  value={row.lotNumber}
                                  onChange={(e) => updateRow(row.id, 'lotNumber', e.target.value)}
                                  placeholder="Lot #"
                                  className="exp-cell-lot"
                                />
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <select
                            value={row.thicknessCm}
                            onChange={(e) => updateRow(row.id, 'thicknessCm', e.target.value)}
                            className="exp-cell-select"
                          >
                            <option value="2">2 cm</option>
                            <option value="3">3 cm</option>
                          </select>
                        </td>
                        <td>
                          <select
                            value={row.finish}
                            onChange={(e) => updateRow(row.id, 'finish', e.target.value)}
                            className="exp-cell-select"
                          >
                            {EXPORT_FINISHES.map((f) => (
                              <option key={f} value={f}>
                                {f}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <div className="exp-size-pair">
                            <input
                              type="number"
                              min="10"
                              value={row.lengthCm}
                              onChange={(e) => updateRow(row.id, 'lengthCm', e.target.value)}
                              title="Length (cm)"
                            />
                            <span>×</span>
                            <input
                              type="number"
                              min="10"
                              value={row.heightCm}
                              onChange={(e) => updateRow(row.id, 'heightCm', e.target.value)}
                              title="Height (cm)"
                            />
                          </div>
                        </td>
                        <td>
                          <input
                            type="number"
                            min="1"
                            value={row.slabCount}
                            onChange={(e) => updateRow(row.id, 'slabCount', e.target.value)}
                            className="exp-cell-num"
                          />
                        </td>
                        <td className="exp-td-computed">
                          <strong>{row.calc.totalSqm.toFixed(2)} m²</strong>
                          <span>{row.calc.totalSqft.toFixed(1)} ft²</span>
                        </td>
                        <td className="exp-td-computed">
                          <strong>{row.calc.weightMt.toFixed(2)} MT</strong>
                          <span>{row.calc.kgPerSqm} kg/m²</span>
                        </td>
                        <td>
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={row.priceUsdSqm}
                            onChange={(e) => updateRow(row.id, 'priceUsdSqm', e.target.value)}
                            placeholder="TBD"
                            className="exp-cell-price"
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={
                              row.calc.priceUsdSqft !== null
                                ? Number(row.calc.priceUsdSqft.toFixed(2))
                                : ''
                            }
                            onChange={(e) => updateRow(row.id, 'priceUsdSqft', e.target.value)}
                            placeholder="TBD"
                            className="exp-cell-price"
                          />
                        </td>
                        <td className="exp-td-total">
                          {row.calc.lineTotalUsd !== null
                            ? `$${row.calc.lineTotalUsd.toLocaleString('en-US', {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                              })}`
                            : 'On Request'}
                        </td>
                        <td className="no-print">
                          <button
                            type="button"
                            className="exp-remove-btn"
                            onClick={() => removeRow(row.id)}
                            title="Remove row"
                          >
                            ×
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* 20 ft Container Load & Totals Summary */}
              <div className="exp-summary-grid">
                <div className="exp-load-box">
                  <div className="exp-load-header">
                    <h4>20 ft Container Weight Estimate</h4>
                    <span className={`exp-load-badge ${loadStatus}`}>
                      {loadStatus === 'over'
                        ? 'Overweight — Reduce Slabs'
                        : loadStatus === 'optimal'
                        ? 'Optimal Full Container'
                        : 'Partial / Room Available'}
                    </span>
                  </div>

                  <div className="exp-load-bar">
                    <div
                      className={`exp-load-fill ${loadStatus}`}
                      style={{ width: `${Math.min(100, loadPercent)}%` }}
                    />
                  </div>

                  <div className="exp-load-inputs no-print">
                    <label>
                      Max Net Stone Limit (MT)
                      <input
                        type="number"
                        step="0.5"
                        min="10"
                        max="27"
                        value={quoteMeta.maxStoneMt}
                        onChange={(e) => handleMetaChange('maxStoneMt', e.target.value)}
                      />
                    </label>
                    <label>
                      Wood Packing Wt (MT)
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        max="4"
                        value={quoteMeta.packingWeightMt}
                        onChange={(e) => handleMetaChange('packingWeightMt', e.target.value)}
                      />
                    </label>
                  </div>

                  <p className="exp-load-note">
                    Calculated at ~2,700 kg/m³ granite density (2 cm ≈ 54 kg/m², 3 cm ≈ 81 kg/m²).
                    Note: US/inland road weight limits often cap net stone closer to ~19–22 MT per 20 ft container.
                    Confirm exact weight on weighbridge before dispatch.
                  </p>
                </div>

                <div className="exp-totals-box">
                  <div className="exp-total-row">
                    <span>Total Slab Count</span>
                    <strong>{totals.totalSlabs} slabs</strong>
                  </div>
                  <div className="exp-total-row">
                    <span>Total Surface Area</span>
                    <strong>
                      {totals.totalSqm.toFixed(2)} sq.m ({totals.totalSqft.toFixed(1)} sq.ft)
                    </strong>
                  </div>
                  <div className="exp-total-row">
                    <span>Est. Net Stone Weight</span>
                    <strong>{totals.netStoneMt.toFixed(2)} MT</strong>
                  </div>
                  <div className="exp-total-row">
                    <span>Est. Gross Weight (incl. ISPM-15 packing)</span>
                    <strong>{grossContainerMt.toFixed(2)} MT</strong>
                  </div>
                  <div className="exp-total-row grand">
                    <span>Total ({quoteMeta.incoterms})</span>
                    <strong>
                      {totals.pricedRows > 0
                        ? `USD $${totals.totalUsd.toLocaleString('en-US', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                          })}`
                        : 'Price on Request'}
                    </strong>
                  </div>
                  {totals.pricedRows > 0 && totals.pricedRows < computedRows.length && (
                    <p className="exp-partial-note">
                      * Some line items do not have a USD rate entered yet and are excluded from the total.
                    </p>
                  )}
                </div>
              </div>

              {/* Commercial Terms & Remarks */}
              <div className="exp-terms-footer">
                <div>
                  <label className="exp-terms-label">Payment Terms</label>
                  <input
                    type="text"
                    value={quoteMeta.paymentTerms}
                    onChange={(e) => handleMetaChange('paymentTerms', e.target.value)}
                    className="exp-terms-input"
                  />
                </div>
                <div>
                  <label className="exp-terms-label">Inspection, Packing &amp; Remarks</label>
                  <textarea
                    rows="2"
                    value={quoteMeta.notes}
                    onChange={(e) => handleMetaChange('notes', e.target.value)}
                    className="exp-terms-input"
                  />
                </div>
              </div>

              {/* Authorized Footer Strip */}
              <div className="exp-sheet-signoff">
                <div>
                  <strong>Packing &amp; Compliance:</strong> {quoteMeta.packing} • HS Code {EXPORT_METADATA.hsCodeSlabs} (Polished/Worked Granite Slabs)
                </div>
                <div className="exp-signoff-box">
                  <span>Authorized Export Desk</span>
                  <strong>{EXPORT_METADATA.companyName}, Kishangarh</strong>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ================= NATURAL-LIGHT LOT VIDEO MODAL ================= */}
      {videoModalItem &&
        createPortal(
          <div className="exp-modal-overlay" onClick={() => setVideoModalItem(null)}>
            <div className="exp-modal" onClick={(e) => e.stopPropagation()}>
              <div className="exp-modal-header">
                <h3>{videoModalItem.name} — Natural-Light Lot Video</h3>
                <button type="button" onClick={() => setVideoModalItem(null)}>
                  ×
                </button>
              </div>
              <div className="exp-modal-body">
                {embeddedVideo?.type === 'video' ? (
                  <video src={embeddedVideo.src} controls autoPlay className="exp-modal-video" />
                ) : embeddedVideo?.type === 'iframe' ? (
                  <iframe
                    src={embeddedVideo.src}
                    title={`${videoModalItem.name} Lot Video`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="exp-modal-iframe"
                  />
                ) : (
                  <a
                    href={embeddedVideo?.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="exp-btn exp-btn-primary"
                  >
                    Open Lot Video Link →
                  </a>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
