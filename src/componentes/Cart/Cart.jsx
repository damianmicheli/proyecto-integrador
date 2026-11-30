// src/componentes/Cart/Cart.jsx
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './Cart.module.css';

const moneda = new Intl.NumberFormat('es-AR', {
    style: 'currency', currency: 'ARS', maximumFractionDigits: 0,
});

const Cart = () => {

    const { cart, changeQuantity, clearCart, removeFromCart, getCartTotal, getCartQuantity } = useCart();

    if (cart.length === 0) {
        return (
            <section className={styles.vacio}>
                <span className={styles.icono} aria-hidden="true">♡</span>
                <h1>Tu carrito está vacío</h1>
                <p>Explorá computadoras, componentes y accesorios para encontrar lo que necesitás.</p>
                <Link className={styles.boton} to="/productos">Ver productos →</Link>
            </section>
        );
    }

    return (
        <section aria-labelledby="titulo-carrito">
            <div className={styles.encabezado}>
                <div>
                    <p className={styles.etiqueta}>COMPUMARKET</p>
                    <h1 id="titulo-carrito">Tu carrito</h1>
                    <p>{getCartQuantity()} productos en tu carrito.</p>
                </div>
                <Link className={styles.enlace} to="/productos">← Seguir eligiendo</Link>
            </div>
            <div className={styles.contenedor}>
                <div className={styles.lista}>
                    {cart.map((producto) => (
                        <article className={styles.tarjeta} key={producto.id}>
                            <Link to={`/productos/${producto.id}`} className={styles.foto}>
                                <img src={producto.imagen} alt={producto.nombre} />
                            </Link>
                            <div className={styles.datos}>
                                <h2><Link to={`/productos/${producto.id}`}>{producto.nombre}</Link></h2>
                                <p className={styles.suave}>{moneda.format(producto.precio)} por unidad</p>
                                <div className={styles.cantidad} role="group" aria-label={`Cantidad de ${producto.nombre}`}>
                                    <button type="button" onClick={() => changeQuantity(producto.id, -1)} disabled={producto.quantity <= 1} aria-label={`Quitar una unidad de ${producto.nombre}`}>−</button>
                                    <span aria-live="polite">{producto.quantity}</span>
                                    <button type="button" onClick={() => changeQuantity(producto.id, 1)} disabled={producto.quantity >= producto.stock} aria-label={`Sumar una unidad de ${producto.nombre}`}>+</button>
                                </div>
                            </div>
                            <div className={styles.acciones}>
                                <p className={styles.subtotal}>{moneda.format(producto.precio * producto.quantity)}</p>
                                <button className={styles.eliminar} type="button" onClick={() => removeFromCart(producto.id)} aria-label={`Eliminar ${producto.nombre} del carrito`}>Eliminar</button>
                            </div>
                        </article>
                    ))}
                </div>
                <aside className={styles.resumen} aria-labelledby="titulo-resumen">
                    <h2 id="titulo-resumen">Resumen de compra</h2>
                    <div className={styles.linea}><span>Unidades</span><span>{getCartQuantity()}</span></div>
                    <div className={styles.total}><span>Total</span><strong>{moneda.format(getCartTotal())}</strong></div>
                    <button className={styles.vaciar} type="button" onClick={clearCart}>Vaciar carrito</button>
                </aside>
            </div>
        </section>
    );
};

export default Cart;
