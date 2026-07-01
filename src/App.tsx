import './App.css'

const featuredScreens = [
  'Home - Workshop Command Center',
  'Materials Inventory',
  'AI Repair Estimate',
  'Shop Marketplace - Enhanced Style',
  'Product Detail - Enhanced Style',
  'Secure Checkout - Enhanced Style',
]

const strategyScreens = [
  'Profit Playbook',
  'Profit Playbook - Trend Integration',
  'Profit Playbook - Heavy-Duty Denim Strategy',
  'Profit Playbook - Rarity & Demand Insights',
  'AI Recipe - Finalized Analysis',
  'Marketing Landing Page',
]

const communityScreens = [
  'Community Hub - Collective Impact',
  'Trade Tent - Material Swap',
  'Inspiration Feed',
  'Creator Dashboard - Enhanced Style',
  'Personalized Archives - Unique Insights',
  'Step-by-Step Repair Guide',
]

const swatches = [
  { label: 'Primary', hex: '#2D5A4C' },
  { label: 'Secondary', hex: '#C87941' },
  { label: 'Tertiary', hex: '#E8DCC4' },
  { label: 'Neutral', hex: '#F9F8F6' },
]

function App() {
  return (
    <main className="page-shell">
      <section className="hero-panel">
        <p className="eyebrow">Google Stitch to Codex workspace</p>
        <h1>Upcycled Profit Studio</h1>
        <p className="lede">
          A Stitch-generated commerce and operations concept for resale, repair,
          and material recovery. This Codex repo now mirrors the project as a
          working front-end starting point instead of a blank export target.
        </p>

        <div className="hero-grid">
          <div className="signal-card">
            <span className="signal-label">Active focus</span>
            <strong>Command center for upcycled inventory and profit planning</strong>
            <p>
              Built from the Stitch project screens, color system, and app
              framing visible in your Chrome session.
            </p>
          </div>

          <div className="signal-card accent">
            <span className="signal-label">Next handoff</span>
            <strong>Connect Stitch export, Figma subset, and coded screens</strong>
            <p>
              The design export is currently capped at 16 screens, so the repo
              is ready while we narrow the first export batch.
            </p>
          </div>
        </div>
      </section>

      <section className="token-panel">
        <div className="section-heading">
          <p className="eyebrow">Design tokens</p>
          <h2>Earth &amp; Thread palette captured from Stitch</h2>
        </div>

        <div className="swatch-grid">
          {swatches.map((swatch) => (
            <article className="swatch-card" key={swatch.hex}>
              <div
                className="swatch-chip"
                style={{ backgroundColor: swatch.hex }}
                aria-hidden="true"
              />
              <p>{swatch.label}</p>
              <strong>{swatch.hex}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="screen-panel">
        <div className="section-heading">
          <p className="eyebrow">Screen map</p>
          <h2>Core flows captured from the Stitch project</h2>
        </div>

        <div className="screen-columns">
          <div className="screen-column">
            <h3>Commerce Flow</h3>
            <ul>
              {featuredScreens.map((screen) => (
                <li key={screen}>{screen}</li>
              ))}
            </ul>
          </div>

          <div className="screen-column">
            <h3>Strategy Flow</h3>
            <ul>
              {strategyScreens.map((screen) => (
                <li key={screen}>{screen}</li>
              ))}
            </ul>
          </div>

          <div className="screen-column">
            <h3>Community Flow</h3>
            <ul>
              {communityScreens.map((screen) => (
                <li key={screen}>{screen}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="build-panel">
        <div className="section-heading">
          <p className="eyebrow">Build path</p>
          <h2>What this repo is ready for next</h2>
        </div>

        <div className="build-list">
          <article>
            <span>01</span>
            <h3>Import the first 16-screen Figma batch</h3>
            <p>
              Start with the command center, marketplace, estimate, checkout,
              inventory, and dashboard sequence.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Convert the screen map into routes and reusable sections</h3>
            <p>
              The current scaffold is already organized around the flows visible
              in Stitch, which makes it easier to move into components.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Push coded iterations from this repo back into review</h3>
            <p>
              GitHub is now the source of truth for implementation while Stitch
              remains the design source.
            </p>
          </article>
        </div>
      </section>
    </main>
  )
}

export default App
