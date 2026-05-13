import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { Container } from 'react-bootstrap'
import Izbornik from './components/Izbornik'
import { Route, Routes } from 'react-router-dom'
import { RouteNames } from './constants'
import LiteraturaPregled from './pages/literatura/LiteraturaPregled'
import LiteraturaNova from './pages/literatura/LiteraturaNova'
import LiteraturaPromjena from './pages/literatura/LiteraturaPromjena'
import Home from './pages/Home'

function App() {

  return (
    <Container>
      <Izbornik />
      <Routes>
        <Route path={RouteNames.HOME} element={<Home />} />
        <Route path={RouteNames.LITERATURA} element={<LiteraturaPregled />} />
        <Route path={RouteNames.LITERATURA_NOVA} element={<LiteraturaNova />} />
        <Route path={RouteNames.LITERATURA_PROMJENA} element={<LiteraturaPromjena />} />
      </Routes>
      <hr />
      &copy; Literatura | <span>Boris Kiš</span>
    </Container>
  )
}

export default App
