import React from 'react';
import {
  Building,
  WarningAlt,
  Document,
  ChartLine,
 
  ArrowRight,
  CheckmarkFilled,
  CloseFilled,
  Time,
  Activity,
  EventSchedule,
  GraphicalDataFlow,
  ArrowUp,
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
} from '@carbon/icons-react';

const DashboardPage = () => {
  // Mock data - in production, fetch from API
  const stats = [
    {
      title: 'Total SMIs',
      value: '247',
      change: '+12',
      trend: 'up',
      icon: Building,
      color: 'blue'
    },
    {
      title: 'Active Cases',
      value: '18',
      change: '+3',
      trend: 'up',
      icon: Document,
      color: 'amber'
    },
    {
      title: 'High Risk Alerts',
      value: '5',
      change: '-2',
      trend: 'down',
      icon: WarningAlt,
      color: 'red'
    },
    {
      title: 'Reports Generated',
      value: '142',
      change: '+8',
      trend: 'up',
      icon: ChartLine,
      color: 'green'
    }
  ];

  const recentCases = [
    {
      id: 'CASE-2024-089',
      smi: 'FirstCapital Securities',
      type: 'Suspicious Transaction',
      status: 'Under Investigation',
      priority: 'High',
      assignee: 'J. Moyo',
      date: '2024-11-28'
    },
    {
      id: 'CASE-2024-087',
      smi: 'Morgan & Co Brokers',
      type: 'Large Cash Deposit',
      status: 'Pending Review',
      priority: 'Medium',
      assignee: 'T. Ncube',
      date: '2024-11-27'
    },
    {
      id: 'CASE-2024-085',
      smi: 'Zimbabwe Investment Bank',
      type: 'Structuring',
      status: 'Escalated',
      priority: 'High',
      assignee: 'M. Chikwanha',
      date: '2024-11-26'
    },
    {
      id: 'CASE-2024-083',
      smi: 'Harare Securities',
      type: 'Unusual Activity Pattern',
      status: 'Closed',
      priority: 'Low',
      assignee: 'K. Mutasa',
      date: '2024-11-25'
    }
  ];

  const riskAlerts = [
    {
      id: 'ALT-2024-156',
      smi: 'Delta Trading Ltd',
      message: 'Multiple high-value transactions from high-risk jurisdiction',
      severity: 'Critical',
      time: '2 hours ago'
    },
    {
      id: 'ALT-2024-155',
      smi: 'Pioneer Investments',
      message: 'Sudden increase in transaction volume (450% above baseline)',
      severity: 'High',
      time: '5 hours ago'
    },
    {
      id: 'ALT-2024-154',
      smi: 'Apex Securities',
      message: 'Client with PEP connection flagged',
      severity: 'Medium',
      time: '1 day ago'
    }
  ];

  const recentActivity = [
    { action: 'Case CASE-2024-089 assigned to J. Moyo', user: 'System', time: '10 min ago' },
    { action: 'Risk assessment completed for FirstCapital Securities', user: 'R. Sibanda', time: '1 hour ago' },
    { action: 'Regulatory report submitted to RBZ', user: 'A. Mapfumo', time: '2 hours ago' },
    { action: 'New SMI onboarded: Bulawayo Investment Partners', user: 'L. Dube', time: '3 hours ago' },
    { action: 'User permissions updated for compliance team', user: 'Admin', time: '4 hours ago' }
  ];

  const getStatColor = (color) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-800',
      amber: 'bg-amber-100 text-amber-800',
      red: 'bg-red-100 text-red-800',
      green: 'bg-green-100 text-green-800'
    };
    return colors[color] || colors.blue;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      High: 'bg-red-100 text-red-800',
      Medium: 'bg-yellow-100 text-yellow-800',
      Low: 'bg-green-100 text-green-800'
    };
    return colors[priority] || colors.Medium;
  };

  const getStatusColor = (status) => {
    const colors = {
      'Under Investigation': 'bg-blue-100 text-blue-800',
      'Pending Review': 'bg-yellow-100 text-yellow-800',
      'Escalated': 'bg-red-100 text-red-800',
      'Closed': 'bg-gray-100 text-gray-800'
    };
    return colors[status] || colors['Pending Review'];
  };

  const getSeverityColor = (severity) => {
    const colors = {
      Critical: 'bg-red-100 text-red-800 border-red-300',
      High: 'bg-orange-100 text-orange-800 border-orange-300',
      Medium: 'bg-yellow-100 text-yellow-800 border-yellow-300'
    };
    return colors[severity] || colors.Medium;
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-amber-800 to-amber-900 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Welcome back, John</h1>
        <p className="text-amber-100">Here's what's happening with your AML/TF monitoring today.</p>
        <div className="mt-4 flex items-center gap-2 text-sm text-amber-100">
          <Time size={16} />
          <span>Last login: Today at 08:45 AM</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${getStatColor(stat.color)}`}>
                  <Icon size={24} />
                </div>
                <div className="flex items-center gap-1 text-sm">
                  {stat.trend === 'up' ? (
                    <ArrowUpRight size={16} className="text-green-600" />
                  ) : (
                    <ArrowDownRight size={16} className="text-red-600" />
                  )}
                  <span className={stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                    {stat.change}
                  </span>
                </div>
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">{stat.title}</h3>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Cases */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recent Cases</h2>
            <a href="/cases/active" className="text-amber-800 hover:text-amber-900 text-sm font-medium flex items-center gap-1">
              View All
              <ArrowRight size={16} />
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Case ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">SMI</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Priority</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentCases.map((case_) => (
                  <tr key={case_.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <a href={`/cases/${case_.id}`} className="text-sm font-medium text-amber-800 hover:text-amber-900">
                        {case_.id}
                      </a>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{case_.smi}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{case_.type}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(case_.status)}`}>
                        {case_.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(case_.priority)}`}>
                        {case_.priority}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Risk Alerts */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Risk Alerts</h2>
            <a href="/alerts" className="text-amber-800 hover:text-amber-900 text-sm font-medium flex items-center gap-1">
              View All
              <ArrowRight size={16} />
            </a>
          </div>
          <div className="p-6 space-y-4">
            {riskAlerts.map((alert) => (
              <div key={alert.id} className={`p-4 border-l-4 rounded ${getSeverityColor(alert.severity)}`}>
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xs font-semibold">{alert.id}</span>
                  <span className="text-xs text-gray-500">{alert.time}</span>
                </div>
                <h4 className="font-medium text-sm mb-1">{alert.smi}</h4>
                <p className="text-sm text-gray-700">{alert.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="p-2 bg-gray-100 rounded-full">
                  <Activity size={16} className="text-gray-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.action}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">{activity.user}</span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <a href="/cases/new" className="bg-white border-2 border-amber-800 rounded-lg p-6 hover:bg-amber-50 transition-colors group">
          <Document size={32} className="text-amber-800 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Create New Case</h3>
          <p className="text-sm text-gray-600">Initiate a new investigation case</p>
        </a>
        <a href="/reports/custom" className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:bg-gray-50 transition-colors group">
          <ChartLine size={32} className="text-gray-700 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Generate Report</h3>
          <p className="text-sm text-gray-600">Create custom compliance reports</p>
        </a>
        <a href="/smi/onboarding" className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:bg-gray-50 transition-colors group">
          <Building size={32} className="text-gray-700 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Onboard SMI</h3>
          <p className="text-sm text-gray-600">Register new market intermediary</p>
        </a>
      </div>
    </div>
  );
};

export default DashboardPage;