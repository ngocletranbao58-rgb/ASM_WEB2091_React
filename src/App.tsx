import { useRoutes } from 'react-router-dom'
import Home from './pages/Home'
import Detail from './pages/Detail'
import Products from './pages/admin/Products'
import ProductAdd from './pages/admin/ProductAdd'
import ProductEdit from './pages/admin/ProductEdit'
import Cart from './pages/Cart'
import ClientLayout from './layouts/client/ClientLayout'
import AdminLayout from './layouts/admin/AdminLayout'
import ListProducts from './pages/ListProducts'
import ListCate from './pages/admin/category/List'
import AddCate from './pages/admin/category/Add'
import EditCate from './pages/admin/category/Edit'
import Login from './pages/Login'
import Register from './pages/Register'
import Category from './pages/Category'

function App() {
  const router = useRoutes([
    {
      path: '/', Component: ClientLayout, children: [
        { path: '', Component: Home },
        { path: 'detail/:id', Component: Detail },
        { path: 'cart', Component: Cart },
        { path: 'list', Component: ListProducts },
        { path: '/login', Component: Login },
        { path: '/register', Component: Register },
        { path: 'category/:id', Component: Category }
      ]
    },

    {
      path: '/admin', Component: AdminLayout, children: [
        { path: 'products', Component: Products },
        { path: 'products/add', Component: ProductAdd },
        { path: 'products/edit/:id', Component: ProductEdit },
        { path: 'category', Component: ListCate },
        { path: 'category/add', Component: AddCate },
        { path: 'category/edit/:id', Component: EditCate }

      ]
    }
  ])
  return router

}

export default App
