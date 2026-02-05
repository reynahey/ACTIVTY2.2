import { useState } from "react";
import Who from "./Who";
import Summary from "./Summary";

function App() {
  const [details, setDetails] = useState({
    fullName: "",
    birthdate: "",
    age: ""
  });

  const resetDetails = () => {
    setDetails({
      fullName: "",
      birthdate: "",
      age: ""
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{color: "red"}}>Personal Details</h2> 
      <Who
        details={details}
        setDetails={setDetails}
        resetDetails={resetDetails}
      />

      <h2 style={{color: "red"}}> Personal Details Summary</h2>
      <Summary details={details} />
    </div>
  );
}

export default App;