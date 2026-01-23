import React from 'react';
import './Campus.css';
import gallery1 from '../../assets/gallery-1.png';
import gallery2 from '../../assets/gallery-2.png';
import gallery3 from '../../assets/gallery-3.png';
import gallery4 from '../../assets/gallery-4.png';
// import white_arrow from '../../assets/white-arrow.png';


const Campus = () => {
  return (
    <div className="campus" id="Presentation">

      <div className="gallery">
        <div className="gallery-item">
          <img src={gallery1} alt="Gallery 1" />
        </div>

        <div className="gallery-item">
          <img src={gallery2} alt="Gallery 2" />
        </div>

        <div className="gallery-item">
          <img src={gallery3} alt="Gallery 3" />
        </div>

        <div className="gallery-item">
          <img src={gallery4} alt="Gallery 4" />
        </div>
      </div>

    </div>
  );
};

export default Campus;


// const Campus = () => {
//   return (
//     <div className='campus' id="Presentation">
//         <div className='gallery'>
//             {/* PPT Preview Card */}
//             <div className="ppt-card">
//                 <img src={pptThumbnail} alt="Selenium Java PPT" />
//                 <p className="ppt-title">Selenium Java Presentation</p>
//             </div>
//         </div>

//         {/* PPT Button */}
//         <a
//           href="/presentations/selenium-java.pptx"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="btn dark-btn"
//         >
//           View / Download PPT <img src={white_arrow} alt="" />
//         </a>
//     </div>
//   )
// }

// export default Campus;
