import Student from './components/Student'

function App() {
  return (
    <div>
      <h1>Props Destructuring</h1>

      <Student name="John Doe" age={20} gender="Male" />
      <Student name="Jane Smith" age={22} gender="Female" />
    </div>
  )
}

export default App