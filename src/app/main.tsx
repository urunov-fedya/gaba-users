import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryProvider } from '@/shared/providers/query-provider'
import { UsersPage } from '@/pages/users'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryProvider>
      <UsersPage />
    </QueryProvider>
  </StrictMode>,
)
