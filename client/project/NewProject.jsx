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
import { create } from "./api-project";
import auth from "../lib/auth-helper.js";

export default function NewProject() {
  const [values, setValues] = useState({
    title: "",
    category: "",
    image: "",
    description: "",
    tags: "",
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
    const project = {
      title: values.title || undefined,
      category: values.category || undefined,
      image: values.image || undefined,
      description: values.description || undefined,
      tags: values.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    create({ t: jwt.token }, project).then((data) => {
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
            Add New Project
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
            id="category"
            label="Category"
            sx={{ width: "100%", mb: 2 }}
            value={values.category}
            onChange={handleChange("category")}
            margin="normal"
          />
          <TextField
            id="image"
            label="Image URL"
            sx={{ width: "100%", mb: 2 }}
            value={values.image}
            onChange={handleChange("image")}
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
          <TextField
            id="tags"
            label="Tags (comma-separated)"
            sx={{ width: "100%", mb: 2 }}
            value={values.tags}
            onChange={handleChange("tags")}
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
        <DialogTitle>New Project</DialogTitle>
        <DialogContent>
          <DialogContentText>
            New project successfully created.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Link to="/projects">
            <Button
              color="primary"
              autoFocus
              variant="contained"
              onClick={handleClose}
            >
              View Projects
            </Button>
          </Link>
        </DialogActions>
      </Dialog>
    </div>
  );
}
