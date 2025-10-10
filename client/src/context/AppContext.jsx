import { createContext,useContext, useState } from "react";


export const AppContext = createContext() 


export const AppProvider = ({children})=>{

    const [isAdmin,setIsAdmin] = useState(false)
    const [shows,setShows] = useState([])
    const [favoriteMovies,setFavoriteMovies] = useState([])
    const value = {}

    return (
        <AppContext.Provider value={value} >
            {children}
            </AppContext.Provider>
    )
}

export const useAppContext = () => {
    useContext(AppContext)
}

