export default function Success({ resetForm }) {
  return (
    <div className="success-screen">
      <h2 className="success">Success</h2>
      <p>Your form has been submitted</p>
      <button onClick={resetForm}>Start Over</button>
    </div>
  );
}
