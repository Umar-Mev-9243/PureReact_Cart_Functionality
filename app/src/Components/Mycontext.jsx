import { createContext, useContext, useState } from "react";


const MyContext = createContext()

const MyContextProvider = ({children}) => {

    const [products, setproducts] = useState([]);
    const [Addtocart, setAddtocart] = useState([]);
    const [popup, setpopup] = useState(false);
    const [AddedSuccessPopup, setAddedSuccessPopup] = useState(false);

    const value = {
        products,
        setproducts,
        Addtocart,
        setAddtocart,
        popup,
        setpopup,
        AddedSuccessPopup,
        setAddedSuccessPopup,
    }

    return(
        <MyContext.Provider value={value}>
            {children}
        </MyContext.Provider>
    )
}

const useMyContext = () => {

    return useContext(MyContext);
}

export {MyContext, MyContextProvider, useMyContext}