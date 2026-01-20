export default function UserInput({userInput,onChange}) {
    
   
  return (
    <section id="user-input">
        <div className="input-group">
            <p>
                <label htmlFor="current-savings">Initial INVESTMENT  </label>
            <input type="number"  
            required
            value={userInput.initialInvestment}
            onChange={(event) => onChange("initialInvestment", event.target.value)}
            />
            </p>
            <p>
            <label htmlFor="current-savings">ANNUAL  INVESTMENT  </label>
            <input type="number" 
             required
             value={userInput.annualInvestment}
             onChange={(event)=>onChange("annualInvestment",event.target.value)}
             />
            </p>

        </div>

         <div className="input-group">
            <p>
            <label htmlFor="current-savings"> EXPECTED RETURN  </label>
            <input type="number" 
             required
             value={userInput.expectedReturn}
             onChange={(event)=>onChange("expectedReturn",event.target.value)}
             />
            </p>
            <p>
            <label htmlFor="current-savings">INVESTMENT DURATION  </label>
            <input type="number"  required
            value={userInput.investmentDuration}
            onChange={(event)=>onChange("investmentDuration",event.target.value)}
            />
            </p>

           
        </div>


    </section>
  );    
}
