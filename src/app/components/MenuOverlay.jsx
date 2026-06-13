import React from "react";
import NavLink from "./NavLink";

const MenuOverlay = ({ links }) => {
  return (
    <div className="flex flex-col py-8 px-6 space-y-6">
      {links.map((link, index) => (
        <NavLink key={index} href={link.path} title={link.title} />
      ))}
    </div>
  );
};

export default MenuOverlay;
