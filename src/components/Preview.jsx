import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { Box, Container, display, Stack } from "@mui/system";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import React from "react";
import { FaDownload } from "react-icons/fa";








const Preview = ({ resumeData }) => {

const onDownloadClick=async()=>{
  // get the paper element using dom method
let paperElement = document.getElementById("result")

// creates a canvas(image) of that element , html2 canvas returns a promise so handled with async await , arguments scale-2 refers to increase resolution to 2x (to increase quality)
let paperCamvas= await html2canvas(paperElement,{scale:2})
// convert that canvas into base64 png
let paperImageData = paperCamvas.toDataURL("image/png")
console.log(paperImageData)
// intialize pdgf p-potrait,mm-millimetre, a4 for a4 paper
let pdf = new jsPDF("p","mm","a4")
let pdfWidth = pdf.internal.pageSize.getWidth()
// equation for finding height 
let pdfHeight = (paperCamvas.height * pdfWidth)/paperCamvas.width 

pdf.addImage(paperImageData,"png",0,0,pdfWidth,pdfHeight);
pdf.save("resume.pdf")



}


  return (
    <Container>
      <button onClick={onDownloadClick} className="btn">
<FaDownload className="fs-3" />
      </button>


      <Paper id="result" elevation={24}>
        <Typography align="center" variant="h4">
          {resumeData.fullName}
        </Typography>
        <Typography align="center" color="blue">
          {resumeData.jobTitle}
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Typography align="center">{resumeData.location}</Typography> |
          <Typography align="center"> {resumeData.email} </Typography> |
          <Typography align="center">{resumeData.phn}</Typography>
        </Box>
        <Box align="center">
          <a href={resumeData.githubl}>{resumeData.githubl}</a> |
          <a href={resumeData.linkdln}>{resumeData.linkdln}</a> |
          <a href={resumeData.portfoliolink}>{resumeData.portfoliolink}</a>
        </Box>

        <Divider sx={{ marginTop: "60px" }}>
          <Typography align="center">Summary</Typography>
        </Divider>
        <Typography>{resumeData.professionalSummary}</Typography>

        <Divider sx={{ marginTop: "60px" }}>
          <Typography align="center">Education</Typography>
        </Divider>
        <Box align="center">
          <Typography variant="h5">{resumeData.courseName}</Typography>
          <Typography>
            {resumeData.collegeName} | {resumeData.university} |{" "}
            {resumeData.yearPass}
          </Typography>
        </Box>

        <Divider sx={{ marginTop: "60px" }}>
          <Typography align="center">Professional Experience</Typography>
        </Divider>

        <Box align="center">
          <Typography variant="h5">{resumeData.jobName}</Typography>
          <Typography>
            {resumeData.companyName} | {resumeData.locatiojob} |{" "}
            {resumeData.jobDuration}
          </Typography>
        </Box>

        <Divider sx={{ marginTop: "60px" }}>
          <Typography align="center">Skills</Typography>
        </Divider>
        <Stack direction={"row"} spacing={2}>
          {resumeData.skills.map((eachSkills, index) => (
            <Button key={index} variant="outlined">
              {eachSkills}
            </Button>
          ))}
        </Stack>
      </Paper>
    </Container>
  );
};

export default Preview;
