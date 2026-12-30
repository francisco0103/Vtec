import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import ScrollToTop from './components/ScrollToTop'
import CookieBanner from './components/CookieBanner'

import Home from './pages/Home'
import SistemasFiscais from './pages/SistemasFiscais'
import CertificadosDigitais from './pages/CertificadosDigitais'
import TefSmartPOS from './pages/TefSmartPOS'
import Equipamentos from './pages/Equipamentos'
import AssistenciaTecnica from './pages/AssistenciaTecnica'
import AutomacaoComercial from './pages/AutomacaoComercial'
import Sobre from './pages/Sobre'
import Contato from './pages/Contato'
import Privacidade from './pages/Privacidade'
import Termos from './pages/Termos'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />

      <main id="conteudo-principal">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sistemas-fiscais" element={<SistemasFiscais />} />
          <Route path="/certificados-digitais" element={<CertificadosDigitais />} />
          <Route path="/tef-smart-pos" element={<TefSmartPOS />} />
          <Route path="/equipamentos" element={<Equipamentos />} />
          <Route path="/assistencia-tecnica" element={<AssistenciaTecnica />} />
          <Route path="/automacao-comercial" element={<AutomacaoComercial />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/privacidade" element={<Privacidade />} />
          <Route path="/termos" element={<Termos />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
      <CookieBanner />
      <WhatsAppButton />
    </BrowserRouter>
  )
}

export default App
