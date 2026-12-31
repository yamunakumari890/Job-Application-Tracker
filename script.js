let application = [];

console.log("job Application Tracker Started!");

const jobForm = document.getElementById("jobForm");
const companyInput = document.getElementById("company");
const positionInput = document.getElementById("position");
const dateInput = document.getElementById("applicationDate");
const statusInput = document.getElementById("status");
const applicationList = document.getElementById("applicationList");

jobForm.addEventListener("submit", function(event){
  event.preventDefault();
  console.log("Form Submitted!");
});