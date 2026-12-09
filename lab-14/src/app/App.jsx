import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { createQueryClient } from './queryClient.js'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { routes } from './routes.js'
import ServerPanel from './ServerPanel.jsx'

// Роутер створюється один раз, поза компонентом, щоб не створюватися
// заново на кожному рендері App.
const queryClient = createQueryClient()
const router = createBrowserRouter(routes)

// Під сайтом — панель навчального сервера.
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ServerPanel />
      <ReactQueryDevtools />
    </QueryClientProvider>
  )
}
