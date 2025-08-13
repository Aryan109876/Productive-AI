import React, { useState } from 'react';
import { 
  Mic, 
  Upload, 
  FileText, 
  Clock, 
  Users,
  Brain,
  Download,
  Play,
  Pause,
  Square
} from 'lucide-react';

const meetingHistory = [
  {
    id: 1,
    title: 'Sprint Planning - Q1 2025',
    date: '2025-01-15',
    duration: '1h 23m',
    attendees: 8,
    status: 'completed',
    summary: 'Discussed Q1 goals, resource allocation, and sprint objectives. Key decisions made on API architecture.',
    keyPoints: [
      'API v2 migration scheduled for February',
      'New authentication system approved',
      'Mobile app development timeline confirmed'
    ]
  },
  {
    id: 2,
    title: 'Client Onboarding Call',
    date: '2025-01-14',
    duration: '45m',
    attendees: 4,
    status: 'completed',
    summary: 'Initial client requirements gathering and project scope definition.',
    keyPoints: [
      'Budget confirmed at $50k',
      'Timeline: 3 months delivery',
      'Weekly progress meetings scheduled'
    ]
  }
];

export function MeetingNotes() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [selectedMeeting, setSelectedMeeting] = useState(null);

  return (
    <div className="flex h-full">
      {/* Main Content */}
      <div className="flex-1 p-8 bg-gray-50">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Meeting Notes</h1>
          <p className="text-gray-600">AI-powered transcription and intelligent summarization</p>
        </div>

        {/* Recording Controls */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Mic className="w-5 h-5 mr-2 text-blue-600" />
            Live Recording
          </h2>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsRecording(!isRecording)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  isRecording
                    ? 'bg-red-500 hover:bg-red-600 text-white'
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              >
                {isRecording ? (
                  <>
                    <Square className="w-5 h-5" />
                    <span>Stop Recording</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    <span>Start Recording</span>
                  </>
                )}
              </button>
              
              <div className="flex items-center space-x-2">
                <Upload className="w-5 h-5 text-gray-400" />
                <button className="text-blue-600 hover:text-blue-700 font-medium">
                  Upload Audio File
                </button>
              </div>
            </div>
            
            {isRecording && (
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600">Recording: {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}</span>
              </div>
            )}
          </div>
          
          {isRecording && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Brain className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium text-gray-700">AI Processing</span>
              </div>
              <div className="text-sm text-gray-600">
                Real-time transcription: "Let's start today's sprint planning meeting..."
              </div>
            </div>
          )}
        </div>

        {/* Meeting History */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-green-600" />
              Meeting History
            </h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {meetingHistory.map((meeting) => (
              <div
                key={meeting.id}
                className="p-6 hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                onClick={() => setSelectedMeeting(meeting)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-medium text-gray-900">{meeting.title}</h3>
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                    {meeting.status}
                  </span>
                </div>
                
                <div className="flex items-center space-x-6 text-sm text-gray-600 mb-3">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{meeting.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{meeting.attendees} attendees</span>
                  </div>
                  <span>{meeting.date}</span>
                </div>
                
                <p className="text-gray-700 mb-3">{meeting.summary}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Brain className="w-4 h-4 text-purple-600" />
                    <span className="text-sm text-purple-600 font-medium">AI Summary Generated</span>
                  </div>
                  <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm font-medium">
                    <Download className="w-4 h-4" />
                    <span>Export</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Meeting Detail Panel */}
      {selectedMeeting && (
        <div className="w-96 bg-white border-l border-gray-200 p-6 overflow-auto">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {selectedMeeting.title}
            </h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p>Date: {selectedMeeting.date}</p>
              <p>Duration: {selectedMeeting.duration}</p>
              <p>Attendees: {selectedMeeting.attendees}</p>
            </div>
          </div>
          
          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3">AI Summary</h4>
            <p className="text-gray-700 text-sm leading-relaxed">
              {selectedMeeting.summary}
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Key Points</h4>
            <ul className="space-y-2">
              {selectedMeeting.keyPoints.map((point, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <button
            onClick={() => setSelectedMeeting(null)}
            className="mt-6 w-full py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors duration-200"
          >
            Close Details
          </button>
        </div>
      )}
    </div>
  );
}