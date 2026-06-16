
// import "./index.css";
// import "./Navbar.css";

// const Homepage = ({ date, title, buttonText, video }) => {
//   return (
//     <div className="homepage">
//       <p>{date}</p>

//       <h1>{title}</h1>

    

//         <video
//         className="video-wrapper"
//         autoPlay
//         loop
//         muted
//         playsInline
//         preload="auto"
//       >
//         <source src={video} type="video/mp4" />
//       </video>

//       <button>{buttonText}</button>
//     </div>
//   );
// };

// export default Homepage;   




import "./index.css";
import "./Navbar.css";

const Homepage = ({ date, title,title3,title4, buttonText, video4,video,image2,video3,title5,title2,description ,image,video2,buttonText2}) => {
  return (

    <div className="homepage-container">

  {/* Section 1 */}
  <div className="homepage">
     <video
        className="video-wrapper"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      >
        <source src={video} type="video/mp4" />
      </video>

    <div className="video-overlay"></div>

    <div className="homepage-content">
      <p>{date}</p>
      <h1>{title}</h1>
      <button className="spx-btn">{buttonText}</button>
    </div>
  </div>

  {/* Section 2 */}
  {/* <div className="homepage">
    <div className="video-overlay"></div>

    <div className="homepage-content">
      <h1>{title2}</h1>
      <p>{description}</p>
      <button className="spx-btn">{buttonText2}</button>
    </div>
  </div> */}
 <div className="homepage">
 <video
        className="video-wrapper"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      >
        <source src={video2} type="video/mp4" />
      </video>

      <div className="video-overlay"></div>
      <div className="homepage-content">
        <h1>{title2}</h1>
        <p>{description}</p>
        
<button className="spx-btn">{buttonText2}</button>
      </div>

    </div>
  {/* Section 3 */}
  <div className="homepage">
    <img className="image" src={image} alt="SpaceX" />

    <div className="video-overlay"></div>

    <div className="homepage-content">
      <h1>{title3}</h1>
      <p>{description}</p>
      <button className="spx-btn">{buttonText2}</button>
    </div>
  </div>

  {/* Section 4 */}
  <div className="homepage">
    <video
        className="video-wrapper"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      >
        <source src={video3} type="video/mp4" />
      </video>

    <div className="video-overlay"></div>

    <div className="homepage-content">
      <h1>{title4}</h1>
      <p>{description}</p>
      <button className="spx-btn">{buttonText}</button>
    </div>
  </div>

  {/* Section 5 */}
  <div className="homepage">
    <img className="image" src={image2} alt="SpaceX" />

    <div className="video-overlay"></div>

    <div className="homepage-content">
      <h1>{title5}</h1>
      <p>{description}</p>
      <button className="spx-btn">{buttonText2}</button>
    </div>
  </div>



  <div className="homepage">
    <video
        className="video-wrapper"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      >
        <source src={video4} type="video/mp4" />
      </video>

    <div className="video-overlay"></div>

    <div className="homepage-content">
      <h1>{title4}</h1>
      <p>{description}</p>
      <button className="spx-btn">{buttonText}</button>
    </div>
  </div>

</div>
  );
};

export default Homepage;
{/* {video && (
        <video width="500" controls>
          <source src={video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
      )} */}


      
     