'use client';

import { useState } from 'react';

export default function Research() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    areaOfInterest: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Collaboration request submitted! We will contact you soon.');
    setFormData({ name: '', email: '', organization: '', areaOfInterest: '' });
  };

  const researchTracks = [
    {
      title: 'Allograft & Tissue Engineering',
      description: 'Explore next-generation grafts and biomimetic constructs designed to restore function and maximize the donor gift.',
    },
    {
      title: 'Primary Cell Production',
      description: 'Learn how LifeNet Health cultivates high-quality cell lines for research, product development and therapeutic applications.',
    },
    {
      title: 'Translational Research',
      description: 'Bridge the gap from bench to bedside with studies that accelerate the clinical adoption of regenerative therapies.',
    },
    {
      title: 'Product Development & Engineering',
      description: 'Follow the rigorous design and testing processes that turn early concepts into safe, effective medical products.',
    },
    {
      title: 'Cardiovascular Research',
      description: 'Advancing the science of valve repair, vascular grafts and cardiac tissue regeneration.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Tissue Science & Research
        </h1>
        <p className="text-xl text-gray-600">
          Advancing regenerative medicine and maximizing the gift of donation through science and innovation.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Institute of Regenerative Medicine
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          The LifeNet Health Institute of Regenerative Medicine (IRM), established in 2012, serves as a global centre 
          of excellence for research and development. The mission is to apply regenerative medicine principles to enhance 
          bioproducts and develop novel therapeutic approaches derived from, or designed to enhance, tissue allografts 
          and organ transplantation.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          As home to LifeNet Health's R&D operations, the IRM is committed to improving healing across multiple fronts:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-700 text-lg ml-4">
          <li>Bone and orthopedic reconstruction</li>
          <li>Cardiovascular repair and valve technologies</li>
          <li>Skin and wound healing therapies</li>
          <li>Sports medicine solutions</li>
          <li>Vascular and soft-tissue applications</li>
          <li>Dental and craniofacial reconstruction</li>
          <li>Organ transplantation and novel biotherapies</li>
        </ul>
      </div>

      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Research Tracks</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {researchTracks.map((track, index) => (
            <div key={index} className="dashboard-card">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {track.title}
              </h3>
              <p className="text-gray-600">
                {track.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Collaborate With Us
        </h2>
        <p className="text-lg text-gray-700 mb-8">
          LifeNet Health collaborates with universities, hospitals and industry partners to push regenerative medicine 
          forward. If you're interested in partnering on research, please fill in the form below.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Name:
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email:
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label htmlFor="organization" className="block text-sm font-medium text-gray-700 mb-2">
              Organization / Institution:
            </label>
            <input
              type="text"
              id="organization"
              value={formData.organization}
              onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label htmlFor="areaOfInterest" className="block text-sm font-medium text-gray-700 mb-2">
              Area of Interest:
            </label>
            <textarea
              id="areaOfInterest"
              value={formData.areaOfInterest}
              onChange={(e) => setFormData({ ...formData, areaOfInterest: e.target.value })}
              required
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            Submit Collaboration Request
          </button>
        </form>
      </div>

      <div className="mt-12 bg-blue-50 rounded-lg p-6">
        <p className="text-sm text-gray-700">
          © 2025 DAMUA • LifeNet Health. Research module demonstration.
        </p>
      </div>
    </div>
  );
}
