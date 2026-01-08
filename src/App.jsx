import { useState } from "react";
import "./App.css";
import Progress from "./components/Progress";
import Form from "./components/Form";
import Success from "./components/Success";
import Navigation from "./components/Navigation";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  street: "",
  city: "",
  zip: "",
};

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(initialFormData);

  const isStep1Valid = formData.name && formData.email && formData.phone;
  const isStep2Valid = formData.street && formData.city && formData.zip;

  function handleFormData(identifier, value) {
    setFormData((prevData) => {
      return { ...prevData, [identifier]: value };
    });
  }

  function handleNextSetup() {
    setCurrentStep((prevStep) => prevStep + 1);
  }

  function handlePrevSetup() {
    setCurrentStep((prevStep) => prevStep - 1);
  }

  function resetForm() {
    setFormData(initialFormData);
    setCurrentStep(1);
  }
  return (
    <main>
      {currentStep !== 4 && <Progress step={currentStep} />}
      <Form
        step={currentStep}
        data={formData}
        handleFormData={handleFormData}
      />
      {currentStep === 4 && <Success resetForm={resetForm} />}
      {currentStep !== 4 && (
        <Navigation
          step={currentStep}
          handleNextSetup={handleNextSetup}
          handlePrevSetup={handlePrevSetup}
          isStep1Valid={isStep1Valid}
          isStep2Valid={isStep2Valid}
        />
      )}
    </main>
  );
}

export default App;
