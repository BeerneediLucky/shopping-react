import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './index.css'
import { CookiesProvider } from 'react-cookie'
import { VideoLibraryIndex } from './video-library/user/video-library-index.jsx'

createRoot(document.getElementById('root')).render(
  <CookiesProvider>
    <VideoLibraryIndex/>
  </CookiesProvider>
)


