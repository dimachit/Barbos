import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="band page-top">
      <div className="wrap">
        <h1>Cut from the final edit</h1>
        <p className="lede">That page doesn&apos;t exist.</p>
        <Link href="/" className="btn btn-glass">
          Back home
        </Link>
      </div>
    </section>
  )
}
