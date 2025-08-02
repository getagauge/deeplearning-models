import { useState } from 'react'
import { Header } from './components/Header'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import { Stats } from './components/Stats'

export interface Task {
  id: string
  text: string
  completed: boolean
  createdAt: Date
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      text: '새 프로젝트 시작하기',
      completed: true,
      createdAt: new Date()
    },
    {
      id: '2', 
      text: 'UI 디자인 완성하기',
      completed: false,
      createdAt: new Date()
    },
    {
      id: '3',
      text: '코드 리팩토링',
      completed: false,
      createdAt: new Date()
    }
  ])

  const addTask = (text: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: new Date()
    }
    setTasks([newTask, ...tasks])
  }

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const completedTasks = tasks.filter(task => task.completed).length
  const totalTasks = tasks.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Header />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2">
            <TaskForm onAddTask={addTask} />
            <TaskList 
              tasks={tasks}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
            />
          </div>
          
          <div className="lg:col-span-1">
            <Stats completed={completedTasks} total={totalTasks} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
