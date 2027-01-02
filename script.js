let applications = [];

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

jobForm.addEventListener("submit", function(event){
  event.preventDefault();
  const application = {
    id: Date.now(),
    company: companyInput.value,
    position: positionInput.value ,
    date: dateInput.value,
    status: statusInput.value
  };

  applications.push(application);
  console.log(applications);
  jobForm.reset();
});

function displayApplications() {
  applicationList.innerHTML = "";
  if(applications.length === 0) {
    applicationList.innerHTML = "<p>No applications found!</p>";
    return;
  }

  let table =  `
  <table>
  <thead>
    <tr>
      <th>Company</th>
      <th>Position</th>
      <th>Date</th>
    </tr>
  </thead>

  </tbody>
  `;

  applications.forEach(function(app){
    table += `
    <tr>
     <td>${app.company}</td>
                <td>${app.position}</td>
                <td>${app.date}</td>
                <td>${app.status}</td>
            </tr>
        `;
  });
   table += `
            </tbody>
        </table>
    `;

    applicationList.innerHTML = table;
}

applications.push(applications);
displayApplications();
console.log(applications);
jobForm.reset();