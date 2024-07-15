import { BrowserRouter, Routes, Route } from "react-router-dom"
import Hero from "./components/Hero"
import Nav from "./components/Nav"
import HomePage from "./components/Home"
import Layout from "./components/Layout"
import SignUp from "./components/SignUp"

function App() {

  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout/>}>
          <Route index element={<HomePage/>}/>

          <Route path="SignUp" element={<SignUp/>} />
          </Route>
        </Routes>
        {/* <Nav />
        <HomePage /> */}
    </BrowserRouter>
  )
}

export default App
