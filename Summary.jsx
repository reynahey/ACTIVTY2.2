function Summary({ details }) {
  return (
    <div>
      <p><strong>You are <span style={{color:"green"}}>{details.fullName}</span>.
        You were born<br/> on <span style={{color:"green"}}> {details.birthdate}, </span>
        which makes you <span style={{color:"green"}}> {details.age} </span> <br/>  
        years old now. Long live and prosper human being.</strong> </p>


      
    </div>
  );
}

export default Summary;