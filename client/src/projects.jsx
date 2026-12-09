import React, { useState, useEffect } from "react";
import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Box,
  Paper,
  Stack,
  Typography,
  Button,
} from "@mui/material";
import { list } from "../project/api-project.js";
import { Link as RouterLink } from "react-router-dom";
import auth from "../lib/auth-helper.js";
import DeleteProject from "../project/DeleteProject.jsx";

function Projects() {
  const [projects, setProjects] = useState([]);
  const isAdmin = auth.isAdmin();

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;

    list(signal).then((data) => {
      if (data.error) {
        console.error(data.error);
      } else {
        setProjects(data);
      }
    });

    return () => {
      abortController.abort();
    };
  }, []);

  const handleRemove = (removedProject) => {
    setProjects((currentProjects) =>
      currentProjects.filter((project) => project._id !== removedProject._id)
    );
  };

  return (
    <section id="projects" className="section section-alt">
      <div className="section-heading">
        <p className="eyebrow">PROJECTS</p>
        <h2>Things I've built and explored</h2>
        <p>
          This section can grow with me. More screenshots, GitHub links,
          project descriptions, and live demos can be added later.
        </p>
        {isAdmin && (
          <Button
            component={RouterLink}
            to="/project/new"
            variant="contained"
            sx={{ mt: 2 }}
          >
            Add project
          </Button>
        )}
      </div>

      <Paper
        elevation={3}
        sx={{
          maxWidth: 1250,
          mx: "auto",
          p: { xs: 2, sm: 4 },
          borderRadius: 2,
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2, minmax(0, 1fr))",
            },
            gap: 3,
          }}
        >
          {projects.map((project) => (
            <Card
              key={project._id || project.title}
              sx={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                borderRadius: 3,
                boxShadow: "0 12px 30px rgba(24, 32, 42, 0.08)",
              }}
            >
              {project.image && (
                <CardMedia
                  component="img"
                  image={project.image}
                  alt={project.title}
                  sx={{ height: 210, objectFit: "cover" }}
                />
              )}

              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                {project.category && (
                  <Typography
                    variant="overline"
                    color="primary"
                    sx={{ fontWeight: 800 }}
                  >
                    {project.category}
                  </Typography>
                )}
                <Typography variant="h5" component="h3" sx={{ mt: 0.5, mb: 1 }}>
                  {project.title}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                  {project.description}
                </Typography>

                {project.tags?.length > 0 && (
                  <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                    {project.tags.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        variant="outlined"
                        sx={{ mb: 1 }}
                      />
                    ))}
                  </Stack>
                )}
              </CardContent>

              <CardActions sx={{ px: 3, pb: 3 }}>
                <Button
                  component={RouterLink}
                  to="/contact"
                  variant="contained"
                  endIcon={<span aria-hidden="true">→</span>}
                >
                  View project
                </Button>
                {isAdmin && (
                  <>
                    <Button
                      component={RouterLink}
                      to={`/project/edit/${project._id}`}
                    >
                      Edit
                    </Button>
                    <DeleteProject project={project} onRemove={handleRemove} />
                  </>
                )}
              </CardActions>
            </Card>
          ))}
        </Box>
      </Paper>
    </section>
  );
}

export default Projects;
