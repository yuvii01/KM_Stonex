import axios from 'axios';

/**
 * Digital Stone Catalogs configuration & download helper.
 * PDF files are served statically from frontend/public/catalogs/.
 */
export const ITALIAN_MARBLE_CATALOGS = [
  {
    id: 'italian-beige-marbles',
    title: 'Beige Italian Marbles',
    subtitle: 'Botticino, Crema Marfil, Dyna & warm beige Italian architectural marble slabs.',
    category: 'Italian Marble',
    coverImage: '/indian_marble_images/Botticino Marble.jpg',
    pdfUrl: '/catalogs/Beige Italian Marbles.pdf',
    fileName: 'Beige Italian Marbles.pdf',
    fileSize: '8.3 MB',
  },
  {
    id: 'italian-black-marble',
    title: 'Black Italian Marble',
    subtitle: 'Nero Marquina, Black Portoro & dramatic dark Italian statement marble slabs.',
    category: 'Italian Marble',
    coverImage: '/indian_marble_images/Nero Portoro.png',
    pdfUrl: '/catalogs/Black Italian Marble.pdf',
    fileName: 'Black Italian Marble.pdf',
    fileSize: '2.1 MB',
  },
  {
    id: 'italian-brown-marbles',
    title: 'Brown Italian Marbles',
    subtitle: 'Armani Brown, Dark Emperador & rich earth-toned imported marble collections.',
    category: 'Italian Marble',
    coverImage: '/indian_marble_images/Armani Brown.png',
    pdfUrl: '/catalogs/Brown Italian Marbles.pdf',
    fileName: 'Brown Italian Marbles.pdf',
    fileSize: '1.4 MB',
  },
  {
    id: 'italian-general-catalogue',
    title: 'Italian Marbles General Catalogue',
    subtitle: 'Complete KM Stonex imported Italian marble portfolio with finishes & slab specs.',
    category: 'Italian Marble',
    coverImage: '/collections/italian-marble-type.jpg',
    pdfUrl: '/catalogs/Italian Marbles general catalogue.pdf',
    fileName: 'Italian Marbles general catalogue.pdf',
    fileSize: '16.4 MB',
  },
];

export const SIGNATURE_CATALOGS = [
  {
    id: 'km-stonex-catalogue',
    title: 'KM Stonex General Catalogue',
    subtitle: 'Comprehensive overview of granite, marble, quartz, onyx & architectural stone surfaces.',
    category: 'General Catalog',
    coverImage: '/collections/flooring-marble.jpg',
    pdfUrl: '/catalogs/KM_Stonex_catalogue.pdf',
    fileName: 'KM_Stonex_catalogue.pdf',
    fileSize: '9.4 MB',
  },
  {
    id: 'semi-precious-stones',
    title: 'Semi-Precious Stones',
    subtitle: 'Backlit Agate, Amethyst, Malachite, Lapis Lazuli, Quartz & Mother of Pearl slabs.',
    category: 'Semi-Precious Stones',
    coverImage: '/gemstones/agate/indianblueagate.jpg',
    pdfUrl: '/catalogs/Semi Precious Stones.pdf',
    fileName: 'Semi Precious Stones.pdf',
    fileSize: '34.4 MB',
  },
];

/**
 * Downloads the PDF as an application/pdf Blob via axios with progress reporting,
 * validates the %PDF header, and triggers an automatic browser save with a .pdf filename.
 */
export async function downloadCatalogFile(pdfUrl, fileName, onProgress) {
  if (!pdfUrl) return { ok: false, error: 'Missing PDF URL.' };
  const rawName = fileName || pdfUrl.split('/').pop() || 'KM-Stonex-Catalog.pdf';
  const targetName = rawName.toLowerCase().endsWith('.pdf') ? rawName : `${rawName}.pdf`;
  const encodedUrl = encodeURI(pdfUrl);

  try {
    const response = await axios.get(encodedUrl, {
      responseType: 'blob',
      onDownloadProgress: (progressEvent) => {
        if (typeof onProgress === 'function' && progressEvent.total) {
          const percent = Math.min(100, Math.round((progressEvent.loaded * 100) / progressEvent.total));
          onProgress(percent);
        }
      },
    });

    const rawBlob = response.data;
    const header = await rawBlob.slice(0, 4).text();
    if (header !== '%PDF') {
      throw new Error('Downloaded file is not a valid PDF document.');
    }

    const pdfBlob = new Blob([rawBlob], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = targetName;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error?.message || 'Unable to download PDF.',
    };
  }
}
