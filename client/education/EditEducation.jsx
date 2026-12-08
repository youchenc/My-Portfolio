import React, { useEffect, useState } from "react";
import {
  Card,
  CardActions,
  CardContent,
  Button,
  TextField,
  Typography,
  Grid,
} from "@mui/material";
import auth from "../lib/auth-helper.js";
import { read, update } from "./api-education.js";
import { Navigate, useParams } from "react-router-dom";

export default function EditEducation() {
  const params = useParams();
  const [values, setValues] = useState({
    firstname: "",
    lastname: "",
    email: "",
    title: "",
    description: "",
    completion: "",
    error: "",
    redirect: false,
  });

  const jwt = auth.isAuthenticated();

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;

    read({ educationId: params.educationId }, signal).then((data) => {
      if (data.error) {
        setValues((prev) => ({ ...prev, error: data.error }));
      } else {
        setValues((prev) => ({
          ...prev,
          firstname: data.firstname,
          lastname: data.lastname,
          email: data.email,
          title: data.title,
          description: data.description,
          completion: data.completion ? data.completion.slice(0, 10) : "",
          error: ""
        }));
      }
    });

    return function cleanup() {
      abortController.abort();
    };
  }, [params.educationId]);

  const clickSubmit = () => {
    const educationData = {
      firstname: values.firstname,
      lastname: values.lastname,
      email: values.email,
      title: values.title,
      description: values.description,
      completion: values.completion,
    };

    update(
      { educationId: params.educationId },
      { t: jwt.token },
      educationData
    ).then((data) => {
      if (data.error) {
        setValues((prev) => ({ ...prev, error: data.error }));
      } else {
        setValues((prev) => ({ ...prev, redirect: true }));
      }
    });
  };

  if (values.redirect) {
    return <Navigate to="/education" />;
  }

  return (
    <Grid container justifyContent="center" sx={{ mt: 4 }}>
      <Grid item xs={12} md={8}>
        <Card sx={{ p: 2 }}> 

          <CardContent>
            <Typography variant="h5" component="h2" gutterBottom>
              Edit Education
            </Typography>
            <TextField
              fullWidth
              label="First Name"
              value={values.firstname}
              onChange={(e) => setValues((prev) => ({ ...prev, firstname: e.target.value }))}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Last Name"
              value={values.lastname}
              onChange={(e) => setValues((prev) => ({ ...prev, lastname: e.target.value }))}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Email"
              value={values.email}
              onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Title"
              value={values.title}
              onChange={(e) => setValues((prev) => ({ ...prev, title: e.target.value }))}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Description"
              value={values.description}
              onChange={(e) => setValues((prev) => ({ ...prev, description: e.target.value }))}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Completion"
              value={values.completion}
              onChange={(e) => setValues((prev) => ({ ...prev, completion: e.target.value }))}
              type="date"
              margin="normal"
            />
            {values.error && (
              <Typography color="error" sx={{ mt: 1 }}>
                {values.error}
              </Typography>
            )}
          </CardContent>
          <CardActions sx={{ justifyContent: "center" }}>
            <Button color="primary" variant="contained" onClick={clickSubmit}>
              Update
            </Button>
          </CardActions>
        </Card>
      </Grid>
    </Grid>
  
  );
}