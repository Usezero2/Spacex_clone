import "./index.css";
import "./Navbar.css";

const Navbar = () => {
  return (
    <div>
      <nav className="navbar">
        <div className="top-bar">
          <div className="spacex-logo">
            <a href="/">
              <img src="../public/logo1.png" alt="SpaceX Logo" />
            </a>
          </div>
          <nav className="main-menu">
            <ul>
              <li><a href=" ">VEHICLES</a></li>
              <li><a href=" ">HUMAN SPACEFLIGHT</a></li>
              <li><a href=" ">STARLINK</a></li>
              <li><a href=" ">STARSHIELD</a></li>
              <li><a href=" ">xAI</a></li>
              <li><a href=" ">TERAFAB</a></li>
              <li><a href=" ">COMPANY</a></li>
              <li><a href=" ">SHOP</a></li> 
            </ul>
          </nav>

          {/* Upcoming Launch Widget (Moved cleanly outside the <ul>) */}
          <div className="upcoming-launch-widget">
            <span className="title">Upcoming Launches</span>

            <div className="card-container">
              <hr />
              {/* Added self-closing tag formats for React */}
              <upcoming-launch-card />
              <hr />
              <upcoming-launch-card />
              <hr />
            </div> 
          </div> 

        </div>
      </nav>
    </div>
  );
};

export default Navbar;
          
      

   
