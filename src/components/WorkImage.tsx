import { useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import { Link } from "react-router-dom";

interface Props {
  image: string;
  alt?: string;
  video?: string;
  link?: string;
}

const WorkImage = (props: Props) => {
  const [isVideo, setIsVideo] = useState(false);
  const [video, setVideo] = useState("");
  const [isPortrait, setIsPortrait] = useState(false);
  const isExternalLink = Boolean(props.link && !props.link.startsWith("/"));

  const handleMouseEnter = async () => {
    if (props.video) {
      setIsVideo(true);
      const response = await fetch(`src/assets/${props.video}`);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      setVideo(blobUrl);
    }
  };

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.naturalHeight > img.naturalWidth) {
      setIsPortrait(true);
    }
  };

  const containerClass = isPortrait ? "work-image-in work-image-in-portrait" : "work-image-in";
  const imgClass = isPortrait ? "work-img work-img-portrait" : "work-img";

  return (
    <div className="work-image">
      {props.link ? (
        isExternalLink ? (
          <a
            className={containerClass}
            href={props.link}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={() => setIsVideo(false)}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor={"disable"}
          >
            <div className="work-link" aria-label="Open live project">
              <MdArrowOutward />
            </div>
            <img
              className={imgClass}
              src={props.image}
              alt={props.alt}
              loading="lazy"
              decoding="async"
              onLoad={handleImageLoad}
            />
            {isVideo && <video src={video} autoPlay muted playsInline loop></video>}
          </a>
        ) : (
          <Link
            className={containerClass}
            to={props.link}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={() => setIsVideo(false)}
            data-cursor={"disable"}
          >
            <div className="work-link" aria-label="Open project">
              <MdArrowOutward />
            </div>
            <img
              className={imgClass}
              src={props.image}
              alt={props.alt}
              loading="lazy"
              decoding="async"
              onLoad={handleImageLoad}
            />
            {isVideo && <video src={video} autoPlay muted playsInline loop></video>}
          </Link>
        )
      ) : (
        <div
          className={containerClass}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={() => setIsVideo(false)}
          data-cursor={"disable"}
        >
          <img
            className={imgClass}
            src={props.image}
            alt={props.alt}
            loading="lazy"
            decoding="async"
            onLoad={handleImageLoad}
          />
          {isVideo && <video src={video} autoPlay muted playsInline loop></video>}
        </div>
      )}
    </div>
  );
};

export default WorkImage;
