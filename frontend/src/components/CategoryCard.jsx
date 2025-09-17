import React from "react";
import { useNavigate } from "react-router-dom";

const CategoryCard = ({ category }) => {
  const { icon: Icon, name, description, link } = category;
  const navigate = useNavigate();

  const handleClick = (e) => {
    e.preventDefault();
    navigate(link, { state: { category: name } });
  };

  return (
    <div
      onClick={handleClick}
      className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer flex flex-col items-center text-center"
    >
      <Icon className="w-12 h-12 text-indigo-600 mb-4" />
      <h3 className="text-lg font-semibold mb-2">{name}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
};

export default CategoryCard;
