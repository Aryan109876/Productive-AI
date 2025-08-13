import React, { useState } from 'react';
import { 
  Github, 
  GitPullRequest, 
  MessageSquare, 
  CheckCircle,
  AlertTriangle,
  Code,
  Brain,
  Star,
  GitBranch,
  Users,
  Clock
} from 'lucide-react';

interface CodeReview {
  id: number;
  title: string;
  author: string;
  repository: string;
  branch: string;
  status: 'pending' | 'approved' | 'changes-requested';
  createdAt: string;
  linesAdded: number;
  linesRemoved: number;
  comments: number;
  aiScore: number;
  aiSuggestions: string[];
  files: string[];
}

const reviews: CodeReview[] = [
  {
    id: 1,
    title: 'Implement user authentication with JWT',
    author: 'Alex Johnson',
    repository: 'backend-api',
    branch: 'feature/auth-jwt',
    status: 'pending',
    createdAt: '2 hours ago',
    linesAdded: 234,
    linesRemoved: 12,
    comments: 3,
    aiScore: 87,
    aiSuggestions: [
      'Consider adding input validation for email format',
      'Token expiration could be configurable',
      'Add rate limiting for login attempts'
    ],
    files: ['src/auth/jwt.ts', 'src/middleware/auth.ts', 'tests/auth.test.ts']
  },
  {
    id: 2,
    title: 'Optimize database queries in user service',
    author: 'Sarah Davis',
    repository: 'backend-api',
    branch: 'performance/db-optimization',
    status: 'approved',
    createdAt: '1 day ago',
    linesAdded: 89,
    linesRemoved: 156,
    comments: 8,
    aiScore: 94,
    aiSuggestions: [
      'Excellent use of database indexing',
      'Query optimization reduces response time by 60%',
      'Consider adding connection pooling'
    ],
    files: ['src/services/user.service.ts', 'src/database/queries.ts']
  },
  {
    id: 3,
    title: 'Add responsive design to dashboard',
    author: 'Mike Chen',
    repository: 'frontend-app',
    branch: 'feature/responsive-dashboard',
    status: 'changes-requested',
    createdAt: '3 days ago',
    linesAdded: 445,
    linesRemoved: 78,
    comments: 12,
    aiScore: 72,
    aiSuggestions: [
      'Mobile breakpoints need adjustment',
      'Consider using CSS Grid for layout',
      'Some components exceed recommended bundle size'
    ],
    files: ['src/components/Dashboard.tsx', 'src/styles/responsive.css']
  }
];

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  approved: 'bg-green-100 text-green-800 border-green-200',
  'changes-requested': 'bg-red-100 text-red-800 border-red-200'
};

const statusIcons = {
  pending: Clock,
  approved: CheckCircle,
  'changes-requested': AlertTriangle
};

export function CodeReview() {
  const [selectedReview, setSelectedReview] = useState<CodeReview | null>(null);

  return (
    <div className="flex h-full">
      <div className="flex-1 p-8 bg-gray-50 overflow-auto">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Code Review Assistant</h1>
              <p className="text-gray-600">AI-powered code analysis and review suggestions</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Github className="w-5 h-5" />
                <span>Connected to GitHub</span>
              </div>
            </div>
          </div>

          {/* AI Analytics Banner */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 border border-green-200 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Brain className="w-8 h-8 text-green-600" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">AI Code Analysis</h3>
                  <p className="text-gray-600">Advanced pattern recognition and best practice suggestions</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <p className="text-2xl font-bold text-green-600">40%</p>
                  <p className="text-sm text-gray-600">Time Saved</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-600">95%</p>
                  <p className="text-sm text-gray-600">Bug Detection</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-purple-600">12</p>
                  <p className="text-sm text-gray-600">Reviews Today</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Review List */}
        <div className="space-y-4">
          {reviews.map((review) => {
            const StatusIcon = statusIcons[review.status];
            return (
              <div
                key={review.id}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedReview(review)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <GitPullRequest className="w-5 h-5 text-blue-600" />
                      <h3 className="text-lg font-semibold text-gray-900">{review.title}</h3>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>{review.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Github className="w-4 h-4" />
                        <span>{review.repository}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <GitBranch className="w-4 h-4" />
                        <span>{review.branch}</span>
                      </div>
                      <span>{review.createdAt}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1">
                      <Brain className="w-4 h-4 text-purple-600" />
                      <span className="text-sm font-medium text-purple-600">{review.aiScore}/100</span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center space-x-1 ${statusColors[review.status]}`}>
                      <StatusIcon className="w-3 h-3" />
                      <span>{review.status.replace('-', ' ').toUpperCase()}</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6 text-sm">
                    <div className="flex items-center space-x-1 text-green-600">
                      <span>+{review.linesAdded}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-red-600">
                      <span>-{review.linesRemoved}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <MessageSquare className="w-4 h-4" />
                      <span>{review.comments} comments</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <Code className="w-4 h-4" />
                      <span>{review.files.length} files</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-purple-600" />
                    <span className="text-sm text-purple-600 font-medium">AI Enhanced</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Review Detail Panel */}
      {selectedReview && (
        <div className="w-96 bg-white border-l border-gray-200 p-6 overflow-auto">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900">{selectedReview.title}</h3>
              <button
                onClick={() => setSelectedReview(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center justify-between">
                <span>Author:</span>
                <span className="font-medium">{selectedReview.author}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Repository:</span>
                <span className="font-medium">{selectedReview.repository}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Branch:</span>
                <span className="font-medium">{selectedReview.branch}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>AI Score:</span>
                <span className="font-medium text-purple-600">{selectedReview.aiScore}/100</span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
              <Brain className="w-4 h-4 mr-2 text-purple-600" />
              AI Suggestions
            </h4>
            <div className="space-y-3">
              {selectedReview.aiSuggestions.map((suggestion, index) => (
                <div key={index} className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <p className="text-sm text-gray-700">{suggestion}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
              <Code className="w-4 h-4 mr-2 text-blue-600" />
              Modified Files
            </h4>
            <div className="space-y-2">
              {selectedReview.files.map((file, index) => (
                <div key={index} className="p-2 bg-gray-50 rounded border text-sm font-mono text-gray-700">
                  {file}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <button className="w-full py-2 px-4 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors duration-200">
              Approve Review
            </button>
            <button className="w-full py-2 px-4 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors duration-200">
              Request Changes
            </button>
            <button className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors duration-200">
              Add Comment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}