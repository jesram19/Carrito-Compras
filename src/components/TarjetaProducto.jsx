function TarjetaProducto({ producto, onAgregar }){
    return (
        <div className="tarjeta">
            <img 
                src={producto.imagen} 
                alt={producto.nombre} 
                className="tarjeta-imagen"
            />
            <div className="tarjeta-info">
                <span className="tarjeta-categoria">{producto.categoria}</span>
                <h3 className="tarjeta-nombre">{producto.nombre}</h3>
                <p className="tarjeta-precio">Q. {producto.precio.toFixed(2)}</p>
                <button 
                    className="btn-agregar"
                    onClick={() => onAgregar(producto)}
                >
                    Agregar al carrito
                </button>
            </div>
        </div>
    )
}

export default TarjetaProducto
