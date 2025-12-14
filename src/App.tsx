import { useState } from 'react'
import './App.css'
import Home  from './app/page'
import Bento from "./app/bento";
import Footer from './app/footer';
import Particles from './app/particles';
import Testimonials from './app/testimonials';
import { Container } from './app/container';
import  Navbar  from './app/navbar'
import Header from './app/header'
import CTA from './app/cta';
import { BrowserRouter } from 'react-router-dom'
import Scroller from './app/scroller';
function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <BrowserRouter>
      <Container>
      <Navbar/>
      <div id="explore">
      <Header />
      </div>
      <div id="features">
      <Bento />
      </div>
      <Scroller/>
      <section id="testimonials">
      <Testimonials/>
      </section>
      <div id='get-started'>
         <CTA/>
      </div>
      <Footer/>
      </Container>
      </BrowserRouter>
      
    </div>
  )
}
export default App;       
