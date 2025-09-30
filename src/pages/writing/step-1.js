import React from 'react';

const WritingStep1 = ({ name, setName, desc, setDesc, category, setCategory, slug, setSlug, onNext }) => {
  return (
    <div className="writing-step-container">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Create Your Buletin</h1>
        <p className="text-slate-500 mt-1">Start by adding details about your buletin</p>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-16 h-16 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
              {/* Image03Icon from HugeIcons */}
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm0 2v12h16V6H4z"/>
              <path d="M6 12l2-3 2 3 2-3 2 3v4H6v-4z"/>
              <circle cx="16" cy="8" r="2"/>
            </svg>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center shadow">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <label className="text-sm font-semibold text-slate-700">Buletin name</label>
            <input 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-800 outline-none focus:ring-2 focus:ring-blue-500" 
              placeholder="Give your buletin a unique name." 
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Short description</label>
            <input 
              value={desc} 
              onChange={(e) => setDesc(e.target.value)} 
              className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-800 outline-none focus:ring-2 focus:ring-blue-500" 
              placeholder="Briefly describe what your buletin is about." 
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Select category</label>
            <select 
              value={category} 
              onChange={(e) => setCategory(e.target.value)} 
              className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-800 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Choose category</option>
              <option>Education</option>
              <option>Finance</option>
              <option>Crypto</option>
              <option>Blockchain</option>
              <option>Startups</option>
              <option>Global</option>
              <option>Metaverse</option>
            </select>
            <div className="text-xs text-slate-500 mt-2">Choose a category that best fits your buletin.</div>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Buletin URL</label>
            <div className="mt-2 flex rounded-lg border border-slate-200 bg-slate-50 overflow-hidden">
              <span className="px-3 py-2.5 text-slate-500">https://buletin.co/</span>
              <input 
                value={slug} 
                onChange={(e) => setSlug(e.target.value)} 
                className="flex-1 px-3 py-2.5 bg-slate-50 outline-none text-slate-800" 
                placeholder="your_buletin" 
              />
            </div>
            <div className="text-xs text-slate-500 mt-2">This is your buletin unique web address. Cannot be changed later to keep links working and ensure consistency.</div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button 
            onClick={onNext} 
            className="w-full sm:w-auto bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Save and Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default WritingStep1;
