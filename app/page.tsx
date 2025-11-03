import Link from 'next/link';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Welcome to LifeNet Health
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Advancing regenerative medicine and maximizing the gift of donation through science and innovation.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <Link href="/analytics" className="dashboard-card group">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600">
            Analytics & Control Tower
          </h2>
          <p className="text-gray-600">
            Real-time dashboards and evidence packs to drive decisions and demonstrate impact.
          </p>
        </Link>

        <Link href="/research" className="dashboard-card group">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600">
            Tissue Science & Research
          </h2>
          <p className="text-gray-600">
            Advancing regenerative medicine and maximizing the gift of donation through science and innovation.
          </p>
        </Link>

        <Link href="/education" className="dashboard-card group">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600">
            Clinical Education
          </h2>
          <p className="text-gray-600">
            Empowering surgeons, residents, nurses and allied professionals through hands-on training, webinars and academies.
          </p>
        </Link>
      </div>

      <div className="bg-blue-50 rounded-lg p-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Our Mission
        </h2>
        <p className="text-lg text-gray-700 max-w-4xl mx-auto">
          The LifeNet platform includes a policy-grade analytics suite that aggregates data across all modules. 
          Administrators can monitor participation, maturity progression, time-to-competency, geographic reach, 
          wound outcomes, donor-recipient engagement, community outreach and more.
        </p>
      </div>
    </div>
  );
}
