import { useNavigate } from 'react-router-dom'

export default function Hero() {
  const navigate = useNavigate()

  return (
    <div className="hero">
      <img className="hero-image" src="/images/hero.webp" width="1920" height="1173" fetchPriority="high" alt="" />
      <div className="hero-overlay">
        <h1 className="hero-title animate__animated animate__fadeInUp">Välkommen till Fikabaren</h1>
        <p className="hero-text">Nybakat, nybryggt och alltid lika mysigt. Slå dig ner för en riktig svensk fika.</p>
        <button className="btn btn-primary" type="button" onClick={() => navigate('/meny')}>Se menyn</button>
      </div>
    </div>
  )
}
