// src/pages/FAQs.jsx
import React from 'react';

const FAQs = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl text-center font-bold mb-6">Frequently Asked Questions</h1>
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Q: What is Ghioon?</h2>
          <p className="text-gray-700">A: Ghioon is a platform for selling and buying products and services in Ethiopia.</p>
        </div>
        <div>
          <h2 className="text-lg font-semibold">Q: How do I download the app?</h2>
          <p className="text-gray-700">A: Use the App Store or Google Play buttons at the bottom of the page.</p>
        </div>
      </div>
    </div>
  );
};

export default FAQs;
