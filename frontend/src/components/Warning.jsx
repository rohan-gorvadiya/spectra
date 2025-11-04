import { Link } from "react-router-dom";

export function Warning({ label, to, buttonText }) {
  return (
    <div className="flex justify-center">
      <div>{label}</div>
      <Link to={to} className="underline-1">
        {buttonText}
      </Link>
    </div>
  );
}
