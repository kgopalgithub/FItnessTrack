import React from "react";
import "./TutorialPage.css"; // Import the CSS file

const TutorialPage = () => {
  return (
    <div className="container">
      <h1 className="title">Gym Tuotiral</h1>
      <p className="description">
  If you guys have any doubts, you can watch this gym video.
</p>


      {/* Scrollable Horizontal Video Container */}
      <div className="video-scroll-container">
        <div className="video-container">
          <iframe
            className="video"
            
            src="https://www.youtube.com/embed/fvFQU6NvJo8"
            title="React Tutorial 1"
            allowFullScreen
          ></iframe>

          <iframe
            className="video"
           
           src="https://www.youtube.com/embed/wIynl3at0Rs"
            title="React Tutorial 2"
            allowFullScreen
          ></iframe>

          <iframe
            className="video"
          
          src="https://www.youtube.com/embed/lvk2PMsuS88"
            title="React Tutorial 3"
            allowFullScreen
          ></iframe>

          <iframe
            className="video"
           src="https://www.youtube.com/embed/QKInsLdqitQ"
            title="React Tutorial 4"
            allowFullScreen
          ></iframe>

<iframe
            className="video"
            src="https://www.youtube.com/embed/bMQDg-L_LZA"

            title="React Tutorial 4"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default TutorialPage;
