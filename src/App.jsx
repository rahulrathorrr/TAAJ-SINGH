import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Components/Home'
import About from './Components/About'
import Service from './Components/Service'
import Portfolio from './Components/Portfolio'
import Contact from './Components/Contact'
import PrivacyPolicy from './Components/PrivacyPolicy'
import TermsConditions from './Components/TermsConditions'


const App = () => {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: '/',
          element: <Home />,
        },
        {
          path: '/about',
          element: <About />,
        },
        {
          path: '/service',
          element: <Service />,
        },
        {
          path: '/portfolio',
          element: <Portfolio />,
        },
        {
          path: '/contact',
          element: <Contact />,
        },
        {
          path: '/privacy-policy',
          element: <PrivacyPolicy />,
        },
        {
          path: '/terms-conditions',
          element: <TermsConditions />,
        },
      ],
    },
  ])

  return (
    <RouterProvider router={router} />
  )
}

export default App
