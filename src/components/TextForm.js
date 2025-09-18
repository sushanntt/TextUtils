import React,{useState} from "react";

export default function TextForm({heading,mode,showAlert}) {
const handleUpClick=()=>{
   // console.log("Uppercase was clicked"+text);
    // if(text.trim()===""){
    //   return
    // }
    let newText=text.toUpperCase();
    setText(newText);
    showAlert("Converted to Uppercase!","success");
}

const handleDownClick=()=>{
    // if(text.trim()===""){
    //   return
    // }

    let newText=text.toLowerCase();
    setText(newText);
    showAlert("Converted to Lowercase!","success");
    
}

const handleClearClick=()=>{
  //  if (text.trim() === "") {
  //   return; // do nothing if textarea is empty
  // }
  let newText='';
  setText(newText);
  showAlert("Text cleared!","success");
}

const handleOnChange=(event)=>{
    console.log("On change");
    setText(event.target.value);
}

const handleCopy=()=>{
  

  // if (text.value.trim() === "") {
  //   return; // do nothing if textarea is empty
  // }
  
  navigator.clipboard.writeText(text);
  
  showAlert("Copied to clipboard",'success');
}

const removeExtraSpaces=()=>{
 
  // if(text.trim()===''){
  //   return
  // }
   let newText=text.split(/[ ]+/);
  setText(newText.join(" "));
  showAlert("Extra Spaces removed",'success');
}

    const [text,setText]=useState("");
  return (
    <>
    <div className={`container my-3 text-${mode==='light'?'dark':'light'}`}>
      <h1 className="mb-4">{heading}</h1>
      <div className="mb-3">
       
        <textarea
          className="form-control"
          value={text}
          onChange={handleOnChange}
          id="myBox"
          rows="8"
          style={{backgroundColor:mode==='light'?'white':'grey',color:mode==='light'?'black':'white'}}
        ></textarea>
      </div>
    <button disabled={text.length===0} className="btn btn-primary mx-2 my-1" onClick={handleUpClick} >Convert to Uppercase</button>
    <button disabled={text.length===0} className="btn btn-primary mx-2 my-1" onClick={handleDownClick}>Convert to Lowercase</button>
    <button disabled={text.length===0} className="btn btn-primary mx-2 my-1" onClick={handleClearClick}>Clear text</button>
    <button disabled={text.length===0} className="btn btn-primary mx-2 my-1" onClick={handleCopy}>Copy text</button>
    <button disabled={text.length===0} className="btn btn-primary mx-2 my-1" onClick={removeExtraSpaces}>Remove Extra Spaces</button>
    </div>
    <div className={`container my-3 text-${mode==='light'?'dark':'light'}`}>
      <h1>Your text summary</h1>
      <p>{text.split(/\s+/).filter((element)=>{return element.length!==0}).length} words and {text.length} characters</p>
      <p>{0.008*text.split(/\s+/).filter((element)=>{return element.length!==0}).length} minutes read</p>
      <h2>Preview</h2>
      <p>{text.length>0?text:"Nothing to preview"}</p>
    </div>
    </>
  );
}
