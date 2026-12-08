import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(() => {

        try{ const saved = localStorage.getItem('user');
            return saved ? JSON.parse(saved) : null
        } catch {
            return null
        }
    })

    function login(data){
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user))
        setUser(data.user)
    }

    function logout(){
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setUser(null)
    }

    return(
        <AuthContext.Provider value={{user, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
