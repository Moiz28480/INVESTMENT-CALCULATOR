import { useState } from 'react';
import Header from './components/header.jsx';
import UserInput from './components/userinput.jsx';
import ResultOutput from './components/resultoutput.jsx';
function App() {
  const [userInput, setUserInput] = useState({
        initialInvestment: 120000,
        annualInvestment: 1200,
        expectedReturn: 7,
        investmentDuration: 1
    });
    
    const validinput =userInput.investmentDuration>=1;
      function handleChange(identifier,newvalue) {
        setUserInput((prevInput) => {
            return {
                ...prevInput,
                [identifier]: +newvalue
            };
        });
     }


  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChange={handleChange}/>
      {!validinput && (<p className='center' >ENTER TIME DURATION GREATER THAN ZERO</p>)}
      {validinput && <ResultOutput input={userInput}/>}
    
    </>
  );
}

export default App;
