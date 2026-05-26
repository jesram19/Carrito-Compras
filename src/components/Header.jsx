function Header({ totalItems }){
    return (
        <header className="header">
            <h1>DeTodito</h1>
            <div className="carrito-contador">
                <span>🛒 Carrito</span>
                {totalItems > 0 && (
                    <span className="badge">{totalItems}</span>
                )}
            </div>
        </header>
    )
}

export default Header