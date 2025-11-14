const express = require("express");
const app = express();
const port = 3000;

// Middleware to parse JSON requests
app.use(express.json());

// Sample route for FHIR Patient resource
app.get("/fhir/Patient/:id", (req, res) => {
  const patientId = req.params.id;
  // In a real application, you would fetch the patient data from a database
  const samplePatient = {
    resourceType: "Patient",
    id: patientId,
    name: [
      {
        use: "official",
        family: "Doe",
        given: ["John"],
      },
    ],
    gender: "male",
    birthDate: "1980-01-01",
  };
  res.json(samplePatient);
});

// Start the server
app.listen(port, () => {
  console.log(`FHIR server listening at http://localhost:${port}`);
});
