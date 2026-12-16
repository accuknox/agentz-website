import { NoiseBackground } from './ui/aceternity/NoiseBackground'
import { PhotoGround } from './ui/PhotoGround'
import { LazyVideo } from './ui/LazyVideo'
import { PointerHighlight } from './ui/aceternity/PointerHighlight'

export function Hero() {
  return (
    <section className="hero" id="top">
      <PhotoGround plate="masthead" className="pground-hero" />
      <NoiseBackground className="hero-noise" />
      <div className="wrap hero-inner">
        <a className="brandby" href="https://accuknox.com" target="_blank" rel="noopener">
          <span>Built by</span>
          <img className="ak-light" src="./assets/img/accuknox-logo.webp" alt="AccuKnox" width={118} height={28} />
          <img className="ak-dark" src="./assets/img/accuknox-logo-dark.webp" alt="AccuKnox" width={118} height={28} />
        </a>
        <h1 className="hero-brand">
          <span>Agent</span>
          <img className="hero-brand-mark" src="./assets/img/agentz-logo.svg" alt="Z" />
        </h1>
        <p className="hero-say">
          <span>Pronounced</span>
          Agent <span className="hl hl-a">Zee</span>
        </p>
        <p className="hero-title">Zero Trust Agentic AI Platform</p>
        <p className="hero-sub">
          Build, run, and govern{' '}
          <PointerHighlight>production agents</PointerHighlight>. Secure by design.
        </p>
      </div>
    </section>
  )
}

/** The workflow demo video. It sat in the hero and now sits in the value
 *  section, right above the Agentic SecOps workflows it shows. */
export function HeroVideo() {
  return (
    <div className="demo-vid" role="region" aria-label="AgentZ workflow demo">
      <div className="wrap">
        <div className="vw vw-hero">
          <LazyVideo
            src="./assets/video/hero-workflow-graph.mp4"
            poster="./assets/video/hero-workflow-graph.jpg"
            label="A workflow running live in AgentZ, steps moving through running and succeeded"
            cue="held"
          />
        </div>
      </div>
    </div>
  )
}
