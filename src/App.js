
import './App.css';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import React, { useState } from 'react';
import Alert from './components/Alert';
import About from './components/About';

import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

function App() {
  //const [navbarColor, setNavbarColor] = useState('black');
  const [mode, setMode] = useState('light');
  const [alert, setAlert ]= useState(null);

  const showAlert =  (message, type)=>{
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(()=>{
      setAlert (null);
    }, 3000);
  }

  const  toggleMode = ()=>{
    if(mode === 'light'){
      setMode('dark');
      document.body.style.backgroundColor='#042743';
      showAlert("Dark mode has been enabled","success");
    }else{
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled","success");
    }
  }

  const  toggleGreenMode = ()=>{
    if(mode === 'light'){
      setMode('green');
      document.body.style.backgroundColor='#253900';
      showAlert("green mode has been enabled","success");
    }else{
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled","success");
    }
  };
  const  toggleRedMode = ()=>{
    if(mode === 'light'){
      setMode('red');
      document.body.style.backgroundColor='#720508ff';
      showAlert("red mode has been enabled","success");
    }else{
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled","success");
    }
  };
  return (
    <>
    <Router>
    <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode} toggleGreenMode={toggleGreenMode}  toggleRedMode={ toggleRedMode}/>
    <Alert alert={alert}/>
    <div className="container mt-3">
      <Routes>
          <Route exact path="/about" element={<About />}/>
          <Route  exact path="/"element={<Textform showAlert={showAlert} heading= "Enter the text" mode={mode}/>}/>
      </Routes>
        </div>
    </Router>
   {/*<Routes>
          <Route exact path="/about" element={<About />}/>
          <Routes  exact path="/"element={<Textform showAlert={showAlert} heading= "Enter the text" mode={mode}/>}/>   </Routes>*/}
   
   
    
   {/*<About/>*/}
    
    </>
  );
}

export default App;
