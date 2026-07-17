import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles/global.css"
import "./styles/forms.css"
import "./styles/auth.css"
import "./styles/catalog.css"
import "./styles/book-card.css"
import "./styles/book-details.css"
import "./styles/author.css"
import "./styles/cart.css"
import "./styles/profile.css"
import "./styles/admin-categories.css"
import "./styles/admin-books.css"
import "./styles/admin-authors.css"
import "./styles/admin-managers.css"
import "./styles/admin-layout.css"
import "./styles/orders.css"
import "./styles/navbar.css"
import "./styles/modal.css"
import "./styles/buttons.css"
import "./styles/responsive.css"
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
