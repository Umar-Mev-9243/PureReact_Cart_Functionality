import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { NavLink } from 'react-router-dom';
import { Badge } from '@mui/material';
import { useMyContext } from './Mycontext';


export default function Navbar() {

  const {Addtocart} = useMyContext();

  return (
    <Box sx={{ flexGrow: 1, zIndex: 1100, top: 0, mb:8 }} position="sticky">
      <AppBar>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Umar
          </Typography>

          <NavLink to="/CartCollection">
            <Button color="inherit">

              <Badge
                badgeContent={Addtocart.length}
                showZero
                overlap="circular"
                anchorOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                sx={{
                  "& .MuiBadge-badge": {
                    backgroundColor: "white",
                    color: "black",
                    fontFamily: '"Inter", sans-serif',
                    fontWeight: "bold",
                    fontSize: "0.65rem",
                    minWidth: "16px",
                    height: "16px",
                    borderRadius: "50%",
                    border: "1px solid black",
                    top: "2px",
                    right: "2px",
                  },
                }}
              >
                <ShoppingCartIcon fontSize="medium" />
              </Badge>

            </Button>
          </NavLink>

        </Toolbar>
      </AppBar>
    </Box>
  );
}