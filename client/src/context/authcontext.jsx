import { createContext,useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const Authcontext = createContext();

export const Authcontextprovider=({children})=>{
    const backendurl="http://localhost:3001";
    const[islogging,setislogging]=useState(false);

    const value={
        islogging,setislogging,backendurl
    }

    return(
        <Authcontext.Provider value={value}>
            {children}
        </Authcontext.Provider>
    )

}