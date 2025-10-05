import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Calculator from './components/Calculator'
import Home from './components/Home'
import TodoApp from './components/TodoApp'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/todo" element={<TodoApp />} />
      </Routes>
    </Layout>
  )
}

export default App
