import React from "react";

export default function Alert({ alert }) {
    
    const capitalize=(word)=>{
        const lower=word.toLowerCase();
        return lower.charAt(0).toUpperCase() +lower.slice(1);//lower.slice takes all char except first
    }
  return (
    <div style={{height:"50px"}}>
    {alert &&//if alert is null div will not work , works if the alert is not null//this happens because all jsx will be converted to js calls
      <div className={`alert alert-${alert.type} alert-dismissible fade show`} role="alert">
        <strong>{capitalize(alert.type)}</strong>:{alert.msg}
    
      </div>}
    </div>
  );
}
