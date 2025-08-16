import React, {useState} from 'react';

export default function Textform(props) {

    const handleUpClick = ()=>{
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to uppercase","success");

    };
    const handleOnChange = (event)=>{
        setText(event.target.value)
        
        

    };
    const handleClearClick = (event)=>{
        let newText = ("");
        setText(newText);
        props.showAlert("Text cleared","success");

    };
    const handleExtraSpaces = () =>{
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "))
        props.showAlert("extra spaces are removed","success");
    }

    const [text, setText] = useState('');

  return (
    <>
    <div className='container' style={{color:(props.mode === 'dark' || props.mode==='green' || props.mode === 'red')  ? 'white':'black'}}>
        <h1>{props.heading}</h1>
        <div className="mb-3">
        <label htmlFor="mybox" className="form-label"></label>
       <textarea className="form-control" value={text} onChange={handleOnChange} rows="5" cols="9"
            style={{
                backgroundColor:
                props.mode === 'dark' ? 'grey' :
                props.mode === 'green' ? '#253900' :
                props.mode === 'red' ? '#720508ff':
                'white',
                color:
                (props.mode === 'dark' || props.mode === 'green' || props.mode === 'red') 
                ? 'white' : 'black'
            }}></textarea>             
        </div>
        
        <button className="btn btn-primary" onClick={handleUpClick} style={{margin:'5px' ,color:'white'}}>Convert to uppercase</button>
        <button className="btn btn-primary" onClick={handleClearClick} style={{margin:'2px'}}>Clear</button>
        <button className="btn btn-primary" onClick={handleExtraSpaces}>Remove extra space</button>
    </div>
    
    <div className="container my-3"  style={{color:(props.mode === 'dark' || props.mode==='green') ? 'white':'black'}}>
        <h1>Your text summary</h1>
        <p>{text.trim().split(" ").length}words and {text.length} characters</p>
        <p> {0.008 * text.split("").length} Minutes read</p>
        <h2>Priview</h2>
        <p>{text}</p>

    </div>
   
    </>
  );
}
