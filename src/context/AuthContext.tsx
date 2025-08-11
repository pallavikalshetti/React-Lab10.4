import { Children, createContext, useState, ReactNode, useContext} from "react";

type AuthContexts ={
    isAuthenticated: boolean;
    login:()=> void;
    logout:()=> void;
}

const AuthContext = createContext<AuthContexts | null>(null);

export const AuthProvider = ({children}:{children: ReactNode})=>{
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const login=()=>setIsAuthenticated(true);
    const logout=()=>setIsAuthenticated(false);

    return(
        <AuthContext.Provider value={{isAuthenticated,login,logout}}>
            {children}
        </AuthContext.Provider>
    )
};
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error("useAuth hook cannot be used outside of <AuthProvider>");
  }
  return context;
};