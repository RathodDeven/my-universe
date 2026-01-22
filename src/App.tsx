import { useState } from 'react'
import viteLogo from '/vite.svg'
import reactLogo from './assets/react.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">
        <a href="https://vite.dev" target="_blank" rel="noopener">
          <img src={viteLogo} className="logo mx-auto" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noopener">
          <img src={reactLogo} className="logo react mx-auto" alt="React logo" />
        </a>
        <h1 className="mt-6 text-center text-3xl font-bold">Vite + React</h1>
        <div className="card mt-6">
          <button
            type="button"
            onClick={() => setCount(count => count + 1)}
            className="w-full rounded-lg bg-indigo-500 px-4 py-2 font-semibold text-white transition hover:bg-indigo-400"
          >
            count is {count}
          </button>
          <p className="mt-4 text-center text-sm text-slate-300">
            Edit <code className="rounded bg-white/10 px-1">src/App.tsx</code> and save to test HMR
          </p>
        </div>
        <p className="mt-4 text-center text-xs text-slate-400">
          Click on the Vite and React logos to learn more
        </p>
      </div>
    </div>
  )
}

export default App
