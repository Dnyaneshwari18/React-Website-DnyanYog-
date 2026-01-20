import React from 'react';
import "./KeyFeatures.css";
import classroom from "../../assets/classroom.jpg";


const KeyFeatures = () => {
  return (
    <section className="key-features">
      {/* Column 1 */}
      <div className="features-col">
        <h2>Key Features</h2>
        <ul>
          <li>Expert-led courses with practical learning</li>
          <li>Beginner to advanced level guidance</li>
          <li>Industry-relevant curriculum</li>
          <li>Affordable & student-friendly approach</li>
        </ul>
      </div>

      {/* Column 2 */}
      <div className="features-col">
        <ul className="second-list">
          <li>Continuous support and membership</li>
          <li>EMI option available</li>
          <li>Project based learning</li>
          <li>2 Real-Time projects</li>
        </ul>
      </div>

      {/* Column 3 */}
      <div className="features-img">
        <img src={classroom} alt="classroom" />
      </div>
    </section>
  );
};

export default KeyFeatures;
