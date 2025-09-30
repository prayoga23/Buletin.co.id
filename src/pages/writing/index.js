import React, { useState } from 'react';
import WritingStep1 from './step-1';
import WritingStep2 from './step-2';
import WritingStep3 from './step-3';

const WritingPage = ({ onStartWriting }) => {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [category, setCategory] = useState("");
  const [slug, setSlug] = useState("");
  const [step, setStep] = useState(1);

  const progress = Math.round((step / 3) * 100);

  const goNext = () => {
    setStep(prev => Math.min(prev + 1, 3));
  };

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-10 writing-page-container">
      <div className="mb-8">
        <div className="text-xs text-slate-500 mb-2">{`Step ${step}/3`}</div>
        <div className="w-full h-1.5 rounded-full bg-slate-200">
          <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {step === 1 && (
        <WritingStep1 
          name={name}
          setName={setName}
          desc={desc}
          setDesc={setDesc}
          category={category}
          setCategory={setCategory}
          slug={slug}
          setSlug={setSlug}
          onNext={goNext}
        />
      )}

      {step === 2 && (
        <WritingStep2 onNext={goNext} />
      )}

      {step === 3 && (
        <WritingStep3 onStartWriting={onStartWriting} />
      )}
    </div>
  );
};

export default WritingPage;
