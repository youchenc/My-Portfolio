import React from 'react'
import { Route, Routes } from 'react-router-dom'

import Layout from './components/Layout'
import Home from './components/Home'
import About from './src/about'
import Contact from './src/contact'
import Education from './src/education'
import Projects from './src/projects'
import Services from './src/services'
import Skills from './src/skills.jsx'
import Users from './user/Users.jsx';
import Signup from './user/Signup.jsx';
import Signin from './lib/Signin.jsx';
import Profile from './user/Profile.jsx'
import PrivateRoute from './lib/PrivateRoute.jsx';
import EditProfile from './user/EditProfile.jsx';
import NewProject from './project/NewProject';
import EditProject from './project/EditProject';
import NewEducation from "./education/NewEducation";
import EditEducation from "./education/EditEducation";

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
                        <Route path="/users" element={<PrivateRoute adminOnly><Users /></PrivateRoute>} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/signin" element={<Signin />} />
                        <Route path="/user/edit/:userId" element={<PrivateRoute><EditProfile /></PrivateRoute>} />
                        <Route path="/user/:userId" element={<PrivateRoute><Profile /></PrivateRoute>} />
                        <Route path="/education/new" element={<PrivateRoute adminOnly><NewEducation /></PrivateRoute>} />
                        <Route path="/education/edit/:educationId" element={<PrivateRoute adminOnly><EditEducation /></PrivateRoute>} />
                        <Route path="/project/new" element={<PrivateRoute adminOnly><NewProject /></PrivateRoute>} />
                        <Route path="/project/edit/:projectId" element={<PrivateRoute adminOnly><EditProject /></PrivateRoute>} />
                </Routes>
                <footer>
                        <p>© 2026 Youchen Cheng. Built with React.</p>
                </footer>
        </div>
        )
}
export default MainRouter
