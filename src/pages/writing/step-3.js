import React from 'react';

const WritingStep3 = ({ onStartWriting }) => {
  return (
    <div className="writing-step-container">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Add Bank Account</h1>
        <p className="text-slate-500 mt-1">Enter your bank details to enable withdrawals.</p>
      </div>
      <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8">
        <div className="space-y-5">
          <div>
            <label className="text-sm font-semibold text-slate-700">Bank Name</label>
            <div className="relative mt-2">
              <select className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-800 outline-none">
                <option>Select a bank</option>
                <option>Bank Central Asia (BCA)</option>
                <option>Bank Rakyat Indonesia (BRI)</option>
                <option>Bank Mandiri</option>
                <option>Bank Negara Indonesia (BNI)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Account Name</label>
            <input 
              className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-800 outline-none" 
              placeholder="Enter account name" 
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Account Number</label>
            <input 
              className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-slate-800 outline-none" 
              placeholder="Enter account number" 
            />
          </div>
        </div>

        <div className="flex items-start gap-2 text-slate-600 text-sm mt-6">
          <span className="inline-flex w-4 h-4 items-center justify-center rounded-full bg-blue-50 text-blue-600 text-xs">i</span>
          <p>You can add, edit, or manage your bank accounts later anytime.</p>
        </div>

        <div className="mt-8 text-center">
          <button 
            onClick={onStartWriting} 
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-blue-700 mx-auto"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Start Writing
          </button>
        </div>
      </div>
    </div>
  );
};

export default WritingStep3;
