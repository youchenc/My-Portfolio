import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import auth from "../lib/auth-helper.js";

const publicNavItems = [
  { label: "Home", path: "/" },
  { label: "Contact", path: "/contact" },
];

const userNavItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Education", path: "/education" },
  { label: "Skills", path: "/skills" },
  { label: "Projects", path: "/projects" },
  { label: "Services", path: "/services" },
  { label: "Contact", path: "/contact" },
];

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const authenticated = auth.isAuthenticated();
  const profilePath = authenticated?.user?._id
    ? `/user/${authenticated.user._id}`
    : null;
  const navItems = authenticated
    ? auth.isAdmin()
      ? [...userNavItems, { label: "Users", path: "/users" }]
      : userNavItems
    : publicNavItems;

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "rgba(247, 248, 250, 0.92)",
        color: "#18202a",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          gap: 2,
          alignItems: "center",
          flexWrap: "wrap",
          px: { xs: 2, md: "7%" },
          py: 1,
        }}
      >
        <Box
          component={Link}
          to="/"
          aria-label="Portfolio home"
          sx={{ display: "flex", alignItems: "center" }}
        >
          <Box
            component="img"
            src="/MyProjects/logo-128.avif"
            alt="Logo"
            className="logo"
          />
        </Box>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
          Portfolio
        </Typography>
        <Box
          component="nav"
          aria-label="Main navigation"
          sx={{ display: "flex", flexWrap: "wrap", gap: { xs: 0.25, sm: 1 } }}
        >
          {navItems.map(({ label, path }) => {
            const active = location.pathname === path;

            return (
              <Button
                key={path}
                component={Link}
                to={path}
                aria-current={active ? "page" : undefined}
                sx={{
                  color: active ? "#6d5dfc" : "#18202a",
                  fontWeight: active ? 700 : 600,
                  textTransform: "none",
                  "&:hover": { color: "#6d5dfc" },
                }}
              >
                {label}
              </Button>
            );
          })}
          {profilePath && (
            <Button
              component={Link}
              to={profilePath}
              aria-current={location.pathname === profilePath ? "page" : undefined}
              sx={{
                color: location.pathname === profilePath ? "#6d5dfc" : "#18202a",
                fontWeight: location.pathname === profilePath ? 700 : 600,
                textTransform: "none",
                "&:hover": { color: "#6d5dfc" },
              }}
            >
              My Profile
            </Button>
          )}
          {!authenticated && (
            <>
              <Button
                component={Link}
                to="/signin"
                aria-current={location.pathname === "/signin" ? "page" : undefined}
                sx={{ color: "#18202a", textTransform: "none" }}
              >
                Sign In
              </Button>
              <Button
                component={Link}
                to="/signup"
                aria-current={location.pathname === "/signup" ? "page" : undefined}
                sx={{ color: "#18202a", textTransform: "none" }}
              >
                Sign Up
              </Button>
            </>
          )}
          {authenticated && (
            <Button
              sx={{ color: "#18202a", textTransform: "none" }}
              onClick={() => auth.clearJWT(() => navigate("/"))}
            >
              Sign out
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
