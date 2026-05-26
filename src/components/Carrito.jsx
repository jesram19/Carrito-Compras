import ItemCarrito from "./ItemCarrito"

// El impuesto lo definimos como constante — en Guatemala el IVA es 12%
const IMPUESTO = 0.12

function Carrito({ carrito, onAumentar, onDisminuir, onEliminar }){

    // Sumamos precio * cantidad de cada item
    const subtotal = carrito.reduce(
        (acc, item) => acc + item.precio * item.cantidad, 0
    )
    const impuestos = subtotal * IMPUESTO
    const total = subtotal + impuestos

    return (
        <div className="carrito">
            <h2>🛒 Mi Carrito</h2>

            {carrito.length === 0 ? (
                <p className="carrito-vacio">Tu carrito está vacío</p>
            ) : (
                <>
                    <div className="items-carrito">
                        {carrito.map((item) => (
                            <ItemCarrito
                                key={item.id}
                                item={item}
                                onAumentar={onAumentar}
                                onDisminuir={onDisminuir}
                                onEliminar={onEliminar}
                            />
                        ))}
                    </div>

                    <div className="resumen">
                        <div className="resumen-fila">
                            <span>Subtotal:</span>
                            <span>Q. {subtotal.toFixed(2)}</span>
                        </div>
                        <div className="resumen-fila">
                            <span>Impuestos (12%):</span>
                            <span>Q. {impuestos.toFixed(2)}</span>
                        </div>
                        <div className="resumen-fila total">
                            <span>Total:</span>
                            <span>Q. {total.toFixed(2)}</span>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

export default Carrito