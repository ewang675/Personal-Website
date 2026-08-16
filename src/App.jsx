import NavBar from './components/NavBar'
import DecorativeBackground from './components/DecorativeBackground'
import Home from './pages/Home'
import ArtLayout from './pages/Art/ArtLayout'
import './App.css'

function App() {
  return (
    <div className="app">
      <DecorativeBackground />
      <NavBar />
      <main className="app-content">
        <section id="home" className="page home-page fly-in">
          <Home />
        </section>
        <section id="art" className="page">
          <ArtLayout />
        </section>
      </main>
    </div>
  )
}

export default App
