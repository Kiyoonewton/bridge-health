'use client';

import { useState } from 'react';

export default function Education() {
  const [labFormData, setLabFormData] = useState({
    name: '',
    email: '',
    specialty: '',
    topicsOfInterest: '',
  });

  const handleLabSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Lab registration submitted! We will contact you soon.');
    setLabFormData({ name: '', email: '', specialty: '', topicsOfInterest: '' });
  };

  const trainingTopics = [
    'Aortic valve repair/replacement',
    'Pulmonary valve repair/replacement',
    'Coronary artery bypass surgery (CABG)',
    'Mitral valve repair',
    'Rotator cuff and shoulder reconstruction (RCR/VGD)',
    'Suturing & anastomoses',
    'Knee enlargement, autologous and allogeneic repair',
    'Fistula creation',
  ];

  const cePrograms = [
    {
      title: 'Allograft Tissue: Pacility Regulations',
      description: 'Understand the various types of allograft tissue used in hospital settings, organizations that govern allograft programmes and how Joint Commission standards impact tissue policies.',
    },
    {
      title: 'Compassion Fatigue: Reclaim the Joy of Caring',
      description: 'Learn about the causes of compassion fatigue and strategies to restore balance and joy in caregiving roles.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Clinical Education
        </h1>
        <p className="text-xl text-gray-600">
          Empowering surgeons, residents, nurses and allied professionals through hands-on training, webinars and academies.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Train with the Experts
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          LifeNet Health supports the advancement of clinical expertise by providing donated human tissue to teaching 
          institutions for hands-on training. Residents, fellows and practicing surgeons refine surgical techniques 
          utilizing donated tissue. Topics include:
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {trainingTopics.map((topic, index) => (
            <div key={index} className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              <span className="text-gray-700">{topic}</span>
            </div>
          ))}
        </div>

        <p className="text-lg text-gray-700 mb-8">
          Hands-on training made possible through the gift of donation can improve surgical skills and patient outcomes. 
          Use the form below to register your interest in an upcoming lab.
        </p>

        <form onSubmit={handleLabSubmit} className="space-y-6 bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Register Interest</h3>
          
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Name:
            </label>
            <input
              type="text"
              id="name"
              value={labFormData.name}
              onChange={(e) => setLabFormData({ ...labFormData, name: e.target.value })}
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
              value={labFormData.email}
              onChange={(e) => setLabFormData({ ...labFormData, email: e.target.value })}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label htmlFor="specialty" className="block text-sm font-medium text-gray-700 mb-2">
              Specialty:
            </label>
            <input
              type="text"
              id="specialty"
              value={labFormData.specialty}
              onChange={(e) => setLabFormData({ ...labFormData, specialty: e.target.value })}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label htmlFor="topicsOfInterest" className="block text-sm font-medium text-gray-700 mb-2">
              Topics of Interest:
            </label>
            <textarea
              id="topicsOfInterest"
              value={labFormData.topicsOfInterest}
              onChange={(e) => setLabFormData({ ...labFormData, topicsOfInterest: e.target.value })}
              required
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            Register Interest
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Continuing Education (CE) Programs
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-8">
          LifeNet Health offers instructor-led continuing education programmes with no cost to our health care partners. 
          Topics focus on organ and tissue donation and transplantation, including allograft tissue safety and use, 
          caring for those affected, compassion fatigue and more. Many sessions are available as webinars through our 
          Donation 360 series.
        </p>

        <div className="space-y-6">
          {cePrograms.map((program, index) => (
            <div key={index} className="dashboard-card">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {program.title}
              </h3>
              <p className="text-gray-600">
                {program.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-blue-50 p-6 rounded-lg">
          <p className="text-gray-700">
            Interested in upcoming webinars? Check the schedule or contact us at info@lifenethealth.org.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Academies & Self-Guided Learning
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          For self-paced study, LifeNet Health operates online academies:
        </p>

        <div className="space-y-4">
          <div className="border-l-4 border-blue-600 pl-6 py-2">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Allograft Academy™</h3>
            <p className="text-gray-700">
              Curated resources and courses on the use of allografts in clinical practice.
            </p>
          </div>

          <div className="border-l-4 border-blue-600 pl-6 py-2">
            <h3 className="text-xl font-bold text-gray-900 mb-2">BioEd Academy</h3>
            <p className="text-gray-700">
              Interactive modules and e-learning materials for bioscience professionals.
            </p>
          </div>
        </div>

        <p className="text-gray-600 mt-6">
          Please note that these academies are hosted separately; contact your LifeNet representative for access.
        </p>
      </div>

      <div className="mt-12 bg-blue-50 rounded-lg p-6">
        <p className="text-sm text-gray-700">
          © 2025 DAMUA • LifeNet Health. Education module demonstration.
        </p>
      </div>
    </div>
  );
}
