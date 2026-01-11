import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import Layout from './layout.jsx'  
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import User from './components/User/User.jsx'
import Contact from './components/Contact/Contact.jsx'
import Github, {githubInfoLoader} from './components/Github/Github.jsx'

const router = createBrowserRouter(
  createRoutesFromElements(//
     <Route path='/' element={<Layout />}>   {/* When URL starts with /, render Layout . All child routes render inside <Outlet /> in Layout */}
      <Route path='' element={<Home />}/>           {/* When URL is exactly / Show Home -> default child route.*/}
      <Route path='about' element={<About />} />    {/* URL: /about then Renders: Layout + About */}
      <Route path='user/' element={<User />} >      {/* URL: /user then Renders Layout + User */}
        <Route path=':userid' element={<User />} />      {/* when URL: /user/42 then Renders <User /> again with userid = 42 */}
      </Route>
      <Route 
      loader={githubInfoLoader}        
      path='github' 
      element={<Github />} />        {/* When the user goes to /github, first run githubInfoLoader, then render the <Github /> component with that data already available */}            
      <Route path='*' element={<div>Not Found</div>} />      {/* For any other URL, show Not Found */}
      <Route path="contact" element={<Contact />} />
    </Route>
  )
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)