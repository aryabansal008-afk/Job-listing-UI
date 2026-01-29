import React from 'react'
import {Bookmark} from 'lucide-react'

const Card = (props) =>{
  console.log(props);
    return (
      <div className = "card">
        <div className="top">
        <img src= {props.logo}/>
        <button>Save <Bookmark size={10} /></button></div>

          <div className = "center">
            <h3 align="left">{props.company}<span>  {props.date}</span></h3>
            <h1 align="left">{props.position}</h1>
            <div className = "tag">
              <h4>{props.duration}</h4>
              <h4>{props.level}</h4>
            </div>
          </div>

          <div className = "bottom">
              <div>
                <h3 align="left">{props.pay}</h3>
                <p> {props.place}</p>
              </div>
              <button>Apply Now</button>
            </div>
      </div>
        
)}

export default Card