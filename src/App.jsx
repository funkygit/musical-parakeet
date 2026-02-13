import { AddObjectivePage } from "./components/objectives/AddObjectivePage"

function App() {
  return (
    <div>
      <div className="border-b bg-muted/40 p-4 mb-4">
        <div className="container font-bold text-sm text-muted-foreground uppercase tracking-wider">
          Objective Management System Demo
        </div>
      </div>
      <AddObjectivePage />
    </div>
  )
}

export default App
