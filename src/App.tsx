import './App.css'
import Datepicker from './components/Datepicker'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-8 animate-bounce">
          KBTG
        </h1>
        <p className="text-xl text-blue-100 mb-4">
          Welcome to React with Vite + Tailwind CSS
        </p>
        <p className="text-2xl mb-8">
          🎉 Your React application is up and running!
        </p>
        
        {/* Datepicker Component */}
        <div className="mb-8">
          <p className="text-white mb-4 text-lg">Select a date:</p>
          <Datepicker />
        </div>
        
        <div className="space-x-4">
          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            Get Started
          </button>
          <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
            Learn More
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
