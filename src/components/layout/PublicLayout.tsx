import { Outlet } from "react-router"
import NavigationBar from "../common/NavigationBar"
import Footer from "../common/Footer"

function PublicLayout() {
  return (
    <div>
        <NavigationBar/>
        <Outlet/>
        {/* <Footer/> */}
    </div>
  )
}

export default PublicLayout