import React, { useState, useEffect } from 'react';

const TampilanPost = ({ postData, onBack }) => {
  const [images, setImages] = useState([]);
  const [likes, setLikes] = useState(1);
  const [comments] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    // Load images from localStorage
    const storedImages = JSON.parse(localStorage.getItem('editorImages') || '[]');
    setImages(storedImages);
  }, []);

  // Render content with images (simple, no markdown parsing)
  const renderContent = (text) => {
    if (!text) return '';

    // Split content by image placeholders
    const parts = text.split(/\[IMAGE:([^:]+):([^\]]+)\]/g);
    
    return parts.map((part, index) => {
      // If this is an image ID (odd index), render the image
      if (index % 2 === 1) {
        const imageId = part;
        const image = images.find(img => img.id === imageId);
        
        if (image) {
          return (
            <div key={index} className="my-8">
              <img 
                src={image.data} 
                alt={image.name}
                className="w-full h-auto rounded-lg shadow-sm"
                style={{ maxHeight: '500px', objectFit: 'cover' }}
              />
            </div>
          );
        } else {
          return (
            <div key={index} className="my-8 p-4 bg-slate-100 border border-slate-200 rounded-lg">
              <p className="text-slate-500 text-sm">Image not found: {imageId}</p>
            </div>
          );
        }
      }
      
      // Regular text content
      return (
        <span key={index} className="whitespace-pre-wrap">
          {part}
        </span>
      );
    });
  };

  const handleLike = () => {
    if (isLiked) {
      setLikes(prev => prev - 1);
    } else {
      setLikes(prev => prev + 1);
    }
    setIsLiked(!isLiked);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header Full Width */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Back Button dan Logo */}
            <div className="flex items-center gap-3">
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <span className="font-medium hidden sm:inline">Back</span>
              </button>
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold rounded-full text-sm flex items-center justify-center">
                  P
                </div>
                <div className="hidden sm:block">
                  <div className="text-sm font-semibold text-slate-700">Sharing</div>
                </div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Cari di Sharing"
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <svg className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 text-blue-700 font-bold rounded-full flex items-center justify-center text-sm">
                P
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-medium text-slate-900">Prayoga Nugroho Pangestu</div>
              </div>
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full px-4 sm:px-6 lg:px-8 py-8">
        <article className="bg-white overflow-hidden">
          {/* Article Header */}
          <div className="px-4 sm:px-6 lg:px-8 py-6">
            <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 leading-tight mb-4">
              {postData?.title || 'Keresahan, Buku Tahunan, dan Ruang Kelas Berubah Menjadi Canva'}
            </h1>
            
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              {postData?.subtitle || 'Kisah lahirnya Canva dari keresahan menjadi Asset Senilai Ratusan Trilyun Rupiah'}
            </p>

            {/* Article Meta */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4 text-sm text-slate-500">
                <span>Aug 29, 2025</span>
                <span>·</span>
                <span>By {postData?.author || 'Mas Alam'}</span>
              </div>

              {/* Social Actions */}
              <div className="flex items-center gap-4">
                <button 
                  onClick={handleLike}
                  className={`flex items-center gap-1 px-3 py-1 rounded-full transition-colors ${
                    isLiked 
                      ? 'bg-red-50 text-red-600' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <svg className="w-4 h-4" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <span className="text-sm font-medium">{likes}</span>
                </button>

                <button className="flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <span className="text-sm font-medium">{comments}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="px-4 sm:px-6 lg:px-8 pb-6">
            <div className="w-full h-96 bg-slate-100 rounded-lg overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000&auto=format&fit=crop"
                alt="Featured content"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Article Content */}
          <div className="px-4 sm:px-6 lg:px-8 pb-8">
            <div className="prose prose-slate max-w-none text-slate-800 leading-relaxed">
              {postData?.content ? (
                renderContent(postData.content)
              ) : (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">Permulaan</h2>
                    <p className="text-lg leading-relaxed mb-4">
                      Kisah Canva dimulai dari seorang guru desain di Australia bernama Melanie Perkins. 
                      Saat mengajar desain grafis di universitas, Melanie merasa frustasi dengan kompleksitas 
                      software desain yang ada seperti Adobe Photoshop dan Illustrator.
                    </p>
                    <p className="text-lg leading-relaxed mb-4">
                      "Siswa-siswa saya menghabiskan setengah semester hanya untuk mempelajari cara menggunakan 
                      software, bukan untuk belajar desain itu sendiri," kata Melanie dalam wawancara dengan 
                      <a href="https://en.wikipedia.org/wiki/Design_education" className="text-blue-600 hover:underline"> (Wikipedia)</a>.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">Eksekusi</h2>
                    <p className="text-lg leading-relaxed mb-4">
                      Pada tahun 2007, Melanie dan pasangannya Cliff Obrecht memulai perjalanan mereka dengan 
                      fokus pada satu niche: buku tahunan sekolah. Mereka menciptakan "Fusion Books" yang 
                      memungkinkan siswa dan guru untuk membuat buku tahunan dengan mudah.
                    </p>
                    <p className="text-lg leading-relaxed mb-4">
                      Kesuksesan Fusion Books membuktikan bahwa ada pasar untuk tools desain yang mudah digunakan. 
                      Dari sana, mereka mulai mengembangkan konsep yang lebih besar: platform desain yang 
                      dapat digunakan oleh siapa saja, di mana saja.
                    </p>
                    <p className="text-lg leading-relaxed mb-4">
                      Setelah bertahun-tahun mengembangkan ide dan mencari investor, Canva akhirnya diluncurkan 
                      pada tahun 2013. Platform ini langsung mendapat sambutan hangat dari komunitas desain 
                      dan non-desainer di seluruh dunia.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">Pertumbuhan Eksponensial</h2>
                    <p className="text-lg leading-relaxed mb-4">
                      Canva tumbuh dengan sangat cepat. Dalam beberapa tahun, platform ini telah digunakan 
                      oleh jutaan orang di seluruh dunia. Pada tahun 2021, Canva mencapai valuasi $40 miliar, 
                      menjadikannya salah satu startup paling berharga di dunia.
                    </p>
                    <p className="text-lg leading-relaxed mb-4">
                      Kunci kesuksesan Canva adalah visi Melanie untuk "mendemokratisasi desain" - membuat 
                      desain yang indah dapat diakses oleh semua orang, bukan hanya desainer profesional.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
          
        </article>
      </main>

      {/* Footer khusus untuk halaman post */}
      <footer className="bg-gradient-to-br from-slate-50 to-white border-t border-slate-200/60 mt-16">
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            {/* Publisher Info */}
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold rounded-xl text-lg flex items-center justify-center shadow-lg shadow-blue-500/25">
                P
              </div>
              <div className="text-left">
                <div className="font-semibold text-slate-800">Prayoga Nugroho Pangestu</div>
                <div className="text-sm text-slate-500">Publisher & Writer</div>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="flex justify-center space-x-6">
              <button className="w-10 h-10 bg-slate-100 hover:bg-blue-100 rounded-xl flex items-center justify-center transition-colors duration-200 group">
                <svg className="w-5 h-5 text-slate-600 group-hover:text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </button>
              
              <button className="w-10 h-10 bg-slate-100 hover:bg-blue-100 rounded-xl flex items-center justify-center transition-colors duration-200 group">
                <svg className="w-5 h-5 text-slate-600 group-hover:text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </button>
              
              <button className="w-10 h-10 bg-slate-100 hover:bg-blue-100 rounded-xl flex items-center justify-center transition-colors duration-200 group">
                <svg className="w-5 h-5 text-slate-600 group-hover:text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </button>
            </div>
            
            {/* Copyright */}
          </div>
        </div>
      </footer>

    </div>
  );
};

export default TampilanPost;
