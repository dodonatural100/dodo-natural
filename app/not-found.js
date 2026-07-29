import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap">
      <div className="empty-cart">
        <h1>Page Not Found</h1>
        <p>The link may be broken or the page may have been removed.</p>
        <Link href="/" className="btn btn-primary">Back to Home</Link>
      </div>
    </div>
  );
}
