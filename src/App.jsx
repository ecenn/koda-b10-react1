import { createBrowserRouter, RouterProvider } from 'react-router'
import Form from './pages/Form'
import Table from './pages/Table'

function App() {
  const router = createBrowserRouter([
    { path: '/', element: <Form /> },
    { path: '/table', element: <Table /> }
  ])
  return (
    <RouterProvider router={router} />
  )
}

export default App