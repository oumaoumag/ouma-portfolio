import React from "react";
import { motion } from "framer-motion";

const ProjectTag = ({ name, onClick, isSelected, color = "primary" }) => {
  const getColorScheme = () => {
    // Base styles for all tags
    let base = "border transition-all duration-300";
    
    // Different color schemes based on the color prop
    const colorSchemes = {
      primary: {
        selected: "text-bone border-gold bg-gold/10",
        unselected: "text-muted border-border hover:border-gold hover:text-gold"
      },
      secondary: {
        selected: "text-bone border-teal bg-teal/10",
        unselected: "text-muted border-border hover:border-teal hover:text-teal"
      },
      earth: {
        selected: "text-bone border-earth bg-earth/10",
        unselected: "text-muted border-border hover:border-earth hover:text-earth"
      },
      water: {
        selected: "text-bone border-water bg-water/10",
        unselected: "text-muted border-border hover:border-water hover:text-water"
      },
      fire: {
        selected: "text-bone border-fire bg-fire/10",
        unselected: "text-muted border-border hover:border-fire hover:text-fire"
      },
      air: {
        selected: "text-bone border-air bg-air/10",
        unselected: "text-muted border-border hover:border-air hover:text-air"
      }
    };
    
    // Get correct color scheme or fallback to primary
    const scheme = colorSchemes[color] || colorSchemes.primary;
    
    // Return selected or unselected styles
    return `${base} ${isSelected ? scheme.selected : scheme.unselected}`;
  };
  
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`${getColorScheme()} rounded-full px-3 py-1.5 text-sm cursor-pointer`}
      onClick={() => onClick(name)}
    >
      {name}
    </motion.button>
  );
};

export default ProjectTag;
