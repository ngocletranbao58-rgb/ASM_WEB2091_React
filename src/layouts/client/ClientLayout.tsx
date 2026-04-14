import { Outlet } from 'react-router-dom'
import ClientHeader from './components/ClientHeader'
import ClientFooter from './components/ClientFooter'
import { createContext, useReducer } from 'react'
import { CartReducerFn } from '../../reducer/store';
export const countCT = createContext({} as any)
const ClientLayout = () => {   
  // const [state,dispath] = useReducer(ReducerFn,'Giá trị khởi tạo')
    const [cartstate,dispath] = useReducer(CartReducerFn,{count:0,isCloseSidebar:false})
  return (
      <countCT.Provider value={{cartstate,dispath}}>
        <ClientHeader/>
        <Outlet/>
        <ClientFooter/>
      </countCT.Provider>
  )
}

export default ClientLayout