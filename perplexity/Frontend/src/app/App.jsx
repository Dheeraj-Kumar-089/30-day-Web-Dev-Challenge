import {RouterProvider} from "react-router"
import { router } from "./app.routes"
import {useAuth} from "../features/auth/hooks/useAuth"
import {useEffect} from "react"

function App() {

  const auth = useAuth();
  
  useEffect(() => {
    auth.handleGetMe();  // to get the user details from the server when the app loads, so that we can keep the user logged in even after a page refresh
  }, [])

  return (

    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
