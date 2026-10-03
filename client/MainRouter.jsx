import React from 'react'
import { Route, Routes } from 'react-router-dom'

import Layout from './components/Layout'

import Home from './components/Home'
import About from './src/about'
import Contact from './src/contact'
import Education from './src/education'
import Projects from './src/projects'
import Services from './src/services'
import Skills from './src/Skills'

const MainRouter = () => {
        return (<div>
                <Layout/>
                <Routes>
                        
                        <Route exact path="/" element={<Home />} />
                        <Route exact path="/about" element={<About />} />
                        <Route exact path="/education" element={<Education />} />
                        <Route exact path="/skills" element={<Skills />} />
                        <Route exact path="/projects" element={<Projects />} />
                        <Route exact path="/services" element={<Services />} />
                        <Route exact path="/contact" element={<Contact />} />
                        
                </Routes>
                <footer>
                        <p>© 2026 Youchen Cheng. Built with React.</p>
                </footer>
        </div>
        )
}
export default MainRouter
