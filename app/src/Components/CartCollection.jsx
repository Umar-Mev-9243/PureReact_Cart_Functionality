import React, { useEffect, useRef, useState } from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import { Box, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useMyContext } from './Mycontext';
import DeleteIcon from "@mui/icons-material/Delete";
import DeletePopup from './DeletePopup';

export default function AlignItemsList() {

    const { Addtocart, setAddtocart } = useMyContext();
    const [deletepopup, setdeletepopup] = useState(false);
    const [id, setid] = useState(0);

    const quantityIncrement = (id) => {

        const newAddtocart = Addtocart.map((item) => {

            if (item.id === id) {
                return {
                    ...item,
                    quantity: item.quantity + 1,
                }

            }

            else {
                return item
            }

        });

        setAddtocart(newAddtocart);


    }
    const quantityDecrement = (id) => {

        const newAddtocart = Addtocart.map((item) => {

            if (item.id === id) {
                if (item.quantity != 1) {
                    return {
                        ...item,
                        quantity: item.quantity - 1,
                    }
                }
                else {
                    return item
                }

            }

            else {
                return item
            }

        });

        setAddtocart(newAddtocart);


    }

    const TotalPrice = Addtocart.reduce((acc, item) => {
        return acc + item.price * item.quantity;
    }, 0);

    if (deletepopup) return <DeletePopup id={id} setdeletepopup={setdeletepopup} />

    if (Addtocart.length === 0) {
        return (
            <div className='h-screen w-full flex justify-center items-center font-mono'>
                <p>
                    NO CART ADDED YET.
                </p>
            </div>
        )
    }
    else {
        return (
            <>
                {Addtocart.map((item) => {
                    return (

                        <List sx={{
                            width: '100%', maxWidth: { xs: "100%", sm: 360 }, bgcolor: 'background.paper'
                        }} key={item.id}>
                            <ListItem alignItems="flex-start">
                                <ListItemAvatar>
                                    <Avatar alt="Remy Sharp" src={item.images[0]} />
                                </ListItemAvatar>
                                <ListItemText
                                    primary={item.title}
                                    secondarytypographyprops={{ component: "div" }}
                                    secondary={
                                        <React.Fragment>
                                            <Typography
                                                className='mt-1'
                                                component="span"
                                                variant="body2"
                                                sx={{ color: 'text.primary', display: 'inline' }}
                                            >
                                                <span className='flex justify-between'>
                                                    Price: ${item.price}

                                                    <span className='bg-green-800 rounded-4xl w-fit p-1 text-sm justify-center items-center'>
                                                        ⭐{item.rating}
                                                    </span>
                                                </span>
                                            </Typography>
                                            <span className='mt-1'>
                                                {item.category}
                                            </span>
                                        </React.Fragment>
                                    }
                                />
                            </ListItem>

                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "stretch",
                                    mt: 2,
                                    gap: 2,
                                    flexWrap: "wrap",
                                }}
                            >
                                <Box
                                    sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: 1,
                                        flex: 1,
                                        minWidth: 180,
                                    }}
                                >
                                    <Typography variant="body2">Quantity</Typography>

                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 1,
                                        }}
                                    >

                                        <Button variant="outlined" size="small" sx={{ minWidth: 30, p: 0.5 }} onClick={() => (quantityDecrement(item.id))}>
                                            <RemoveIcon fontSize="16" />
                                        </Button>

                                        <Typography>{item.quantity}</Typography>

                                        <Button variant="outlined" size="small" sx={{ minWidth: 30, p: 0.5 }} onClick={() => (quantityIncrement(item.id))}>
                                            <AddIcon fontSize="16" />
                                        </Button>

                                    </Box>

                                </Box>
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "flex-end",
                                        justifyContent: "flex-end",
                                        flex: 1,
                                        minWidth: 100,
                                    }}
                                >
                                    <Button
                                        onClick={() => (setdeletepopup(true), setid(item.id))}
                                        variant="outlined"
                                        color="error"
                                        startIcon={<DeleteIcon sx={{ fontSize: 12 }} />}
                                        sx={{
                                            fontSize: 12,
                                            minWidth: 30, p: 0.5,
                                            "&:hover": {
                                                backgroundColor: "error.main",
                                                color: "#fff",
                                                borderColor: "error.main",
                                            },
                                        }}
                                    >
                                        Delete
                                    </Button>

                                </Box>

                            </Box>

                        </List>
                    )
                })}

                <Box
                    sx={{
                        position: "fixed",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        bgcolor: "#212121",
                        color: "white",
                        p: 2,
                        fontWeight: "bold",
                        fontFamily: '"Inter", sans-serif',
                        zIndex: 1000,
                    }}
                >
                    Grand Total Price: ${(TotalPrice).toFixed(2)}
                </Box>
            </>
        );

    }


}
