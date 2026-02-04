import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useToast } from './hooks/useToast'
import { ToastContainer } from './components/Toast/ToastContainer'

function App() {
  const toast = useToast()

  return (
    <>
      <button onClick={() => toast.showToast("success", "success")}>success</button>
      <button onClick={() => toast.showToast("error", "error")}>error</button>
      <button onClick={() => toast.showToast("warning", "warning")}>warning</button>
      
      <ToastContainer toasts={toast.toasts} />
    </>
  )
}

export default App
