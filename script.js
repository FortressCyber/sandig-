document.addEventListener('DOMContentLoaded', () => {
    const pdfFiles = [
        {
            id: 'pdf1',
            title: 'STKIP AL-MAKSUM',
            description: 'Edaran Berpakaian Mahasiswa.',
            thumbnail: 'Logo STKIP AL-MAKSUM.jpg', // Gambar thumbnail
            url: 'https://drive.google.com/file/d/17CYcVT9m-2kYtaQeAidolFvgq6g9xSRE/view?usp=sharing'
        },
        {
            id: 'pdf2',
            title: 'STKIP AL-MAKSUM',
            description: 'Jadwal PTI GAnjil 2025-2026',
            thumbnail: 'css-modern-thumb.png', // Gambar thumbnail
            url: 'https://drive.google.com/file/d/19XCY1lkAi74TxHQl8vL_1U2QD5VIoJRP/view?usp=sharing'
        },
        {
            id: 'pdf3',
            title: 'STKIP AL-MAKSUM',
            description: 'Kalender Pendidikan STKIP Al Maksum T.A. 2025-2026.',
            thumbnail: 'html5-guide-thumb.png', // Gambar thumbnail
            url: 'https://drive.google.com/file/d/1R5gv2HdS2Lfm8g9cxo_bladgTM7EdUrH/view?usp=sharing'
        },
        {
            id: 'pdf4',
            title: 'STKIP AL-MAKSUM',
            description: 'Denah Perkuliahan Tahun 2025-2026',
            thumbnail: 'react-basic-thumb.png', // Gambar thumbnail
            url: 'https://drive.google.com/file/d/1_qb8b0Z9CLsq1htrdNa-a3yS11NmHtyw/view?usp=sharing'
        },
        // Contoh tambahan dengan gambar thumbnail lain
        {
            id: 'pdf5',
            title: 'STKIP AL-MAKSUM',
            description: 'Panduan Akademik Mahasiswa Baru',
            thumbnail: 'panduan-akademik-thumb.jpg', // Gambar thumbnail baru
            url: 'https://drive.google.com/file/d/1_example_id/view?usp=sharing'
        }
    ];

    const pdfGrid = document.getElementById('pdfGrid');
    const pdfViewerModal = document.getElementById('pdfViewerModal');
    const pdfFrame = document.getElementById('pdfFrame');
    const closeButton = document.querySelector('.close-button');

    // Fungsi untuk membuat kartu PDF
    function createPdfCard(pdf) {
        const pdfCard = document.createElement('div');
        pdfCard.classList.add('pdf-card');
        pdfCard.dataset.pdfUrl = pdf.url;

        pdfCard.innerHTML = `
            <div class="pdf-card-thumbnail">
                <img src="images/${pdf.thumbnail}" alt="${pdf.title} Thumbnail">
                <div class="pdf-card-overlay">
                    <span class="view-icon">👀</span>
                </div>
            </div>
            <div class="pdf-card-info">
                <h3 class="pdf-card-title">${pdf.title}</h3>
                <p class="pdf-card-description">${pdf.description}</p>
            </div>
        `;

        pdfCard.addEventListener('click', () => {
            openPdfViewer(pdf.url);
        });

        return pdfCard;
    }

    // Memuat semua kartu PDF ke dalam grid
    pdfFiles.forEach(pdf => {
        pdfGrid.appendChild(createPdfCard(pdf));
    });

    // Fungsi untuk membuka modal PDF viewer
    function openPdfViewer(url) {
        pdfFrame.src = url;
        pdfViewerModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    // Fungsi untuk menutup modal PDF viewer
    function closePdfViewer() {
        pdfViewerModal.style.display = 'none';
        pdfFrame.src = '';
        document.body.style.overflow = '';
    }

    // Event listener untuk tombol tutup modal
    closeButton.addEventListener('click', closePdfViewer);

    // Event listener untuk menutup modal ketika mengklik di luar konten modal
    window.addEventListener('click', (event) => {
        if (event.target === pdfViewerModal) {
            closePdfViewer();
        }
    });

    // Interactive Hover Effect for Header (tetap sama)
    const header = document.querySelector('.header');
    header.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 10 - 5;
        const y = (e.clientY / window.innerHeight) * 10 - 5;
        header.style.transform = `translate(${x}px, ${y}px)`;
        header.style.boxShadow = `${x * 1}px ${y * 1}px 20px rgba(0,0,0,0.3)`;
    });

    header.addEventListener('mouseleave', () => {
        header.style.transform = `translate(0, 0)`;
        header.style.boxShadow = `var(--shadow)`;
    });
});