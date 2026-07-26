import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { useMyContext } from "./Mycontext";

const Cartnotification = () => {
    
    const {setAddedSuccessPopup, AddedSuccessPopup} = useMyContext();

    return (
     <>
           <Snackbar
            open={AddedSuccessPopup}
            autoHideDuration={1000}
            onClose={() => setAddedSuccessPopup(false)}
        >
            <Alert severity="success">
                Product added to cart
            </Alert>
        </Snackbar>
     </>
    )
}

export default Cartnotification