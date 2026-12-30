import About from "./components/About/About";
import Home from "./components/Home/Home";
import Nav from "./components/Nav/Nav";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import ConfidentialProjects from "./components/Projects/ConfidentialProjects.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Nav />
              <Home />
              <About />
              <Projects />
              <Contact />
            </>
          }
        />
        <Route
          path="/confidential-projects"
          element={<ConfidentialProjects />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
