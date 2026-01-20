import React from 'react';
import './Campus.css';
import pptThumbnail from '../../assets/ppt-thumbnail.jpg'; // add a thumbnail image
import white_arrow from '../../assets/white-arrow.png';


const Campus = () => {
  return (
    <div className='campus' id="Presentation">
        <div className='gallery'>
            {/* PPT Preview Card */}
            <div className="ppt-card">
                <img src={pptThumbnail} alt="Selenium Java PPT" />
                <p className="ppt-title">Selenium Java Presentation</p>
            </div>
        </div>

        {/* PPT Button */}
        <a
          href="/presentations/selenium-java.pptx"
          target="_blank"
          rel="noopener noreferrer"
          className="btn dark-btn"
        >
          View / Download PPT <img src={white_arrow} alt="" />
        </a>
    </div>
  )
}

export default Campus;
