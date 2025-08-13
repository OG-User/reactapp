import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const [activeButton, setActiveButton] = useState(null);
  const [c1, setC1] = useState(0);
  const [c2, setC2] = useState(0);
  const [c3, setC3] = useState(0);

  const [leader,setleader] = useState(null);
  const handleC1 = function () {
    setC1(c1+1);
  
  };
  const handleC2 = function () {
    setC2(c2+1);
    
  };
  const handleC3 = function () {
    setC3(c3+1);
    
  };
  useEffect(()=>{
     if (c1 > c2 && c1 > c3) setleader("Member 1");
    else if (c2 > c1 && c2 > c3) setleader("Member 2");
    else if (c3 > c1 && c3 > c2) setleader("Member 3");

    else if (c1 === c2 && c1 > c3) setleader("Tie between Member 1 and Member 2");
    else if (c1 === c3 && c1 > c2) setleader("Tie between Member 1 and Member 3");
    else if (c2 === c3 && c2 > c1) setleader("Tie between Member 2 and Member 3");

    else if (c1 === c2 && c2 === c3 && c1 !== 0) setleader("All Members are tied");

  else setleader ("No clear leader yet");
  }, [c1,c2,c3]);
  

 return (
    <>
      <div className='container'>
        <h2>c1: {c1}</h2>
        <h2>c2: {c2}</h2>
        <h2>c3: {c3}</h2>
      </div>

      <center>
        <div className='box'>
          <h1 style={{ color: "black" }}>VOTING SYSTEM</h1>

          <div className='Images'>
            <img src='https://tinyurl.com/image2fe' alt='Image 1' />
            <img src='https://tinyurl.com/image2fe' alt='Image 2' />
            <img src='https://tinyurl.com/image2fe' alt='Image 3' />
          </div>

          <div className='Button'>
            <button
              className={activeButton === 1 ? "active" : ""}
              onClick={() => {
                setActiveButton(1);
                handleC1();
              }}
            >
              Member 1
            </button>

            <button
              className={activeButton === 2 ? "active" : ""}
              onClick={() => {
                handleC2();
                setActiveButton(2);
                
              }}
            >
              Member 2
            </button>

            <button
              className={activeButton === 3 ? "active" : ""}
              onClick={() => {
                handleC3();
                setActiveButton(3);
               
              }}
            >
              Member 3
            </button>
          </div>

          <h3 style={{ color: "black" }}>
            Current leader: <span style={{ fontWeight: 'bold' }}>{leader}</span>
          </h3>
        </div>
      </center>
    </>
  );
}

export default App;
