import React from "react";

const Device = () => {
  const [windowDimension, setWindowDimension] = React.useState(999);

  React.useLayoutEffect(() => {
    setWindowDimension(window.innerWidth);
  }, []);

  React.useLayoutEffect(() => {
    function handleResize() {
      setWindowDimension(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = windowDimension <= 640;
  
  return isMobile;
}

export { Device };