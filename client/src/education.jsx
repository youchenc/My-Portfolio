import React, { useState, useEffect } from "react";
import {
  Paper,
  Chip,
  Typography,
  Box,
  Button,
} from "@mui/material";
import { list } from "../education/api-education.js";
import { Link as RouterLink } from "react-router-dom";
import auth from "../lib/auth-helper.js";
import DeleteEducation from "../education/DeleteEducation.jsx";

function Education() {
  const [education, setEducation] = useState([]);
  const isAdmin = auth.isAdmin();

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;

    list(signal).then((data) => {
      if (data.error) {
        console.error(data.error);
      } else {
        setEducation(data);
      }
    });

    return () => {
      abortController.abort();
    };
  }, []);

  const handleRemove = (removedEducation) => {
    setEducation((currentEducation) =>
      currentEducation.filter((item) => item._id !== removedEducation._id)
    );
  };

  return (
    <section id="education" className="section section-alt">
      <div className="section-heading">
        <p className="eyebrow">EDUCATION</p>
        <h2>What I'm learning now</h2>
        {isAdmin && (
          <Button
            component={RouterLink}
            to="/education/new"
            variant="contained"
            sx={{ mt: 2 }}
          >
            Add education
          </Button>
        )}
      </div>

    <Paper
        elevation={3}
        sx={{
          maxWidth: 820,
          mx: "auto",
          p: { xs: 2, sm: 4 },
          borderRadius: 2,
        }}
      >
        <div className="timeline">
          {education.map((item) => (
            <article className="timeline-item" key={item._id}>
              <div className="timeline-dot"></div>
              <Box sx={{ flex: 1 }}>
                {item.completion && (
                  <Chip
                    label={item.completion}
                    size="small"
                    color="primary"
                    variant="outlined"
                    sx={{ mb: 1, fontWeight: 600 }}
                  />
                )}
                <Typography variant="h6" component="h3" sx={{ mb: 0.5 }}>
                  {item.title}
                </Typography>
                {(item.firstname || item.lastname || item.email) && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 0.5 }}
                  >
                    {[item.firstname, item.lastname].filter(Boolean).join(" ")}
                    {item.email ? ` • ${item.email}` : ""}
                  </Typography>
                )}
                <Typography variant="body1" color="text.secondary">
                  {item.description}
                </Typography>
                {isAdmin && (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
                    <Button
                      component={RouterLink}
                      to={`/education/edit/${item._id}`}
                    >
                      Edit
                    </Button>
                    <DeleteEducation
                      education={item}
                      onRemove={handleRemove}
                    />
                  </Box>
                )}
              </Box>
            </article>
          ))}
        </div>
      </Paper>

    </section>
  );
}

export default Education;
