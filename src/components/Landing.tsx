import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { config } from "../config";

const Landing = ({ children }: PropsWithChildren) => {
  const nameParts = config.developer.fullName.split(" ");
  const firstName = nameParts[0] || config.developer.name;
  const lastName = nameParts.slice(1).join(" ") || "";

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <div className="landing-name-wrap">
              <h1 className="landing-name-first">{firstName.toUpperCase()}</h1>
              {lastName && <h1 className="landing-name-last">{lastName.toUpperCase()}</h1>}
            </div>
          </div>
          <div className="landing-info">
            <h3>A</h3>
            <h2 className="landing-info-h2">
              <span className="landing-h2-1">Software Engineer</span>
            </h2>
            <h2 className="landing-info-sub">
              <span className="landing-h2-info">Full-Stack Developer</span>
            </h2>
          </div>
          {/* Mobile profile photo - shown when the 3D character is hidden */}
          <div className="mobile-photo">
            <img
              className="mobile-profile-img"
              src={`${import.meta.env.BASE_URL}images/himanshu.jpg`}
              alt={config.developer.fullName}
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
