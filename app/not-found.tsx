import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="wrap missing">
      <h1>That page isn’t here</h1>
      <p className="lead">It may have moved when I rebuilt this site.</p>
      <div className="actions">
        <Link className="btn solid" href="/">
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
