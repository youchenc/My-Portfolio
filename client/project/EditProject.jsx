import React, { useEffect, useState } from "react";
import {
  Card,
  CardActions,
  CardContent,
  Button,
  TextField,
  Typography,
  Icon,
  Avatar,
  Grid,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import auth from "../lib/auth-helper.js";
import { read, update } from "./api-project.js";
import { Navigate, useParams } from "react-router-dom";

export default function EditProject() {
  const params = useParams();
  const theme = useTheme();
  const [values, setValues] = useState({
    title: "",
    category: "",
    image: "",
    description: "",
    tags: "",
    error: "",
    redirect: false,
  });

  const jwt = auth.isAuthenticated();

  const handleChange = (name) => (event) => {
    setValues((prev) => ({ ...prev, [name]: event.target.value }));
  };

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;

    read({ projectId: params.projectId }, { t: jwt.token }, signal).then((data) => {
      if (data.error) {
        setValues((prev) => ({ ...prev, error: data.error }));
      } else {
        setValues((prev) => ({
          ...prev,
          title: data.title,
          category: data.category,
          image: data.image,
          description: data.description,
          tags: Array.isArray(data.tags) ? data.tags.join(", ") : "",
          error: "",
        }));
      }
    });

    return function cleanup() {
      abortController.abort();
    };
  }, [params.projectId]);

  const clickSubmit = () => {
    const projectData = {
      title: values.title,
      category: values.category,
      image: values.image,
      description: values.description,
      tags: values.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    update({ projectId: params.projectId }, { t: jwt.token }, projectData).then(
      (data) => {
        if (data.error) {
          setValues((prev) => ({ ...prev, error: data.error }));
        } else {
          setValues((prev) => ({ ...prev, redirect: true }));
        }
      }
    );
  };

  if (values.redirect) {
    return <Navigate to="/projects" />;
  }

  return (
    <Grid container justifyContent="center" sx={{ flexGrow: 1, m: 4 }}>
      <Grid item xs={12} sm={8}>
        <Card sx={{ textAlign: "center", pb: 2 }}>
          <CardContent>
            <Typography
              variant="h6"
              component="h2"
              sx={{ mt: 2, color: theme.palette.primary.main }}
            >
              Edit Project
            </Typography>

            <Avatar
              src={values.image}
              sx={{ width: 60, height: 60, mx: "auto", my: 2 }}
            />

            <TextField
              id="title"
              label="Title"
              value={values.title}
              onChange={handleChange("title")}
              margin="normal"
              fullWidth
            />

            <TextField
              id="category"
              label="Category"
              value={values.category}
              onChange={handleChange("category")}
              margin="normal"
              fullWidth
            />

            <TextField
              id="image"
              label="Image URL"
              value={values.image}
              onChange={handleChange("image")}
              margin="normal"
              fullWidth
            />

            <TextField
              id="description"
              label="Description"
              multiline
              rows={3}
              value={values.description}
              onChange={handleChange("description")}
              margin="normal"
              fullWidth
            />

            <TextField
              id="tags"
              label="Tags (comma-separated)"
              value={values.tags}
              onChange={handleChange("tags")}
              margin="normal"
              fullWidth
            />

            {values.error && (
              <Typography component="p" color="error" sx={{ mt: 2 }}>
                <Icon color="error" sx={{ verticalAlign: "middle", mr: 1 }}>
                  error
                </Icon>
                {values.error}
              </Typography>
            )}
          </CardContent>

          <CardActions sx={{ justifyContent: "center" }}>
            <Button
              color="primary"
              variant="contained"
              onClick={clickSubmit}
              sx={{ mb: 2 }}
            >
              Update
            </Button>
          </CardActions>
        </Card>
      </Grid>
    </Grid>
  );
}