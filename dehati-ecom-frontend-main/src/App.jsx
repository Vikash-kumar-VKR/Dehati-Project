import './App.css'
import Router from './Components/Routes/Router'
import MyProvider from "./Components/Context/Context.jsx"
import { Toaster } from "react-hot-toast";

import axios from 'axios'
import ScrollToTop from "./Components/webCode/ScrollContext.jsx";
import { AuthProvider } from './Components/Context/AuthContext.jsx'
<link
  href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>

function App() {

  axios.defaults.baseURL = import.meta.env.VITE_API_URL;

  return (
    <>
      
      <AuthProvider>
        <MyProvider >
          <ScrollToTop />
          <Toaster position="top-right" reverseOrder={false} />
          <Router ></Router>
        </MyProvider>
      </AuthProvider>



    </>
  )
}

export default App
