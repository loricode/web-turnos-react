import { BrowserRouter } from 'react-router-dom';
import AppRouter from './bootstrap/core/AppRouter';
function App() {
 
  return (
    <>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>           
    </>
  )
}

export default App
