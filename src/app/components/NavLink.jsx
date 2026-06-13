import Link from "next/link";

const NavLink = ({ href, title }) => {
  return (
    <Link
      href={href}
      className="text-sm font-body font-medium text-bone hover:text-gold transition-colors duration-300 relative group"
    >
      {title}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold group-hover:w-full transition-all duration-300" />
    </Link>
  );
};

export default NavLink;