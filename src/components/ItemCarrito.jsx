function ItemCarrito({ item, onAumentar, onDisminuir, onEliminar }){
    return (
        <div className="item-carrito">
            <img 
                src={item.imagen} 
                alt={item.nombre}
                className="item-imagen"
            />
            <div className="item-contenido">
                <div className="item-fila-superior">
                    <div className="item-info">
                        <h4>{item.nombre}</h4>
                        <p>Q{item.precio.toFixed(2)}</p>
                    </div>
                    <div className="item-cantidad">
                        <button onClick={() => onDisminuir(item.id)}>-</button>
                        <span>{item.cantidad}</span>
                        <button onClick={() => onAumentar(item.id)}>+</button>
                    </div>
                    <p className="item-subtotal">Q{(item.precio * item.cantidad).toFixed(2)}</p>
                </div>
                <hr className="item-separador" />
                <div className="item-fila-inferior">
                    <button 
                        className="btn-eliminar"
                        onClick={() => onEliminar(item.id)}
                    >
                        Eliminar
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ItemCarrito