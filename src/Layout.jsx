import {Outlet}  from "react-router"
import Header from './Components/header'
import Navbar from './Components/navbar'

const Layout = () => {
    return(
      <>
        <Navbar />
        <Header />
        <Outlet />
      </>
    )
}

export default Layout;