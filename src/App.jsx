import './App.css';
import { Layout } from './layout/Layout';
import { ItemListContainer } from './componentes/ItemListContainer/ItemListContainer';
import { Routes, Route, Link } from 'react-router-dom';
import { EquipoContainer } from './componentes/Equipo/EquipoContainer/EquipoContainer';
import ItemDetalle from './componentes/ItemDetalle/ItemDetalle';
import Cart from './componentes/Cart/Cart';
import Gestion from './componentes/Gestion/Gestion';
import Autenticacion from './componentes/Autenticacion/Autenticacion';
import RutaProtegida from './componentes/Autenticacion/RutaProtegida';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={
          <>
            <section className="portada">
              <div className="portadaTexto">
                <p className="antetitulo">COMPUMARKET</p>
                <h1>Todo para tu mundo <em>digital.</em></h1>
                <p>Computadoras, componentes y periféricos para trabajar, estudiar y jugar.</p>
                <Link className="botonMenu" to="/productos">Explorar productos →</Link>
              </div>
              <div className="portadaFoto">
                <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=900&q=80" alt="Computadora gamer y componentes" />
              </div>
            </section>
            <section id="productos-destacados" className="menu">
              <ItemListContainer soloOfertas Mensaje="Productos en oferta" />
            </section>
            <section id="nosotros" className="menu">
              <EquipoContainer Mensaje="Nuestro equipo" />
            </section>
          </>
        } />
        <Route path="/productos" element={<ItemListContainer Mensaje="Nuestros productos" />} />
        <Route path="/nosotros" element={<EquipoContainer

          Mensaje={"Nuestro Equipo"} />} />
        <Route path="/login" element={<Autenticacion key="login" />} />
        <Route path="/registro" element={<Autenticacion key="registro" registro />} />
        <Route element={<RutaProtegida />}>
          <Route path="/gestion" element={<Gestion />} />
        </Route>

        <Route path="/productos/:id" element={<ItemDetalle />} />

         <Route path="/carrito" element={<Cart/>} /> 

        <Route path="*" element={<h1>Pagina no encontrada</h1>} />
      </Route>
    </Routes>);

}
export default App;
