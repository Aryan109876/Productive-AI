import React from 'react';
import { 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  Users,
  MessageSquare,
  Code,
  Calendar,
  Award
} from 'lucide-react';

const stats = [
  { label: 'Tasks Completed', value: '127', change: '+12%', icon: CheckCircle, color: 'green' },
  { label: 'Meeting Hours Saved', value: '24.5', change: '+8%', icon: Clock, color: 'blue' },
  { label: 'Code Reviews', value: '43', change: '+15%', icon: Code, color: 'purple' },
  { label: 'Team Productivity', value: '94%', change: '+5%', icon: TrendingUp, color: 'orange' },
];

const recentActivity = [
  { type: 'meeting', title: 'Sprint Planning Notes Generated', time: '2 minutes ago', status: 'completed' },
  { type: 'task', title: 'High Priority: API Integration', time: '15 minutes ago', status: 'in-progress' },
  { type: 'review', title: 'Auth Module Review Completed', time: '1 hour ago', status: 'completed' },
  { type: 'meeting', title: 'Client Call Transcription Ready', time: '2 hours ago', status: 'completed' },
];

const upcomingTasks = [
  { title: 'Database Migration Review', priority: 'high', due: '2 hours', project: 'Backend API' },
  { title: 'UI Component Testing', priority: 'medium', due: '4 hours', project: 'Frontend' },
  { title: 'Security Audit Meeting', priority: 'high', due: '6 hours', project: 'DevOps' },
];

export function Dashboard() {
  return (
    <div className="flex-1 overflow-auto bg-gray-50">
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's your productivity overview.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            const colorClasses = {
              green: 'bg-green-50 text-green-600 border-green-200',
              blue: 'bg-blue-50 text-blue-600 border-blue-200',
              purple: 'bg-purple-50 text-purple-600 border-purple-200',
              orange: 'bg-orange-50 text-orange-600 border-orange-200',
            };
            
            return (
              <div key={stat.label} className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg border ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                    {stat.change}
                  </span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Recent Activity */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-blue-600" />
                Recent Activity
              </h2>
            </div>
            <div className="p-0">
              {recentActivity.map((activity, index) => (
                <div key={index} className="p-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors duration-200">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 mb-1">{activity.title}</p>
                      <p className="text-sm text-gray-500">{activity.time}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      activity.status === 'completed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {activity.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Tasks */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <Award className="w-5 h-5 mr-2 text-purple-600" />
                Priority Tasks
              </h2>
            </div>
            <div className="p-0">
              {upcomingTasks.map((task, index) => (
                <div key={index} className="p-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors duration-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{task.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      task.priority === 'high' 
                        ? 'bg-red-100 text-red-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {task.priority}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{task.project}</span>
                    <span className="text-blue-600 font-medium">Due in {task.due}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
            AI Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600 mb-1">3.2x</p>
              <p className="text-sm text-gray-600">Productivity Increase</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600 mb-1">85%</p>
              <p className="text-sm text-gray-600">Meeting Time Saved</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600 mb-1">92%</p>
              <p className="text-sm text-gray-600">Task Completion Rate</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}