import Link from "next/link";
import { getSite } from "@/lib/content";

export default function NotFound() {
  const { labels } = getSite();

  return (
    <div className="container hero">
      <p className="eyebrow">404</p>
      <h1>{labels.notFoundTitle}</h1>
      <p className="lead">{labels.notFoundText}</p>
      <div className="actions">
        <Link href="/" className="button primary">
          {labels.backHome}
        </Link>
      </div>
    </div>
  );
}
