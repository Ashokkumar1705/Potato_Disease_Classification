import React, { useState, useEffect } from "react";
import axios from "axios";

import { makeStyles, withStyles } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";
import Toolbar from "@material-ui/core/Toolbar";
import Typography from "@material-ui/core/Typography";
import Avatar from "@material-ui/core/Avatar";
import Container from "@material-ui/core/Container";

import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import {
  Paper,
  CardActionArea,
  CardMedia,
  Grid,
  TableContainer,
  Table,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  Button,
  CircularProgress
} from "@material-ui/core";

import cblogo from "./cblogo.PNG";
import image from "./bg.png";
import { DropzoneArea } from "material-ui-dropzone";
import { common } from "@material-ui/core/colors";
import Clear from "@material-ui/icons/Clear";

const API_URL = "http://127.0.0.1:8000/predict";

const ColorButton = withStyles((theme) => ({
  root: {
    color: theme.palette.getContrastText(common.white),
    backgroundColor: common.white,
    "&:hover": {
      backgroundColor: "#ffffff7a",
    },
  },
}))(Button);

const useStyles = makeStyles((theme) => ({
  grow: { flexGrow: 1 },

  clearButton: {
    width: "-webkit-fill-available",
    borderRadius: "15px",
    padding: "15px 22px",
    color: "#000000a6",
    fontSize: "20px",
    fontWeight: 900,
  },

  media: { height: 400 },

  gridContainer: {
    justifyContent: "center",
    padding: "4em 1em 0 1em",
  },

  mainContainer: {
    backgroundImage: `url(${image})`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover",
    height: "93vh",
    marginTop: "8px",
  },

  imageCard: {
    margin: "auto",
    maxWidth: 400,
    height: 500,
    backgroundColor: "transparent",
    boxShadow: "0px 9px 70px 0px rgb(0 0 0 / 30%) !important",
    borderRadius: "15px",
  },

  imageCardEmpty: { height: "auto" },

  tableCell: {
    fontSize: "22px",
    color: "#000000a6 !important",
    fontWeight: "bolder",
  },

  tableCell1: {
    fontSize: "14px",
    color: "#000000a6 !important",
    fontWeight: "bolder",
  },

  detail: {
    backgroundColor: "white",
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
    alignItems: "center",
  },

  appbar: {
    background: "#be6a77",
    boxShadow: "none",
    color: "white",
  },

  loader: { color: "#be6a77 !important" },
}));

export const ImageUpload = () => {

  const classes = useStyles();

  const [selectedFile, setSelectedFile] = useState();
  const [preview, setPreview] = useState();
  const [data, setData] = useState();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  let confidence = 0;

  const sendFile = async () => {

    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {

      const res = await axios.post(API_URL, formData);

      if (res.status === 200) {
        setData(res.data);
      }

    } catch (err) {

      console.error("API Error:", err);
      alert("Backend connection failed");

    } finally {

      setIsLoading(false);

    }
  };

  const clearData = () => {
    setData(null);
    setImageLoaded(false);
    setSelectedFile(null);
    setPreview(null);
  };

  useEffect(() => {

    if (!selectedFile) {
      setPreview(undefined);
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreview(objectUrl);

  }, [selectedFile]);

  useEffect(() => {

    if (!preview) return;

    setIsLoading(true);
    sendFile();

  }, [preview]);

  const onSelectFile = (files) => {

    if (!files || files.length === 0) {
      setSelectedFile(undefined);
      setImageLoaded(false);
      setData(undefined);
      return;
    }

    setSelectedFile(files[0]);
    setImageLoaded(true);
    setData(undefined);

  };

  if (data) {
    confidence = (parseFloat(data.confidence) * 100).toFixed(2);
  }

  return (

    <React.Fragment>

      <AppBar position="static" className={classes.appbar}>
        <Toolbar>
          <Typography variant="h6" noWrap>
            Potato Disease Classification
          </Typography>
          <div className={classes.grow} />
          <Avatar src={cblogo} />
        </Toolbar>
      </AppBar>

      <Container maxWidth={false} className={classes.mainContainer} disableGutters>

        <Grid
          className={classes.gridContainer}
          container
          justifyContent="center"
          alignItems="center"
        >

          <Grid item xs={12}>

            <Card className={`${classes.imageCard} ${!imageLoaded ? classes.imageCardEmpty : ""}`}>

              {imageLoaded && (
                <CardActionArea>
                  <CardMedia
                    className={classes.media}
                    image={preview}
                    component="img"
                  />
                </CardActionArea>
              )}

              {!imageLoaded && (

                <CardContent>

                  <DropzoneArea
                    acceptedFiles={["image/*"]}
                    dropzoneText={"Upload potato leaf image"}
                    onChange={onSelectFile}
                  />

                </CardContent>

              )}

              {data && (

                <CardContent className={classes.detail}>

                  <TableContainer component={Paper}>

                    <Table size="small">

                      <TableHead>

                        <TableRow>

                          <TableCell className={classes.tableCell1}>
                            Label
                          </TableCell>

                          <TableCell align="right" className={classes.tableCell1}>
                            Confidence
                          </TableCell>

                        </TableRow>

                      </TableHead>

                      <TableBody>

                        <TableRow>

                          <TableCell className={classes.tableCell}>
                            {data.class}
                          </TableCell>

                          <TableCell align="right" className={classes.tableCell}>
                            {confidence}%
                          </TableCell>

                        </TableRow>

                      </TableBody>

                    </Table>

                  </TableContainer>

                </CardContent>

              )}

              {isLoading && (

                <CardContent className={classes.detail}>

                  <CircularProgress className={classes.loader} />

                  <Typography variant="h6">
                    Processing
                  </Typography>

                </CardContent>

              )}

            </Card>

          </Grid>

          {data && (

            <Grid item>

              <ColorButton
                variant="contained"
                className={classes.clearButton}
                onClick={clearData}
                startIcon={<Clear />}
              >
                Clear
              </ColorButton>

            </Grid>

          )}

        </Grid>

      </Container>

    </React.Fragment>

  );

};