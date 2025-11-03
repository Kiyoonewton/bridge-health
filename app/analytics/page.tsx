export default function Analytics() {
  const dashboards = [
    {
      title: 'Education Dashboard',
      description: 'Track participation in Train with the Experts labs and CE webinars, monitor mastery scores and identify areas requiring remediation.',
    },
    {
      title: 'Research Dashboard',
      description: 'Visualize active research projects, collaborator engagement and pipeline of translational studies.',
    },
    {
      title: 'Donor & Community Dashboard',
      description: 'Measure donor registrations, volunteer hours, financial submissions and recipient thank-you messages.',
    },
    {
      title: 'Workforce Dashboard',
      description: 'Analyze competency attainment, micro-credential completions and skills passport coverage across staff roles.',
    },
    {
      title: 'Wound Outcomes Dashboard',
      description: 'Monitor time-to-healing, re-ulceration rates and amputation avoidance by condition, age and location.',
    },
    {
      title: 'Donor-Recipient Dashboard',
      description: 'Summarize opt-in rates, message throughput, satisfaction scores and resolution metrics.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Analytics & Control Tower
        </h1>
        <p className="text-xl text-gray-600">
          Real-time dashboards and evidence packs to drive decisions and demonstrate impact.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Overview</h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          The LifeNet platform includes a policy-grade analytics suite that aggregates data across all modules. 
          Administrators can monitor participation, maturity progression, time-to-competency, geographic reach, 
          wound outcomes, donor-recipient engagement, community outreach and more. The control tower presents 
          configurable charts and dashboards, enabling leadership to make evidence-based decisions and report 
          impact to boards, accreditors and donors.
        </p>
      </div>

      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Example Dashboards</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {dashboards.map((dashboard, index) => (
            <div key={index} className="dashboard-card">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {dashboard.title}
              </h3>
              <p className="text-gray-600">
                {dashboard.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 bg-blue-50 rounded-lg p-6">
        <p className="text-sm text-gray-700">
          © 2025 DAMUA • LifeNet Health. Analytics module demonstration.
        </p>
      </div>
    </div>
  );
}
