import React, { useRef, useState } from "react";
import { IconButton, Button } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import img1 from "./assets/1.avif";
import img2 from "./assets/2.avif";
import img3 from "./assets/3.avif";
import img4 from "./assets/4.avif";

function GallerySlider() {
  const fileInputRef = useRef(null);
  const [images, setImages] = useState([img1, img2, img3, img4]);
  const [activeIndex, setActiveIndex] = useState(0);

  const margin = 10;
  const visibleCount = 3;
  const imageWidth = 200;
  const displayImages = [...images, ...images];

  const prevSlide = () =>
    setActiveIndex((i) => (i - 1 + images.length) % images.length);
  const nextSlide = () => setActiveIndex((i) => (i + 1) % images.length);

  const openFilePicker = () => fileInputRef.current?.click();
  const handleFileChange = (e) => {
    const newImgs = Array.from(e.target.files).map((f) =>
      URL.createObjectURL(f)
    );
    setImages((prev) => [...prev, ...newImgs]);
  };

 
  const container = {
    width: 3 * (imageWidth + margin * 2),
    margin: "40px auto",
    background: "#363c43",
    borderRadius: 16,
    padding: 20,
    color: "#fff",
    overflow: "hidden",
    width:"700px"
  };

  const slider = {
    display: "flex",
    transition: "transform 0.5s ease",
    transform: `translateX(-${activeIndex * (imageWidth + margin * 2)}px)`,
  };

  const imgStyle = {
    width: imageWidth,
    height: 200,
    borderRadius: 16,
    objectFit: "cover",
    margin: `0 ${margin}px`,
    cursor: "pointer",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  };

  const handleHover = (e, hover) => {
    e.currentTarget.style.transform = hover ? "scale(1.1) rotate(-5deg)" : "";
    e.currentTarget.style.boxShadow = hover
      ? "0 10px 20px rgba(0,0,0,0.5)"
      : "";
  };

  return (
    <div style={container}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <h4>Gallery</h4>
        <div style={{ display: "flex", gap: 10 }}>
          <Button className="shadow p-3 mb-5 bg-body rounded bg-transparent rounded-pill" variant="contained" color="secondary" onClick={openFilePicker}>
            + Add Image
          </Button>
          <IconButton className="shadow p-3 mb-5 bg-body rounded bg-transparent rounded-pill" color="primary" onClick={prevSlide}>
            <ArrowBackIosNewIcon />
          </IconButton>
          <IconButton className="shadow p-3 mb-5 bg-body rounded bg-transparent rounded-pill" color="primary" onClick={nextSlide}>
            <ArrowForwardIosIcon />
          </IconButton>
        </div>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        multiple
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      <div style={{ overflow: "hidden" }}>
        <div style={slider}>
          {displayImages.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`gallery-${i}`}
              style={imgStyle}
              onMouseEnter={(e) => handleHover(e, true)}
              onMouseLeave={(e) => handleHover(e, false)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
export default GallerySlider;