import { Link } from 'react-router-dom'
import SceneMarker from '../components/SceneMarker'
import Meta from '../components/Meta'
import { StoreLinks, ProductArt } from '../components/ProductCards'
import { hivecard, hivelink } from '../content/work'

export default function Work() {
  return (
    <>
      <SceneMarker scene="work" />
      <Meta title="Products" description="Explore HiveCard for Philippine credit cards and HiveLink, live group maps for motorcycle rides. Both are on the App Store and Google Play." />

      <section className="company-hero">
        <h1>Our products</h1>
      </section>

      <section className="company-section product-detail">
        <div>
          <p className="product-status">{hivecard.status}</p>
          <h2 className="company-heading">{hivecard.name}</h2>
          <p className="product-audience">{hivecard.audience}</p>
          <p className="mt-4 text-slate-300">{hivecard.summary}</p>
          <div className="mt-6"><StoreLinks product="hivecard" /></div>
          <a href={hivecard.site} className="product-site-link">Visit the HiveCard website</a>
        </div>
        <ProductArt product="hivecard" />
        <dl className="feature-grid">
          {hivecard.features.map((feature) => (
            <div key={feature.title}>
              <dt>{feature.title}</dt>
              <dd>{feature.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="company-section product-detail">
        <div>
          <p className="product-status">{hivelink.status}</p>
          <h2 className="company-heading">{hivelink.name}</h2>
          <p className="product-audience">{hivelink.audience}</p>
          <p className="mt-4 text-slate-300">{hivelink.summary}</p>
          <div className="mt-6"><StoreLinks product="hivelink" /></div>
          <Link to="/hivelink" className="product-site-link">Explore HiveLink</Link>
        </div>
        <ProductArt product="hivelink" />
      </section>
    </>
  )
}
