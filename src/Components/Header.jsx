// import React from 'react'

// const Header = () => {
//   return (
//     <div>
//       <h1>Header</h1>
//     </div>
//   )
// }

// export default Header

// import React from "react";
// import {
//   AppBar,
//   Toolbar,
//   Box,
//   Button,
//   Menu,
//   MenuItem,
//   Typography,
//   IconButton,
//   Collapse,
// } from "@mui/material";
// import MenuIcon from "@mui/icons-material/Menu";
// import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
// import { Link } from "react-router-dom";
// import logo from "../assets/MPSLogo2.png";

// /* ===== MENU DATA ===== */
// const menuItems = [
//   { name: "Home", path: "/" },
//   { name: "About", path: "/about" },
//   { name: "Course", path: "/course" },
//   {
//     name: "Pages", path: "#",
//     children: [
//       { name: "Events", path: "/events" },
//       { name: "Team", path: "/team" },
//       { name: "Terms And Conditions", path: "/terms" },
//     ],
//   },
//   { name: "Contact", path: "/contact" },
// ];

// function Header() {
//   const [pagesAnchor, setPagesAnchor] = React.useState(null);
//   const [mobileMenu, setMobileMenu] = React.useState(null);
//   const [mobileDropdown, setMobileDropdown] = React.useState(false);

//   /* DESKTOP DROPDOWN HANDLERS */
//   const handlePagesEnter = (event) => {
//     setPagesAnchor(event.currentTarget);
//   };

//   const handlePagesLeave = () => {
//     setPagesAnchor(null);
//   };

//   return (
//     <AppBar
//       position="sticky"
//       elevation={0}
//       sx={{ background: "#bdbbbbff", borderBottom: "1px solid #e5e7eb" }}
//     >
//       <div className="container">
//         <Toolbar sx={{ justifyContent: "space-between" }}>

//           {/* LOGO */}
//           <Box component={Link} to="/" sx={logoBox}>
//             <img src={logo} alt="Logo" height="70" />
//             <Typography sx={logoText}>MPSchool</Typography>
//           </Box>

//           {/* ================= DESKTOP MENU ================= */}
//           <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2}}>
//             {menuItems.map((item) =>
//               item.children ? (
//                 <Box
//                   key={item.name}
//                   onMouseLeave={handlePagesLeave}
//                 >
//                   <Button
//                     endIcon={<KeyboardArrowDownIcon />}
//                     sx={navBtn}
//                     onMouseEnter={handlePagesEnter}
//                   >
//                     {item.name}
//                   </Button>

//                   <Menu
//                     anchorEl={pagesAnchor}
//                     open={Boolean(pagesAnchor)}
//                     onClose={handlePagesLeave}
//                     MenuListProps={{
//                       onMouseEnter: () => setPagesAnchor(pagesAnchor),
//                       onMouseLeave: handlePagesLeave,
//                     }}
//                     anchorOrigin={{
//                       vertical: "bottom",
//                       horizontal: "left",
//                     }}
//                     transformOrigin={{
//                       vertical: "top",
//                       horizontal: "left",
//                     }}
//                   >
//                     {item.children.map((child) => (
//                       <MenuItem
//                         key={child.name}
//                         component={Link}
//                         to={child.path}
//                         sx={dropdownItem}
//                         onClick={handlePagesLeave}
//                       >
//                         {child.name}
//                       </MenuItem>
//                     ))}
//                   </Menu>
//                 </Box>
//               ) : (
//                 <Button
//                   key={item.name}
//                   component={Link}
//                   to={item.path}
//                   sx={navBtn}
//                 >
//                   {item.name}
//                 </Button>
//               )
//             )}
//           </Box>

//           {/* ================= MOBILE MENU ================= */}
//           <Box sx={{ display: { xs: "block", md: "none" } }}>
//             <IconButton onClick={(e) => setMobileMenu(e.currentTarget)}>
//               <MenuIcon />
//             </IconButton>

//             <Menu
//               anchorEl={mobileMenu}
//               open={Boolean(mobileMenu)}
//               onClose={() => setMobileMenu(null)}
//             >
//               {menuItems.map((item) =>
//                 item.children ? (
//                   <Box key={item.name}>
//                     <MenuItem
//                       onClick={() => setMobileDropdown(!mobileDropdown)}
//                       sx={mobileParent}
//                     >
//                       {item.name}
//                       <KeyboardArrowDownIcon
//                         sx={{
//                           transform: mobileDropdown
//                             ? "rotate(180deg)"
//                             : "rotate(0deg)",
//                           transition: "0.3s",
//                         }}
//                       />
//                     </MenuItem>

//                     <Collapse in={mobileDropdown} timeout={250}>
//                       {item.children.map((child) => (
//                         <MenuItem
//                           key={child.name}
//                           component={Link}
//                           to={child.path}
//                           sx={mobileChild}
//                           onClick={() => setMobileMenu(null)}
//                         >
//                           {child.name}
//                         </MenuItem>
//                       ))}
//                     </Collapse>
//                   </Box>
//                 ) : (
//                   <MenuItem
//                     key={item.name}
//                     component={Link}
//                     to={item.path}
//                     sx={mobileParent}
//                     onClick={() => setMobileMenu(null)}
//                   >
//                     {item.name}
//                   </MenuItem>
//                 )
//               )}
//             </Menu>
//           </Box>

//         </Toolbar>
//       </div>
//     </AppBar>
//   );
// }

// /* ================= STYLES ================= */

// const navBtn = {
//   fontFamily: "Poppins, sans-serif",
//   fontSize: 18,
//   fontWeight: 700,
//   color: "#111827",
//   textTransform: "none",
//   position: "relative",
//   "&::after": {
//     content: '""',
//     position: "absolute",
//     bottom: 2,
//     left: "0%",
//     width: "0%",
//     height: "3px",
//     background: "#1e40af",
//     transition: "0.3s",
//   },
//   "&:hover::after": {
//     width: "100%",
//   },
//   "&:hover": {
//     color: "#1e40af",
//     background: "transparent",
//   },
// };

// const dropdownItem = {
//   fontFamily: "Poppins, sans-serif",
//   fontSize: 16,
//   fontWeight: 600,
//   justifyContent: "left",
//   "&:hover": {
//     color: "#1e40af",
//   },
// };

// const mobileParent = {
//   fontFamily: "Poppins, sans-serif",
//   fontSize: 16,
//   fontWeight: 600,
//   display: "flex",
//   justifyContent: "space-between",
//   textTransform: "none",
//   position: "relative",
//   // "&::after": {
//   //   content: '""',
//   //   position: "absolute",
//   //   bottom: -4,
//   //   left: "0%",
//   //   width: "0%",
//   //   height: "3px",
//   //   background: "#1e40af",
//   //   transition: "0.3s",
//   // },
//    "&:hover": {
//     color: "#1e40af",
//     background: "transparent",
//   },
// };

// const mobileChild = {
//   pl: 4,
//   fontFamily: "Poppins, sans-serif",
//   fontSize: 14,
//   fontWeight: 600,
//   textTransform: "none",
//   position: "relative",
//   "&::after": {
//     content: '""',
//     position: "absolute",
//     bottom: 2,
//     left: "0%",
//     width: "0%",
//     height: "3px",
//     background: "#1e40af",
//     transition: "0.3s",
//   },
//   "&:hover::after": {
//     width: "100%",
//   },
// };

// const logoBox = {
//   display: "flex",
//   alignItems: "center",
//   gap: 1,
//   textDecoration: "none",
// };

// const logoText = {
//   fontFamily: "Poppins, sans-serif",
//   fontSize: 22,
//   fontWeight: 600,
//   color: "#111827",
// };

// export default Header;




import React from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  Menu,
  MenuItem,
  Typography,
  IconButton,
  Collapse,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Link } from "react-router-dom";
import logo from "../assets/MPSLogo2.png";

const menuItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Course", path: "/course" },
  {
    name: "Pages",
    children: [
      { name: "Events", path: "/events" },
      { name: "Team", path: "/team" },
      { name: "Terms And Conditions", path: "/terms" },
    ],
  },
  { name: "Contact", path: "/contact" },
];

function Header() {
  const [pagesOpen, setPagesOpen] = React.useState(false);
  const [mobileMenu, setMobileMenu] = React.useState(null);
  const [mobileDropdown, setMobileDropdown] = React.useState(false);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{ background: "#bdbbbbff", borderBottom: "1px solid #e5e7eb" }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>

        {/* LOGO */}
        <Box component={Link} to="/" sx={logoBox}>
          {/* <img src={logo} alt="Logo" height="70" /> */}
          <Typography sx={logoText}>MPSchool</Typography>
        </Box>

        {/* ================= DESKTOP MENU ================= */}
        <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>

          {/* NORMAL MENU */}
          <Button sx={navBtn} component={Link} to="/" onMouseEnter={() => setPagesOpen(false)}>Home</Button>
          <Button sx={navBtn} component={Link} to="/about" onMouseEnter={() => setPagesOpen(false)}>About</Button>
          <Button sx={navBtn} component={Link} to="/course" onMouseEnter={() => setPagesOpen(false)}>Course</Button>

          {/* ===== PAGES ACTIVE ZONE ===== */}
          <Box
            onMouseEnter={() => setPagesOpen(true)}
            onMouseLeave={() => setPagesOpen(false)}
          >
            <Button sx={navBtn} endIcon={<KeyboardArrowDownIcon />}>
              Pages
            </Button>

            {pagesOpen && (
              <Box sx={dropdownBox}>
                {menuItems[3].children.map((child) => (
                  <Button
                    key={child.name}
                    component={Link}
                    to={child.path}
                    sx={dropdownItem}
                    onClick={() => setPagesOpen(false)}
                  >
                    {child.name}
                  </Button>
                ))}
              </Box>
            )}
          </Box>

          <Button sx={navBtn} component={Link} to="/contact" onMouseEnter={() => setPagesOpen(false)}>Contact</Button>
        </Box>

        {/* ================= MOBILE MENU ================= */}
        {/* <Box sx={{ display: { xs: "block", md: "none" } }}>
          <IconButton onClick={(e) => setMobileMenu(e.currentTarget)}>
            <MenuIcon />
          </IconButton>

          <Menu anchorEl={mobileMenu} open={Boolean(mobileMenu)} onClose={() => setMobileMenu(null)}>
            {menuItems.map((item) =>
              item.children ? (
                <Box key={item.name}>
                  <MenuItem onClick={() => setMobileDropdown(!mobileDropdown)}>
                    {item.name}
                    <KeyboardArrowDownIcon />
                  </MenuItem>
                  <Collapse in={mobileDropdown}>
                    {item.children.map((child) => (
                      <MenuItem key={child.name} component={Link} to={child.path}>
                        {child.name}
                      </MenuItem>
                    ))}
                  </Collapse>
                </Box>
              ) : (
                <MenuItem key={item.name} component={Link} to={item.path}>
                  {item.name}
                </MenuItem>
              )
            )}
          </Menu>
        </Box> */}
        <Box sx={{ display: { xs: "block", md: "none" } }}>
          <IconButton onClick={(e) => setMobileMenu(e.currentTarget)}>
            <MenuIcon />
          </IconButton>

          <Menu
            anchorEl={mobileMenu}
            open={Boolean(mobileMenu)}
            onClose={() => setMobileMenu(null)}
          >
            {menuItems.map((item) =>
              item.children ? (
                <Box key={item.name}>
                  <MenuItem
                    sx={mobileParent}
                    onClick={() => setMobileDropdown(!mobileDropdown)}
                  >
                    {item.name}
                    <KeyboardArrowDownIcon
                      sx={{
                        transform: mobileDropdown
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                        transition: "0.3s",
                      }}
                    />
                  </MenuItem>

                  <Collapse in={mobileDropdown}>
                    {item.children.map((child) => (
                      <MenuItem
                        key={child.name}
                        component={Link}
                        to={child.path}
                        sx={mobileChild}
                        onClick={() => setMobileMenu(null)}
                      >
                        {child.name}
                      </MenuItem>
                    ))}
                  </Collapse>
                </Box>
              ) : (
                <MenuItem
                  key={item.name}
                  component={Link}
                  to={item.path}
                  sx={mobileParent}
                  onClick={() => setMobileMenu(null)}
                >
                  {item.name}
                </MenuItem>
              )
            )}
          </Menu>
        </Box>

      </Toolbar>
    </AppBar>
  );
}

/* ================= STYLES ================= */

const navBtn = {
  // fontFamily: "Poppins, sans-serif",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  fontSize: 18,
  fontWeight: 700,
  color: "#111827",
  textTransform: "none",
  position: "relative",
  // "&::after": {
  //   content: '""',
  //   position: "absolute",
  //   bottom: 3,
  //   left: 0,
  //   width: "0%",
  //   height: "3px",
  //   background: "#1e40af",
  //   transition: "0.5s",
  // },
  // "&:hover::after": { width: "100%" },
   "&:hover": {
    background: "#a2a0a0ff",
    color: "#7c500eff",
  },
};

const dropdownBox = {
  position: "absolute",

  background: "#bdbbbbff",
  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
  mt: 0,
  p: 1,
  borderRadius: 1,
  display: "flex",
  flexDirection: "column",
  minWidth: 100,
};

const dropdownItem = {
  justifyContent: "flex-start",
  // justifyContent: "left",
  textTransform: "none",
  fontSize: 16,
  fontWeight: 600,
  position: "relative",
  color: "#111827",
 "&:hover": {
    background: "#a2a0a0ff",
    color: "#7c500eff",
  },
};
const mobileParent = {
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  fontSize: 16,
  fontWeight: 600,
  display: "flex",
  justifyContent: "space-between",
  textTransform: "none",
  position: "relative",
  // "&:hover": {
  //   background: "#bdbbbbff",
  //   color: "#1e40af",
  // },
  "&:hover": {
    background: "#a2a0a0ff",
    color: "#7c500eff",
  },
};

const mobileChild = {
  pl: 4,
  // fontFamily: "Poppins, sans-serif",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  fontSize: 14,
  fontWeight: 600,
  textTransform: "none",
  position: "relative",
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: 2,
    left: 0,
    width: "0%",
    height: "3px",
    background: "#7c500eff",
    transition: "0.3s",
  },
  "&:hover::after": { width: "100%" },
};


const logoBox = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  textDecoration: "none",
};

const logoText = {
  // fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  fontFamily: "Britannic",
  // fontFamily: "Calisto MT",
  fontSize: 27,
  fontWeight: 700,
  // color: "#111827",
  color: "#7c500eff",
};

export default Header;