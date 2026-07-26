import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { useMyContext } from "./Mycontext";

const DeletePopup = ({ id, setdeletepopup }) => {

    const { Addtocart, setAddtocart } = useMyContext();

    const handleDelete = (id, setdeletepopup) => {

        const newAddtocart = Addtocart.filter(product => product.id !== id);
        setAddtocart(newAddtocart);
        setdeletepopup(false);

    }

    const handleClose = () => {

        setdeletepopup(false);
    }

    return (


        <Dialog
            open={open}
            onClose={handleClose}
            paperprops={{
                sx: {
                    borderRadius: 3,
                    p: 2,
                    textAlign: "center",
                    minWidth: { xs: 300, sm: 400 },
                },
            }}
        >
            <DeleteForeverIcon
                color="error"
                sx={{ fontSize: 70, mx: "auto", mb: 1 }}
            />

            <DialogTitle sx={{ fontWeight: "bold" }}>
                Remove Item?
            </DialogTitle>

            <DialogContent>
                <Typography color="text.secondary">
                    Are you sure you want to remove this item from your cart?
                </Typography>
            </DialogContent>

            <DialogActions sx={{ justifyContent: "center", gap: 2, pb: 2 }}>
                <Button variant="outlined" onClick={handleClose}>
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    color="error"
                    onClick={() => handleDelete(id, setdeletepopup)}
                >
                    Delete
                </Button>
            </DialogActions>
        </Dialog>

    )
}

export default DeletePopup