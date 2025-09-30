import React, { useState, useEffect } from 'react';
import PostEditor from './editor';

// --- WRITING DASHBOARD PAGE ---
const WritingDashboardPage = ({ onNewPost, onViewPost }) => {
  const [showEditor, setShowEditor] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [posts, setPosts] = useState([
    { 
      id: 1, 
      title: "Keresahan, Buku Tahunan, dan Ruang Kelas Berubah Menjadi Canva", 
      subtitle: "Kisah lahirnya Canva dari keresahan menjadi Asset Senilai Ratusan Trilyun Rupiah",
      status: "Published", 
      date: "Aug 29, 2025",
      content: `# Permulaan

Kisah Canva dimulai dari seorang guru desain di Australia bernama Melanie Perkins. 
Saat mengajar desain grafis di universitas, Melanie merasa frustasi dengan kompleksitas 
software desain yang ada seperti Adobe Photoshop dan Illustrator.

"Siswa-siswa saya menghabiskan setengah semester hanya untuk mempelajari cara menggunakan 
software, bukan untuk belajar desain itu sendiri," kata Melanie dalam wawancara dengan Wikipedia.

# Eksekusi

Pada tahun 2007, Melanie dan pasangannya Cliff Obrecht memulai perjalanan mereka dengan 
fokus pada satu niche: buku tahunan sekolah. Mereka menciptakan "Fusion Books" yang 
memungkinkan siswa dan guru untuk membuat buku tahunan dengan mudah.

Kesuksesan Fusion Books membuktikan bahwa ada pasar untuk tools desain yang mudah digunakan. 
Dari sana, mereka mulai mengembangkan konsep yang lebih besar: platform desain yang 
dapat digunakan oleh siapa saja, di mana saja.

# Pertumbuhan Eksponensial

Canva tumbuh dengan sangat cepat. Dalam beberapa tahun, platform ini telah digunakan 
oleh jutaan orang di seluruh dunia. Pada tahun 2021, Canva mencapai valuasi $40 miliar, 
menjadikannya salah satu startup paling berharga di dunia.

Kunci kesuksesan Canva adalah visi Melanie untuk "mendemokratisasi desain" - membuat 
desain yang indah dapat diakses oleh semua orang, bukan hanya desainer profesional.`,
      author: "Prayoga Nugroho Pangestu",
      postType: "free",
      customSlug: "canva-story"
    },
    { 
      id: 2, 
      title: "My New Post", 
      subtitle: "A sample post for testing",
      status: "Draft", 
      date: "Sep 27, 2025",
      content: "Another sample post content...",
      author: "Prayoga Nugroho Pangestu",
      postType: "premium",
      customSlug: "my-new-post"
    }
  ]);
  const [activeDropdown, setActiveDropdown] = useState(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (activeDropdown && !event.target.closest('.dropdown-container')) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [activeDropdown]);

  const handleNewPost = () => {
    setShowEditor(true);
  };

  const handleSavePost = (postData) => {
    if (selectedPost) {
      // Update existing post
      const updatedPost = {
        ...selectedPost,
        title: postData.title || 'Untitled Post',
        subtitle: postData.subtitle || '',
        status: postData.isDraft ? 'Draft' : 'Published',
        content: postData.content || '',
        postType: postData.postType || 'free',
        customSlug: postData.customSlug || '',
        date: postData.isDraft ? selectedPost.date : new Date().toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric', 
          year: 'numeric' 
        })
      };
      
      setPosts(prev => prev.map(post => post.id === selectedPost.id ? updatedPost : post));
      setShowEditor(false);
      setSelectedPost(null);
      
      // If published, add to recommendations
      if (!postData.isDraft && onNewPost) {
        onNewPost({
          ...postData,
          id: selectedPost.id,
          author: 'Prayoga Nugroho Pangestu',
          readTime: '5 min read',
          date: updatedPost.date
        });
      }
    } else {
      // Create new post (both draft and published)
      const newPost = {
        id: Date.now(),
        title: postData.title || 'Untitled Post',
        subtitle: postData.subtitle || '',
        status: postData.isDraft ? 'Draft' : 'Published',
        date: new Date().toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric', 
          year: 'numeric' 
        }),
        content: postData.content || '',
        author: 'Prayoga Nugroho Pangestu',
        postType: postData.postType || 'free',
        customSlug: postData.customSlug || ''
      };
      
      // Always add to posts list (both draft and published)
      setPosts(prev => [newPost, ...prev]);
      setShowEditor(false);
      
      // If published, also add to recommendations
      if (!postData.isDraft && onNewPost) {
        onNewPost({
          ...postData,
          id: newPost.id,
          author: 'Prayoga Nugroho Pangestu',
          readTime: '5 min read',
          date: newPost.date
        });
      }
    }
  };

  const handlePublishPost = (postData) => {
    if (selectedPost) {
      // Update existing post
      const updatedPost = {
        ...selectedPost,
        title: postData.title || 'Untitled Post',
        subtitle: postData.subtitle || '',
        status: 'Published',
        content: postData.content || '',
        postType: postData.postType || 'free',
        customSlug: postData.customSlug || '',
        date: new Date().toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric', 
          year: 'numeric' 
        })
      };
      
      setPosts(prev => prev.map(post => post.id === selectedPost.id ? updatedPost : post));
      setShowEditor(false);
      setSelectedPost(null);
      
      // Add to recommendations
      if (onNewPost) {
        onNewPost({
          ...postData,
          id: selectedPost.id,
          author: 'Prayoga Nugroho Pangestu',
          readTime: '5 min read',
          date: updatedPost.date
        });
      }
    } else {
      // Create new post
      const newPost = {
        id: Date.now(),
        title: postData.title || 'Untitled Post',
        subtitle: postData.subtitle || '',
        status: 'Published',
        date: new Date().toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric', 
          year: 'numeric' 
        }),
        content: postData.content || '',
        author: 'Prayoga Nugroho Pangestu',
        postType: postData.postType || 'free',
        customSlug: postData.customSlug || ''
      };
      
      setPosts(prev => [newPost, ...prev]);
      setShowEditor(false);
      
      // Add to recommendations
      if (onNewPost) {
        onNewPost({
          ...postData,
          id: newPost.id,
          author: 'Prayoga Nugroho Pangestu',
          readTime: '5 min read',
          date: newPost.date
        });
      }
    }
  };

  const handleDropdownToggle = (postId) => {
    setActiveDropdown(activeDropdown === postId ? null : postId);
  };

  const handleDeletePost = (postId) => {
    setPosts(prev => prev.filter(post => post.id !== postId));
    setActiveDropdown(null);
  };


  const handleViewPost = (postId) => {
    const post = posts.find(p => p.id === postId);
    if (post && onViewPost) {
      onViewPost(post);
    }
    setActiveDropdown(null);
  };

  const handleEditPost = (postId) => {
    const post = posts.find(p => p.id === postId);
    if (post) {
      // Set the editor with existing post data
      setSelectedPost(post);
      setShowEditor(true);
    }
    setActiveDropdown(null);
  };

  const handleSharePost = (postId) => {
    // TODO: Implement share functionality
    console.log('Share post:', postId);
    setActiveDropdown(null);
  };

  const handleStatsPost = (postId) => {
    // TODO: Implement stats functionality
    console.log('Stats post:', postId);
    setActiveDropdown(null);
  };

  const handleArchivePost = (postId) => {
    // TODO: Implement archive functionality
    console.log('Archive post:', postId);
    setActiveDropdown(null);
  };

  const handleUnpublishPost = (postId) => {
    // TODO: Implement unpublish functionality
    console.log('Unpublish post:', postId);
    setActiveDropdown(null);
  };

  const PostRow = ({ post }) => {
    const { id, title, subtitle, status = 'Draft', date = 'Sep 28, 2025', author = 'Prayoga Nugroho Pangestu', postType = 'free' } = post;
    const isDropdownOpen = activeDropdown === id;

    return (
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start justify-between hover:shadow-sm transition-all relative">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-900 mb-1">{title}</h3>
          {subtitle && (
            <p className="text-sm text-slate-600 mb-2 line-clamp-2">{subtitle}</p>
          )}
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <span className={`px-2 py-0.5 rounded-full font-medium text-xs ${
              status === 'Published' 
                ? 'bg-green-100 text-green-700' 
                : 'bg-slate-100 text-slate-700'
            }`}>
              {status}
            </span>
            <span>·</span>
            <span>{date}</span>
            <span>·</span>
            <div className="flex items-center gap-1">
              <span>{author}</span>
              {postType === 'premium' && (
                <img 
                  src="/image/icon-crown.png" 
                  alt="Premium" 
                  className="w-4 h-4"
                />
              )}
            </div>
          </div>
        </div>
        
        <div className="relative dropdown-container">
          <button 
            onClick={() => handleDropdownToggle(id)}
            className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
            </svg>
          </button>
          
          {isDropdownOpen && (
            <div className="absolute right-0 top-10 z-50 w-48 bg-white border border-slate-200 rounded-lg shadow-lg py-1">
              <button
                onClick={() => handleViewPost(id)}
                className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                View post
              </button>
              
              <button
                onClick={() => handleSharePost(id)}
                className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                </svg>
                Share post
              </button>
              
              <button
                onClick={() => handleStatsPost(id)}
                className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Stats
              </button>
              
              <button
                onClick={() => handleEditPost(id)}
                className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Edit
              </button>
              
              <button
                onClick={() => handleArchivePost(id)}
                className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8l4 4m0 0l4-4m-4 4V3m0 0h6m-6 0H3" />
                </svg>
                Archive
              </button>
              
              {status === 'Published' && (
                <button
                  onClick={() => handleUnpublishPost(id)}
                  className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                  </svg>
                  Unpublish
                </button>
              )}
              
              <hr className="my-1 border-slate-200" />
              
              <button
                onClick={() => handleDeletePost(id)}
                className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-3"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };


  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Prayoga</h1>
          <p className="text-slate-600 mt-1">Your posts take center stage here. Dive in and make an impact.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50">
            <span className="hidden md:inline">Visit site</span>
            <span className="md:hidden">Visit</span>
          </button>
          <button 
            onClick={handleNewPost}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
          >
            <span>New post</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
        <aside className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center">P</div>
              <div>
                <div className="font-semibold text-slate-800">Prayoga</div>
                <div className="text-sm text-slate-500">Balance Rp. 0</div>
              </div>
            </div>
          </div>

          <nav className="bg-white border border-slate-200 rounded-xl p-3 space-y-1">
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700">Stats</button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700">Subscribers</button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700">Recommendations</button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700">Settings</button>
            <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700">Help</button>
          </nav>
        </aside>

        <section>
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-4">
            <div className="flex-1">
              <div className="relative">
                <input className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 pl-10 text-slate-800 outline-none" placeholder="Search posts" />
                <span className="absolute left-3 top-2.5 text-slate-400">🔎</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <select className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-700">
                <option>Newest</option>
                <option>Oldest</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4">
            {posts.map(post => (
              <PostRow 
                key={post.id} 
                post={post}
              />
            ))}
          </div>
        </section>
      </div>
      
      {/* Post Editor Modal */}
      {showEditor && (
        <PostEditor
          onClose={() => {
            setShowEditor(false);
            setSelectedPost(null);
          }}
          onSave={handleSavePost}
          onPublish={handlePublishPost}
          initialData={selectedPost}
        />
      )}
    </div>
  );
};

export default WritingDashboardPage;
