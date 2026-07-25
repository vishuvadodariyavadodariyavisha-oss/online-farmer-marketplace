import React from 'react';
import { Link } from "react-router-dom";
import '../../assets/styles/thankyou.css';

export default function Thankyou() {
  return (
    <div className="th">
      <h1 className='th1'>Thank You!</h1>
      <p className='pt'>Your message has been received. We will contact you soon.</p>

    <Link to="/home" className="btn">
      Go Back to Home
    </Link>
    </div>
  )
}
