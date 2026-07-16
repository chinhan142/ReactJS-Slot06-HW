import { WeatherWidget } from './components/WeatherWidget'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Bài Tập 5: Cô lập môi trường mạng bằng Mocking</h1>
        <p className="student-info">
          <span><strong>Môn học:</strong> Module 3 - ReactJS & Redux</span>
          <span className="separator">|</span>
          <span><strong>Bài tập:</strong> Kỹ thuật Mocking Unit Test</span>
        </p>
      </header>

      <main className="app-main">
        <WeatherWidget />
      </main>

      <footer className="app-footer">
        <p>© 2026 - Báo cáo thực hành ReactJS Testing (Vitest + React Testing Library)</p>
      </footer>
    </div>
  )
}

export default App
