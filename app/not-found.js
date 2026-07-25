import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap">
      <div className="empty-cart">
        <div className="empty-cart-emoji">🌿</div>
        <h1>الصفحة مش موجودة</h1>
        <p>يمكن اللينك غلط أو الصفحة اتشالت.</p>
        <Link href="/" className="btn btn-primary">الرجوع للصفحة الرئيسية</Link>
      </div>
    </div>
  );
}
