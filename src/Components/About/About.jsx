import React from 'react';
import './About.css';
import about_img from '../../assets/about.png';
import play_icon from '../../assets/play-icon.png';

const About = () => {
  return (
    <div className='about' id="Approach">
        {/* <div className="about-left">
            <img src={about_img} alt="" className='about-img' />
            <img src={play_icon} alt="" className='play-icon' />
        </div> */}
        <div className="about-content">
            {/* <h2>OUR APPROACH</h2> */}
            {/* <hr/>
            <br/> */}
            {/* <h3>Why to Learn from DnyanYog? (From Trainer)</h3> */}
            {/* <br/> */}
            <ul>
              <li>At DnyanYog, we teach from strong fundamentals to advanced concepts, with a clear focus on practical, real-world skills.</li>
              <li>Our courses are hands-on and assignment-driven, helping students overcome confusion, forgetfulness, and learning fatigue through structured learning and repetition.</li>
              <li>We provide a disciplined learning environment, continuous technical and moral support, and guidance on how to learn effectively for long-term growth.</li>
            </ul>
                    
            <h2>Before You Join</h2>
            <br />
            <ul>
              <li>Commitment and hard work required.</li>

              <li>Assignments are mandatory (full support provided)</li>

              <li>First 4 sessions are free</li>

              <li>Affordable fees with 60% student discount</li>

              <li>Fees are non-refundable and non-negotiable</li>

              <li>Financial concerns can be discussed after trial sessions</li>
            </ul>   
           
          </div>

    </div>
  )
}

export default About