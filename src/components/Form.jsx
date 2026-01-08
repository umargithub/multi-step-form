export default function Form({ step, data, handleFormData }) {
  return (
    <div className="form">
      {step === 1 && (
        <div className="step">
          <div className="form-input">
            <label>Name</label>
            <input
              type="text"
              value={data.name}
              onChange={(event) => handleFormData("name", event.target.value)}
            />
          </div>
          <div className="form-input">
            <label>Email</label>
            <input
              type="text"
              value={data.email}
              onChange={(event) => handleFormData("email", event.target.value)}
            />
          </div>
          <div className="form-input">
            <label>Phone</label>
            <input
              type="tel"
              value={data.phone}
              onChange={(event) => handleFormData("phone", event.target.value)}
            />
          </div>
        </div>
      )}
      {step === 2 && (
        <div className="step">
          <div className="form-input">
            <label>Street</label>
            <input
              type="text"
              value={data.street}
              onChange={(event) => handleFormData("street", event.target.value)}
            />
          </div>
          <div className="form-input">
            <label>City</label>
            <input
              type="text"
              value={data.city}
              onChange={(event) => handleFormData("city", event.target.value)}
            />
          </div>
          <div className="form-input">
            <label>Zip</label>
            <input
              type="tel"
              value={data.zip}
              onChange={(event) => handleFormData("zip", event.target.value)}
            />
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="step">
          <div className="review-form">
            <p>Name: {data.name}</p>
            <p>Email: {data.email}</p>
            <p>Phone: {data.phone}</p>
            <p>Street: {data.street}</p>
            <p>City: {data.city}</p>
            <p>Zip: {data.zip}</p>
          </div>
        </div>
      )}
    </div>
  );
}
