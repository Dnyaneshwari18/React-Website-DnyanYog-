import React, { useState } from 'react';
import './Programs.css';
import program_1 from '../../assets/program-1.png';
import program_2 from '../../assets/program-2.png';
import program_3 from '../../assets/program-3.png';
import program_icon_1 from '../../assets/program-icon-1.png';
import program_icon_2 from '../../assets/program-icon-2.png';
import program_icon_3 from '../../assets/program-icon-3.png';

const Programs = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState({});

  const openModal = (course) => {
    setSelectedCourse(course);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <>
      <div className='programs' id="Courses">

        <div
          className='program'
          onClick={() =>
            openModal({
              title: 'Test Automation',
              description: 'lorem'
            })
          }
        >
          <img src={program_1} alt="" />
          <div className='caption'>
            <img src={program_icon_1} alt="" />
            <h1>Test Automation</h1>
            <p>Automation Course for Fresher & Experienced</p>
          </div>
        </div>

        <div
          className='program'
          onClick={() =>
            openModal({
              title: 'DevOps',
              description: 'loremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremloremlorem'
            })
          }
        >
          <img src={program_2} alt="" />
          <div className='caption'>
            <img src={program_icon_2} alt="" />
            <h1>DevOps</h1>
            <p>Help to become true DevOps Engineer</p>
          </div>
        </div>

        <div
          className='program'
          onClick={() =>
            openModal({
              title: 'Java Developer',
              description: 'lorem'
            })
          }
        >
          <img src={program_3} alt="" />
          <div className='caption'>
            <img src={program_icon_3} alt="" />
            <h1>Java Developer</h1>
            <p>End-to-end Java application development</p>
          </div>
        </div>

      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-btn" onClick={closeModal}>&times;</span>
            <h2>{selectedCourse.title}</h2>
            <p>{selectedCourse.description}</p>
          </div>
        </div>
      )}
    </>
  );
};

export default Programs;



// import React, {useState} from 'react';
// import './Programs.css';
// import program_1 from '../../assets/program-1.png';
// import program_2 from '../../assets/program-2.png';
// import program_3 from '../../assets/program-3.png';
// import program_icon_1 from '../../assets/program-icon-1.png';
// import program_icon_2 from '../../assets/program-icon-2.png';
// import program_icon_3 from '../../assets/program-icon-3.png';



// const Programs = () => {

//     const [showModal, setShowModal] = useState(false);
//     const[selectedCourse, setSelectedCourse] = useState({});

//     const openModal = (course) => {
//         setSelectedCourse(course);
//         setShowModal(true);
//     };

//     const closeModal = () => {
//         setShowModal(false);
//     };

//   return (
//     <>
//     <div className='programs' id="Courses"  >
//         <div className='program'
//         onClick={() =>
//             openModal({
//                 title: 'Test Automation',
//                 description:'lorem'
//             })
//         }>
//             <img src={program_1} alt="" />
//             <div className='caption'>
//                 <img src={program_icon_1} alt="" />
//                 <h1>Test Automation</h1>
//                 <p>Automation Course for Fresher, Experienced who want succeed in "DevTestOps"</p>
//             </div>
//         </div> 
//         <div className='program'
//         onClick={() =>
//             openModal({
//                 title: 'Devops',
//                 description:'lorem'
//             })
//         }>
//             <img src={program_2} alt="" />
//             <div className='caption'>
//                 <img src={program_icon_2} alt="" />
//                 <h1>DevOps</h1>
//                 <p>Help to become true DevOps Engineer</p>
//             </div>
//         </div> 
//         <div className='program'
//         onClick={() =>
//             openModal({
//                 title: 'Java Developer',
//                 description:'lorem'
//             })
//         }>
//             <img src={program_3} alt="" />
//             <div className='caption'>
//                 <img src={program_icon_3} alt="" />
//                 <h1>Java Developer</h1>
//                 <p>Learn the Java Tech stack to start building end to end Java application</p>
//             </div>
//         </div>        
//     </div>

//      /* MODAL */

//       {showModal && (
//         <div className="modal-overlay" onClick={closeModal}>
//           <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//             <span className="close-btn" onClick={closeModal}>&times;</span>
//             <h2>{selectedCourse.title}</h2>
//             <p>{selectedCourse.description}</p>
//           </div>
//         </div>
//       )}
//       </>
//   );
// };

// export default Programs;