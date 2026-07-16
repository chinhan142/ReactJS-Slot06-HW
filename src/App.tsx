import SmartCounter from './components/SmartCounter'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Bài Tập 9: Thiết kế Bộ Đếm Thông Minh (TDD)</h1>
        <p className="student-info">Môn học: ReactJS - Slot 06 Redux</p>
      </header>
      
      <main className="app-main">
        <SmartCounter />
      </main>
      
      <footer className="app-footer">
        <p>© 2026 - Bài tập thực hành - TDD & Unit Test</p>
      </footer>
    </div>
  )
}

export default App
