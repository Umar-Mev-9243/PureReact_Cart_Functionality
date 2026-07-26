import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import PopUp from './PopUp';
import Loader from './Loader';
import Cartnotification from './CartSuccessPopup';
import { useMyContext } from './Mycontext';

export default function ProductCard() {

    const { products, setAddtocart, Addtocart, setpopup, popup, setAddedSuccessPopup, AddedSuccessPopup} = useMyContext()
    const newproduct = products.map(product => ({...product, quantity: 1, totalprice: product.price}))
    console.log(Addtocart);
    
    const Addtocarthandler = (item) => {
        const exist = Addtocart.some(presentitem => presentitem.id === item.id);
        
        if(exist){
            setpopup(true)
        }
        else{

            setAddtocart([...Addtocart, item]);
            setAddedSuccessPopup(true);

        }


    }

    if(popup) return <PopUp />

    if(newproduct.length === 0) return <Loader/>

    if(AddedSuccessPopup) return <Cartnotification/>




    return (
        <>
            {newproduct.map((item) => {
                return (
                    
                    <div className='m-2' key={item.id}>
                        <Card className='cursor-pointer'>
                            <CardActionArea >
                                <CardMedia
                                    component="img"
                                    image={item.images[0]}
                                    alt={item.title}
                                    sx={{
                                        height: "30vh",
                                        width: "100%",
                                        objectFit: "contain",
                                        p: 1,
                                    }}
                                />
                                <CardContent>
                                    <Typography gutterBottom variant="h5" component="div" className='font-bold'>
                                        {item.title}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                        {item.description}
                                    </Typography>
                                    <div className='mt-1 font-sans flex justify-between items-center p-1'>
                                        Price: ${item.price}
                                        <div className='bg-green-800  rounded-full p-1 text-sm'>
                                            ⭐{item.rating}
                                        </div>
                                    </div>
                                </CardContent>
                            </CardActionArea>
                            <CardActions >
                                <Button size="small" color="primary" onClick={() => Addtocarthandler(item)}>
                                    Add To Cart
                                </Button>
                            </CardActions>
                        </Card>
                    </div>
                    
                )

            })}
        </>
    );
}



