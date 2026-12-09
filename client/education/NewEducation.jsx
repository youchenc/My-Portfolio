import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  TextField,
  CardActions,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import { Link } from "react-router-dom";
import { create } from "./api-education";
import auth from "../lib/auth-helper.js";

export default function NewEducation() {
  const [values, setValues] = useState({
    title: "",
    firstname: "",
    lastname: "",
    email: "",
    completion: "",
    description: "",
    error: "",
  });

  const [open, setOpen] = useState(false);
  const jwt = auth.isAuthenticated();

  const handleChange = (name) => (event) => {
    setValues({ ...values, [name]: event.target.value });
  };

  const handleClose = () => {
    setOpen(false);
  };

  const clickSubmit = () => {
    const education = {
      title: values.title || undefined,
      firstname: values.firstname || undefined,
      lastname: values.lastname || undefined,
      email: values.email || undefined,
      completion: values.completion || undefined,
      description: values.description || undefined,
    };

    create({ t: jwt.token }, education).then((data) => {
      if (data.error) {
        setValues({ ...values, error: data.error });
      } else {
        setOpen(true);
      }
    });
  };

  return (
    <div>
      <Card
        sx={{
          maxWidth: 400,
          margin: "0 auto",
          mt: 3,
          p: 2,
          textAlign: "center",
        }}
      >
        <CardContent>
          <Typography variant="h6" sx={{ fontSize: 18 }}>
            Add New Education
          </Typography>

          <TextField
            id="title"
            label="Title"
            sx={{ width: "100%", mb: 2 }}
            value={values.title}
            onChange={handleChange("title")}
            margin="normal"
          />
          <TextField
            id="firstname"
            label="First Name"
            sx={{ width: "100%", mb: 2 }}
            value={values.firstname}
            onChange={handleChange("firstname")}
            margin="normal"
          />
          <TextField
            id="lastname"
            label="Last Name"
            sx={{ width: "100%", mb: 2 }}
            value={values.lastname}
            onChange={handleChange("lastname")}
            margin="normal"
          />
          <TextField
            id="email"
            label="Email"
            sx={{ width: "100%", mb: 2 }}
            value={values.email}
            onChange={handleChange("email")}
            margin="normal"
          />
          <TextField
            id="completion"
            label="Completion Date"
            sx={{ width: "100%", mb: 2 }}
            value={values.completion}
            onChange={handleChange("completion")}
            type="date"
            margin="normal"
          />

          <TextField
            id="description"
            label="Description"
            sx={{ width: "100%", mb: 2 }}
            value={values.description}
            onChange={handleChange("description")}
            margin="normal"
          /> 

          {values.error && (
            <Typography color="error" sx={{ mt: 1 }}>
              {values.error}
            </Typography>
          )}
          
        </CardContent>
        <CardActions>
          <Button
            color="primary"
            variant="contained"
            onClick={clickSubmit}
            sx={{ margin: "0 auto", mb: 2 }}
          >
            Submit
          </Button>
        </CardActions>
      </Card>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>New Education</DialogTitle>
        <DialogContent>
          <DialogContentText>
            New education successfully created.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Link to="/education">
            <Button
              color="primary"
              autoFocus
              variant="contained"
              onClick={handleClose}
            >
              View Education
            </Button>
          </Link>
        </DialogActions>
      </Dialog>
    </div>
  );
}
