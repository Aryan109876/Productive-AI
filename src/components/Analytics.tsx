import React from 'react';
import { 
  TrendingUp, 
  Users, 
  Clock, 
  Target,
  BarChart3,
  PieChart,
  Activity,
  Award,
  Brain,
  Zap
} from 'lucide-react';

const metrics = [
  { 
    label: 'Productivity Increase', 
    value: '3.2x', 
    change: '+42%', 
    trend: 'up',
    icon: TrendingUp,
    color: 'blue'
  },
  { 
    label: 'Meeting Time Saved', 
    value: '24.5h', 
    change: '+18%', 
    trend: 'up',
    icon: Clock,
    color: 'green'
  },
  { 
    label: 'Code Review Efficiency', 
    value: '89%', 
    change: '+25%', 
    trend: 'up',
    icon: Target,
    color: 'purple'
  },
  { 
    label: 'Team Satisfaction', 
    value: '94%', 
    change: '+12%', 
    trend: 'up',
    icon: Users,
    color: 'orange'
  }
];

const weeklyData = [
  { day: 'Mon', productivity: 85, meetings: 3, tasks: 12 },
  { day: 'Tue', productivity: 92, meetings: 2, tasks: 15 },
  { day: 'Wed', productivity: 88, meetings: 4, tasks: 11 },
  { day: 'Thu', productivity: 95, meetings: 1, tasks: 18 },
  { day: 'Fri', productivity: 90, meetings: 3, tasks: 14 },
];

const aiInsights = [
  {
    title: 'Peak Productivity Hours',
    insight: 'Your team is most productive between 10 AM - 12 PM',
    recommendation: 'Schedule important tasks during this window',
    impact: 'high'
  },
  {
    title: 'Meeting Optimization',
    insight: 'Meetings under 30 minutes have 40% higher satisfaction',
    recommendation: 'Keep meetings focused and time-boxed',
    impact: 'medium'
  },
  {
    title: 'Code Review Patterns',
    insight: 'Reviews completed within 2 hours have fewer revisions',
    recommendation: 'Implement immediate review notifications',
    impact: 'high'
  }
];

export function Analytics() {
  return (
    <div className="flex-1 p-8 bg-gray-50 overflow-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
        <p className="text-gray-600">AI-powered insights and productivity metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          const colorClasses = {
            blue: 'bg-blue-50 text-blue-600 border-blue-200',
            green: 'bg-green-50 text-green-600 border-green-200',
            purple: 'bg-purple-50 text-purple-600 border-purple-200',
            orange: 'bg-orange-50 text-orange-600 border-orange-200'
          };

          return (
            <div key={metric.label} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg border ${colorClasses[metric.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                  metric.trend === 'up' ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'
                }`}>
                  {metric.change}
                </span>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</p>
                <p className="text-sm text-gray-600">{metric.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Productivity Chart */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
              Weekly Productivity
            </h2>
          </div>
          
          <div className="space-y-4">
            {weeklyData.map((day) => (
              <div key={day.day} className="flex items-center space-x-4">
                <div className="w-12 text-sm font-medium text-gray-600">{day.day}</div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${day.productivity}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-900">{day.productivity}%</span>
                  </div>
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>{day.meetings} meetings</span>
                    <span>{day.tasks} tasks</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Brain className="w-5 h-5 mr-2 text-purple-600" />
              AI Insights
            </h2>
          </div>
          
          <div className="space-y-4">
            {aiInsights.map((insight, index) => (
              <div key={index} className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-sm font-semibold text-gray-900">{insight.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    insight.impact === 'high' 
                      ? 'bg-red-100 text-red-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {insight.impact} impact
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{insight.insight}</p>
                <p className="text-sm text-purple-700 font-medium">{insight.recommendation}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">This Week</p>
              <p className="text-lg font-semibold text-gray-900">Outstanding Performance</p>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Tasks Completed</span>
              <span className="font-medium text-gray-900">47/50</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">On-time Delivery</span>
              <span className="font-medium text-gray-900">96%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Code Quality Score</span>
              <span className="font-medium text-gray-900">A+</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <PieChart className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Time Distribution</p>
              <p className="text-lg font-semibold text-gray-900">Well Balanced</p>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Development</span>
              <span className="font-medium text-gray-900">65%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Meetings</span>
              <span className="font-medium text-gray-900">20%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Reviews</span>
              <span className="font-medium text-gray-900">15%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Achievements</p>
              <p className="text-lg font-semibold text-gray-900">Top Performer</p>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Sprint Goals Met</span>
              <span className="font-medium text-gray-900">100%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Peer Reviews</span>
              <span className="font-medium text-gray-900">4.8/5.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Innovation Score</span>
              <span className="font-medium text-gray-900">Excellent</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Recommendation Banner */}
      <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Zap className="w-8 h-8" />
            <div>
              <h3 className="text-xl font-semibold mb-2">Weekly AI Recommendation</h3>
              <p className="text-green-100">
                Based on your productivity patterns, consider scheduling deep work sessions 
                during your peak hours (10 AM - 12 PM) to maximize output quality.
              </p>
            </div>
          </div>
          <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200">
            Apply Suggestion
          </button>
        </div>
      </div>
    </div>
  );
}