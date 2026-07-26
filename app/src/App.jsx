import './App.css'
import axios from 'axios';
import { useEffect } from 'react';
import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import CssBaseline from '@mui/material/CssBaseline';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useMyContext } from './Components/Mycontext';
import Layout from './Components/Layout';
import ProductCard from './Components/Card';
import CartCollection from './Components/CartCollection'


function App() {

  const { setproducts } = useMyContext();

  const darkTheme = createTheme({
    palette: {
      mode: 'dark',
    },
  });

  useEffect(() => {
    (
      async() => {

      try {

        const response = await axios.get("https://dummyjson.com/products");
        
        setproducts(response.data.products);

      } catch (error) {
        
        console.log(error)

      }
      

    }
    )()

  }, [])

  const rout = createBrowserRouter([
    {
    path: '/',
    element: <Layout/>,
    children: [
      {
        path: '/',
        element: <ProductCard/>
      },
      {
        path: '/CartCollection',
        element: <CartCollection />
      }
    ]
  }
  ])



  return (

      <ThemeProvider theme={darkTheme}>
        <CssBaseline />

        <RouterProvider router={rout}/>


      </ThemeProvider>
  )
}


export default App
