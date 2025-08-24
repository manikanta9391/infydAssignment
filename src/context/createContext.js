import {  createContext ,useState} from "react"

const UserContext=createContext()

const UserProvider=({Children})=>{
     const [isLogin,setIsLogin]=useState(false)

    const loginFun=()=>{
        setIsLogin(true)
    }
   const logOutfun=()=>{
     setIsLogin(false)
   }

   return (
    <UserContext.Provider value={{isLogin,logOutfun,loginFun}}>
       {Children}
    </UserContext.Provider>
   )

}
export default UserProvider