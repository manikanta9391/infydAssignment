import {BrowserRouter,Routes,Route,
  Navigate} from 'react-router-dom'
import Login from './Components/Login'
import Home from './Components/Home'
import { useContext } from 'react'
import UserContext from './context/createContext'
const App=()=>{
       const {isLogin}=useContext(UserContext)
  return (
   <BrowserRouter>
     <Routes>
        <Route
          path="/"
          element={isLogin ? <Home /> : <Navigate to="/login" />}
        />
        <Route
          path="/login"
          element={isLogin? <Navigate to="/" /> : <Login />}
        />
     </Routes>
   </BrowserRouter>
  )
}
export default App