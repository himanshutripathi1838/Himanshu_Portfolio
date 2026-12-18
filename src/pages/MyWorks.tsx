import { useState } from "react";
import { Link } from "react-router-dom";
import { MdArrowOutward } from "react-icons/md";
import { config } from "../config";
import "./MyWorks.css";

const ProjectImage = ({ src, alt }: { src: string; alt: string }) => {
  const [isPortrait, setIsPortrait] = useState(false);
  return (
    <div className={isPortrait ? "myworks-card-image myworks-card-image-portrait" : "myworks-card-image"}>
      <img
        className={isPortrait ? "myworks-img-portrait" : undefined}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={(e) => {
          if (e.currentTarget.naturalHeight > e.currentTarget.naturalWidth) {
            setIsPortrait(true);
          }
        }}
      />
    </div>
  );
};

const MyWorks = () => {
  return (
    <div className="myworks-page">
      <div className="myworks-header">
        <Link to="/" className="back-button" data-cursor="disable">
          ← Back to Home
        </Link>
        <h1>
          All <span>Works</span>
        </h1>
        <p>A collection of all my projects and creations</p>
      </div>

      <div className="myworks-grid">
        {config.projects.map((project, index) => {
          const isInternalLink = Boolean(project.link?.startsWith("/"));
          const cardContent = (
            <>
              <div className="myworks-card-number">0{index + 1}</div>
              {project.link && (
                <div className="myworks-card-live">
                  <span>Live</span>
                  <MdArrowOutward />
                </div>
              )}
              <ProjectImage src={project.image} alt={project.title} />
              <div className="myworks-card-info">
                <h3>{project.title}</h3>
                <p className="myworks-card-category">{project.category}</p>
                <p className="myworks-card-description">{project.description}</p>
                <p className="myworks-card-tech">{project.technologies}</p>
              </div>
            </>
          );

          if (isInternalLink) {
            return (
              <Link
                className="myworks-card"
                key={project.id}
                data-cursor="disable"
                to={project.link}
              >
                {cardContent}
              </Link>
            );
          }

          return (
            <a
              className="myworks-card"
              key={project.id}
              data-cursor="disable"
              href={project.link || undefined}
              target={project.link ? "_blank" : undefined}
              rel={project.link ? "noopener noreferrer" : undefined}
            >
              {cardContent}
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default MyWorks;
