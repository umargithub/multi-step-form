export default function Navigation({
  step,
  handlePrevSetup,
  handleNextSetup,
  isStep1Valid,
  isStep2Valid,
}) {
  const firstButtonText = "Previous";
  const secondButtonText = step === 3 ? "Submit" : "Next";

  let buttonDisabled = false;

  if (step === 1 && !isStep1Valid) {
    buttonDisabled = true;
  }

  if (step === 2 && !isStep2Valid) {
    buttonDisabled = true;
  }

  return (
    <div className="navigation">
      <div>
        {step !== 1 && (
          <button onClick={handlePrevSetup}>{firstButtonText}</button>
        )}
      </div>
      <div>
        <button disabled={buttonDisabled} onClick={handleNextSetup}>
          {secondButtonText}
        </button>
      </div>
    </div>
  );
}
