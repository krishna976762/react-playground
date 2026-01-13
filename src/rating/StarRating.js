import { useState } from "react";

const StarRating = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  const handleMouseMove = (e, index) => {
    const { left, width } = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - left;
    const value = x < width / 2 ? index - 0.5 : index;
    setHover(value);
  };

  const handleClick = (value) => {
    setRating(value);
  };

  return (
    <>
      <h1>Rating review</h1>

      <div style={{ display: "flex", fontSize: "80px", cursor: "pointer" }}>
        {[1, 2, 3, 4, 5].map((item) => {
          const current = hover || rating;

          return (
            <div
              key={item}
              onMouseMove={(e) => handleMouseMove(e, item)}
              onMouseLeave={() => setHover(0)}
              onClick={() => handleClick(hover)}
              style={{
                position: "relative",
                color: "#ccc",
              }}
            >
              ★
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width:
                    current >= item
                      ? "100%"
                      : current === item - 0.5
                      ? "50%"
                      : "0%",
                  overflow: "hidden",
                  color: "gold",
                }}
              >
                ★
              </div>
            </div>
          );
        })}
      </div>

      {/* Rating display */}
      <p style={{ fontSize: "24px", marginTop: "10px" }}>
        Rating given: <strong>{rating}</strong>
      </p>
    </>
  );
};

export default StarRating;
