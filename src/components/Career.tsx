import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/Career.css";
import { config } from "../config";
import { setAllTimeline } from "./utils/GsapScroll";

const getDisplayYear = (period: string) => {
  if (period.includes("Present")) return "NOW";
  if (period.includes(" - ")) {
    return period.split(" - ")[0]; // Show start year for ranges
  }
  return period; // Single year like "2021"
};

const Career = () => {
  useEffect(() => {
    setAllTimeline();
    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    const handleCompactResize = () => {
      if (window.innerWidth <= 1024) {
        setAllTimeline();
        ScrollTrigger.refresh();
      }
    };

    window.addEventListener("resize", handleCompactResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleCompactResize);
      const careerTrigger = ScrollTrigger.getById("career");
      if (careerTrigger) {
        careerTrigger.animation?.kill();
        careerTrigger.kill();
      }
    };
  }, []);

  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {config.experiences.map((exp, index) => (
            <div key={index} className="career-info-box">
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{exp.position}</h4>
                  <h5>{exp.company}</h5>
                </div>
                <h3>{getDisplayYear(exp.period)}</h3>
              </div>
              <p>{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
