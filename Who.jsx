function Who({ details, setDetails, resetDetails }) {
  const handleChange = (event) => {
    const { name, value } = event.target;
    setDetails({ ...details, [name]: value });
  };

  return (
    <div>
      <div>
        <label>Full Name: </label><br/>
        <input
          type="text"
          name="fullName"
          value={details.fullName}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Birthdate: </label><br/>
        <input
          type="date"
          name="birthdate"
          value={details.birthdate}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Age: </label><br/>
        <input
          type="number"
          name="age"
          value={details.age}
          onChange={handleChange}
        /> <br/><br/>
      </div>

      <button style={{color: "blue", backgroundColor: "lightgray"}} onClick={resetDetails}>Reset</button>
    </div>
  );
}

export default Who;
