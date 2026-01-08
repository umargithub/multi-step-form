export default function Progress({ step }) {
  let stepName = "Personal Info";
  if (step === 2) {
    stepName = "Contact Info";
  } else {
    stepName = "Review Details";
  }

  return (
    <div className="progress">
      <h2>
        Step {step} of 3 - {stepName}
      </h2>
      <div className="progress-indicator">
        <span className="indicator active"></span>
        <span className={`indicator ${step >= 2 ? "active" : ""}`}></span>
        <span className={`indicator ${step === 3 ? "active" : ""}`}></span>
      </div>
    </div>
  );
}
