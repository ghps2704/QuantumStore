import { Link } from "react-router-dom";
import { FiZap } from "react-icons/fi"; 

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <FiZap className="text-brand-accent text-3xl" />
      <span className="text-2xl font-display font-bold text-brand-text">
        Quantum
      </span>
    </Link>
  );
}
