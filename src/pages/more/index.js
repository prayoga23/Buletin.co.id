import React, { useState } from 'react';

const MorePage = () => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  
  const categories = [
    { id: 'technology', name: 'Technology', icon: '💻' },
    { id: 'business', name: 'Business', icon: '💼' },
    { id: 'science', name: 'Science', icon: '🔬' },
    { id: 'health', name: 'Health', icon: '🏥' },
    { id: 'sports', name: 'Sports', icon: '⚽' },
    { id: 'entertainment', name: 'Entertainment', icon: '🎬' },
    { id: 'travel', name: 'Travel', icon: '✈️' },
    { id: 'food', name: 'Food', icon: '🍕' },
    { id: 'fashion', name: 'Fashion', icon: '👗' },
    { id: 'art', name: 'Art', icon: '🎨' },
    { id: 'music', name: 'Music', icon: '🎵' },
    { id: 'gaming', name: 'Gaming', icon: '🎮' }
  ];

  const toggleCategory = (categoryId) => {
    setSelectedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-10">
        <div className="mt-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">More Categories</h1>
          <p className="text-slate-600 text-lg mb-8">
            Pilih kategori Content Topics yang sesuai dengan minat Anda
          </p>
          
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => toggleCategory(category.id)}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                    selectedCategories.includes(category.id)
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50'
                  }`}
                >
                  <div className="text-2xl mb-2">{category.icon}</div>
                  <div className="font-semibold text-sm">{category.name}</div>
                </button>
              ))}
            </div>
            
            <div className="flex justify-between items-center">
              <div className="text-sm text-slate-600">
                {selectedCategories.length} kategori dipilih
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={() => window.history.back()}
                  className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Batal
                </button>
                <button 
                  onClick={() => {
                    alert(`Kategori yang dipilih: ${selectedCategories.join(', ')}`);
                    window.history.back();
                  }}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Simpan Pilihan
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MorePage;
