import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

const root = document.getElementById('root')
const app = <React.StrictMode><App /></React.StrictMode>

// En producción el HTML viene pre-renderizado (SEO) y React solo lo "hidrata".
if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app)
else ReactDOM.createRoot(root).render(app)
