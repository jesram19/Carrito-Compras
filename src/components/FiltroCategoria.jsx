const categorias = ["Todas", "Ropa", "Electrodomésticos", "Electrónica", "Mueblería", "Música", "Games"]

function FiltroCategoria({ categoria, setCategoria }){
    return (
        <div className="filtros">
            {categorias.map((cat) => (
                <button
                    key={cat}
                    className={categoria === cat ? "filtro-activo" : "filtro"}
                    onClick={() => setCategoria(cat)}
                >
                    {cat}
                </button>
            ))}
        </div>
    )
}

export default FiltroCategoria