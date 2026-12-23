"use client";

import Image from "next/image";
import { useState } from "react";

export default function ResumeGallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    {
      src: "/assets/files/resume.1.jpeg",
      alt: "Resume - Page 1",
    },
    {
      src: "/assets/files/resume.2.jpeg",
      alt: "Resume - Page 2",
    },
  ];

  return (
    <>
      <div className="resume-preview">
        {images.map((image) => (
          <button
            type="button"
            key={image.src}
            className="resume-image-wrapper"
            onClick={() => setSelectedImage(image)}
            aria-label={`View ${image.alt}`}>
            <Image
              src={image.src}
              alt={image.alt}
              width={1200}
              height={1600}
              sizes="(max-width: 768px) 90vw, 380px"
              className="resume-image"
            />
          </button>
        ))}
      </div>

      {selectedImage && (
        <div className="resume-lightbox" onClick={() => setSelectedImage(null)}>
          <button
            type="button"
            className="resume-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image">
            ×
          </button>

          <Image
            src={selectedImage.src}
            alt={selectedImage.alt}
            width={1200}
            height={1600}
            sizes="95vw"
            className="resume-expanded-image"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
