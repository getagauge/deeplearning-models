import React from 'react'

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
        🚀 <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          새 프로젝트
        </span>
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        현대적이고 아름다운 태스크 관리 애플리케이션입니다. 
        할 일을 추가하고 완료 상태를 관리해보세요!
      </p>
    </header>
  )
}