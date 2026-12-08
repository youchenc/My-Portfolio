import React, { useState } from "react";
import PropTypes from "prop-types";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import DeleteIcon from "@mui/icons-material/Delete";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import auth from "../lib/auth-helper.js";
import { remove } from "./api-project.js";

export default function DeleteProject(props) {
  const [open, setOpen] = useState(false);
  const jwt = auth.isAuthenticated();

  if (!auth.isAdmin()) {
    return null;
  }

  const clickButton = () => {
    setOpen(true);
  };

  const deleteProject = () => {
    remove(
      {
        projectId: props.project._id,
      },
      { t: jwt.token }
    ).then((data) => {
      if (data.error) {
        console.log(data.error);
      } else {
        setOpen(false);
        props.onRemove(props.project);
      }
    });
  };

  const handleRequestClose = () => {
    setOpen(false);
  };

  return (
    <span>
      <IconButton aria-label="Delete" onClick={clickButton} color="secondary">
        <DeleteIcon />
      </IconButton>

      <Dialog open={open} onClose={handleRequestClose}>
        <DialogTitle>{`Delete ${props.project.title}`}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Confirm to delete your project {props.project.title}.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleRequestClose} color="primary">
            Cancel
          </Button>
          <Button onClick={deleteProject} color="secondary" autoFocus>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </span>
  );
}

DeleteProject.propTypes = {
  project: PropTypes.object.isRequired,
  onRemove: PropTypes.func.isRequired,
};

