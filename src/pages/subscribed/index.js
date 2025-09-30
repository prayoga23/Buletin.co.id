import React from 'react';

const SubscribedPage = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-10">
        <div className="text-center mt-20">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Subscribed</h1>
          <p className="text-slate-600 text-lg mb-8">
            Buletin yang Anda subscribe
          </p>
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 max-w-2xl mx-auto">
            <div className="text-6xl mb-4">📋</div>
            <h2 className="text-2xl font-semibold text-slate-800 mb-4">
              Halaman Subscribed
            </h2>
            <p className="text-slate-600 mb-6">
              Halaman ini akan menampilkan semua buletin yang telah Anda subscribe.
            </p>
            <button 
              onClick={() => window.history.back()}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscribedPage;
