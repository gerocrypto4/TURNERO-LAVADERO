import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FormRegistro from './components/FormRegistro'
function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <FormRegistro />
    </div>
  );
}
export default App
