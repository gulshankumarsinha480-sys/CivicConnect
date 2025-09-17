import { useState } from "react";

export const useImageUpload = () => {
  const [image, setImage] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setImage(file);
  };

  return { image, handleImageChange, setImage };
};
