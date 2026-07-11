import useAuth from '../hook/useAuth'
import Button from '../components/Button'
function DashboardPage() {
    const { logout } = useAuth();
    return (
        <div className="card-body items-center text-center">
                    <h1 className="card-title text-2xl">Dashboard</h1>
                    <p className="py-4">Bienvenido, has iniciado sesion correctamente.</p>
                    <div className="card-actions">
                        <Button variant="error" onClick={logout}>
                            Cerrar sesion
                        </Button>
                    </div>
                </div>
    )
}

export default DashboardPage;
