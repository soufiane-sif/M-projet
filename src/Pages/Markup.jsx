import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./Home"
import Layout from "../Component/Layout"
import About from "./About"
import Contact from "./Contact"


function Markup() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default Markup