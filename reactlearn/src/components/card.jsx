import React from 'react'
import {Bookmark} from 'lucide-react'

const card = () => {
  return (
        <div className="card">
      <div>
             <div className="top">
        <img src="https://pngimg.com/uploads/amazon/amazon_PNG5.png" alt="" />
        <button>save <Bookmark size={12} /></button>
      </div>

        <div className="center">
          <h3>Amazon <span>5 days ago </span></h3>
          <h2>Senior FrontEnd Developer</h2>
          <div className='tag'>
            <h4>Part Time</h4>
            <h4>Full Time</h4>
          </div>
        </div>

      </div>
        <div className="buttom">
           <div>
              <h3>$120/hr</h3>
              <p>Mumbai,India</p>
           </div>
             <button>Apply Now</button>
        </div>
       
    </div>

  )
}

export default card