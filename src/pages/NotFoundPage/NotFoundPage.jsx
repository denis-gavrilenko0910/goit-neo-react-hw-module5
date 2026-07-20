import { Link } from "react-router-dom";
import style from "./NotFoundPage.module.css";

function NotFoundPage() {
  return (
    <main className={style.page}>
      <h1>Page not found</h1>
      <Link to="/">Go to Home</Link>
    </main>
  );
}

export default NotFoundPage;
