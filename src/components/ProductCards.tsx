import { Link } from 'react-router-dom'
import { hivecard, hivelink } from '../content/work'

export function ProductArt({ product }: { product: 'hivecard' | 'hivelink' }) {
  return product === 'hivecard' ? (
    <div className="product-art card-art">
      <img
        src="/hivecard-dashboard.jpg"
        alt="HiveCard’s budget dashboard showing available spending and upcoming bills"
        width={359}
        height={733}
      />
    </div>
  ) : (
    <div className="product-art card-art map-phone-art">
      <img
        src="/hivelink/map-phone.jpg"
        alt="HiveLink’s live map showing five riders with their distance and speed"
        width={470}
        height={1046}
      />
    </div>
  )
}

export function StoreLinks({ product }: { product: 'hivecard' | 'hivelink' }) {
  const app = product === 'hivecard' ? hivecard : hivelink
  return (
    <div className="store-links" role="group" aria-label={`Download ${app.name}`}>
      {app.stores.map((store) => (
        <a key={store.name} className="site-button" href={store.url}>{store.name}</a>
      ))}
    </div>
  )
}

export default function ProductCards() {
  return (
    <div className="product-grid">
      <article className="product-card">
        <ProductArt product="hivecard" />
        <div className="product-card-body">
          <p className="product-status">{hivecard.status}</p>
          <h3>{hivecard.name}</h3>
          <p className="product-audience">{hivecard.audience}</p>
          <p>{hivecard.summary}</p>
          <StoreLinks product="hivecard" />
        </div>
      </article>
      <article className="product-card">
        <ProductArt product="hivelink" />
        <div className="product-card-body">
          <p className="product-status">{hivelink.status}</p>
          <h3>{hivelink.name}</h3>
          <p className="product-audience">{hivelink.audience}</p>
          <p>{hivelink.summary}</p>
          <StoreLinks product="hivelink" />
          <Link className="product-site-link" to="/hivelink">Explore HiveLink</Link>
        </div>
      </article>
    </div>
  )
}
