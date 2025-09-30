import React, { useState } from 'react';

const WritingStep2 = ({ onNext }) => {
  const [plans, setPlans] = useState([
    {id: 1, title:'Basic Access', price:'99000', credits:4},
    {id: 2, title:'Standard Access', price:'149000', credits:8},
    {id: 3, title:'Premium Access', price:'199000', credits:12}
  ]);

  const removePlan = (planId) => {
    // Smooth animation untuk menghapus plan
    const planElement = document.querySelector(`[data-plan-id="${planId}"]`);
    if (planElement) {
      planElement.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
      planElement.style.opacity = '0';
      planElement.style.transform = 'translateX(-30px) scale(0.95)';
      planElement.style.maxHeight = '0';
      planElement.style.padding = '0';
      planElement.style.margin = '0';
      
      setTimeout(() => {
        setPlans(prevPlans => prevPlans.filter(plan => plan.id !== planId));
      }, 400);
    } else {
      setPlans(prevPlans => prevPlans.filter(plan => plan.id !== planId));
    }
  };

  const editPlan = (planId) => {
    // Focus pada input title untuk editing inline
    const titleInput = document.querySelector(`[data-plan-id="${planId}"] input[data-field="title"]`);
    if (titleInput) {
      titleInput.focus();
      titleInput.select();
    }
  };

  const addNewPlan = () => {
    const newPlan = {
      id: Date.now(), // Generate unique ID
      title: 'New Access Plan',
      price: '0',
      credits: 1
    };
    
    setPlans(prevPlans => [...prevPlans, newPlan]);
    
    // Smooth animation untuk plan baru
    setTimeout(() => {
      const newPlanElement = document.querySelector(`[data-plan-id="${newPlan.id}"]`);
      if (newPlanElement) {
        newPlanElement.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        newPlanElement.style.opacity = '0';
        newPlanElement.style.transform = 'translateY(-20px) scale(0.95)';
        
        // Trigger animation
        setTimeout(() => {
          newPlanElement.style.opacity = '1';
          newPlanElement.style.transform = 'translateY(0) scale(1)';
        }, 50);
      }
    }, 100);
  };

  return (
    <div className="writing-step-container">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Set Your Access Plans</h1>
        <p className="text-slate-500 mt-1">Create pricing options for subscribers to unlock your paid posts.</p>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <div className="space-y-4">
          {plans.map((plan, idx) => (
            <div 
              key={plan.id} 
              data-plan-id={plan.id} 
              className="relative bg-white rounded-xl border border-slate-200 shadow-sm p-5 transition-all duration-300 hover:shadow-md hover:border-slate-300"
            >
              {/* Header dengan Edit Icon dan Remove Button */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => editPlan(plan.id)}
                    className="w-5 h-5 text-slate-500 hover:text-blue-600 transition-colors duration-200"
                  >
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <input 
                    data-field="title"
                    defaultValue={plan.title} 
                    className="font-semibold text-lg text-slate-900 bg-transparent border-none outline-none hover:bg-slate-50 px-2 py-1 rounded transition-colors"
                    placeholder="Plan title"
                    onChange={(e) => {
                      setPlans(prevPlans => 
                        prevPlans.map(p => 
                          p.id === plan.id ? { ...p, title: e.target.value } : p
                        )
                      );
                    }}
                  />
                </div>
                
                <button 
                  onClick={() => removePlan(plan.id)}
                  aria-label="remove" 
                  className="absolute top-2 right-2 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-all duration-200 shadow-sm hover:shadow-md hover:scale-105"
                >
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Price dan Credits */}
              <div className="flex items-center justify-between">
                {/* Price Section */}
                <div className="flex-1 mr-4">
                  <div className="bg-slate-100 rounded-lg px-4 py-2 flex items-center">
                    <span className="text-slate-800 font-bold text-xl">Rp</span>
                    <input 
                      defaultValue={plan.price} 
                      className="ml-2 bg-transparent border-none outline-none text-slate-800 font-bold text-xl w-full"
                      placeholder="0"
                      onChange={(e) => {
                        setPlans(prevPlans => 
                          prevPlans.map(p => 
                            p.id === plan.id ? { ...p, price: e.target.value } : p
                          )
                        );
                      }}
                    />
                  </div>
                </div>
                
                {/* Credits Section */}
                <div className="flex-none">
                  <div className="bg-slate-100 rounded-lg px-4 py-2 flex items-center">
                    <input 
                      defaultValue={plan.credits} 
                      className="bg-transparent border-none outline-none text-slate-700 font-medium w-8 text-center"
                      placeholder="0"
                      onChange={(e) => {
                        setPlans(prevPlans => 
                          prevPlans.map(p => 
                            p.id === plan.id ? { ...p, credits: e.target.value } : p
                          )
                        );
                      }}
                    />
                    <span className="ml-2 text-slate-700 font-medium">credits</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add New Plan Button */}
        <div className="mt-6 text-center">
          <button 
            onClick={addNewPlan}
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-dashed border-slate-300 text-slate-600 hover:border-blue-400 hover:text-blue-600 rounded-xl transition-all duration-200 hover:bg-blue-50"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span className="font-medium">Add New Plan</span>
          </button>
        </div>

        {/* Information Sections */}
        <div className="mt-6 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
            <div className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              How It Works
            </div>
            <ul className="text-slate-700 text-sm space-y-2 list-disc pl-5">
              <li>You can create <strong className="text-slate-900">Free</strong> and <strong className="text-blue-600">Paid</strong> posts. Free posts are accessible to everyone.</li>
              <li>To access <strong className="text-blue-600">Paid</strong> posts, subscribers must choose a plan and use <strong className="text-slate-900">credits</strong>.</li>
              <li><strong className="text-slate-900">1 credit = 1 paid post unlocked.</strong></li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
            <div className="font-semibold text-slate-800 mb-2 flex items-center gap-2">
              <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
              Transaction Fee (10%)
            </div>
            <p className="text-slate-600 text-sm mb-4">Decide who covers the 10% fee—You or your subscribers.</p>
            <div className="grid grid-cols-2 gap-3">
              <button className="rounded-lg border border-blue-200 bg-blue-50 text-blue-700 px-4 py-3 font-semibold hover:bg-blue-100 transition-colors duration-200 shadow-sm">
                Publisher (You)
              </button>
              <button className="rounded-lg border border-slate-200 bg-white text-slate-700 px-4 py-3 font-semibold hover:bg-slate-50 transition-colors duration-200 shadow-sm">
                Paid Subscribers
              </button>
            </div>
            <div className="mt-3 text-xs text-slate-500 bg-slate-100 rounded-lg px-3 py-2">
              💡 10% will be deducted from your earnings.
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <div className="text-center pt-6 mt-6 border-t border-slate-200">
          <button 
            onClick={onNext} 
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <span className="flex items-center gap-2">
              Save & Continue
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default WritingStep2;
