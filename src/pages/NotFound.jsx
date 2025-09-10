import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="page notfound">
      <h2>404 - Page Not Found</h2>
      <p>Oops! The page you’re looking for doesn’t exist.</p>
      <Link to="/" className="back-home">Go Back Home</Link>
    </section>
  );
}

export default NotFound;
