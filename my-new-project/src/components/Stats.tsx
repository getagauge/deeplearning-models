import React from 'react'

interface StatsProps {
  completed: number
  total: number
}

export const Stats: React.FC<StatsProps> = ({ completed, total }) => {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">진행 상황</h2>
      
      <div className="space-y-6">
        {/* Progress Circle */}
        <div className="flex justify-center">
          <div className="relative w-32 h-32">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#e5e7eb"
                strokeWidth="8"
                fill="transparent"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#3b82f6"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={`${percentage * 2.51} 251`}
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-gray-800">{percentage}%</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="space-y-4">
          <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
            <span className="text-blue-800 font-medium">완료됨</span>
            <span className="text-blue-900 font-bold text-lg">{completed}</span>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-700 font-medium">남은 할 일</span>
            <span className="text-gray-900 font-bold text-lg">{total - completed}</span>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
            <span className="text-purple-800 font-medium">전체</span>
            <span className="text-purple-900 font-bold text-lg">{total}</span>
          </div>
        </div>

        {/* Motivational message */}
        <div className="text-center p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
          {percentage === 100 && total > 0 ? (
            <div>
              <div className="text-2xl mb-2">🎉</div>
              <p className="text-green-800 font-medium">모든 할 일을 완료했습니다!</p>
            </div>
          ) : percentage >= 50 ? (
            <div>
              <div className="text-2xl mb-2">💪</div>
              <p className="text-blue-800 font-medium">절반 이상 완료! 잘하고 있어요!</p>
            </div>
          ) : (
            <div>
              <div className="text-2xl mb-2">🌟</div>
              <p className="text-purple-800 font-medium">시작이 반이에요! 화이팅!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}