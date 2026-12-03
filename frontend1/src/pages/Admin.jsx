
function Admin() {
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/";
    };

    return (
        <div className="dashboard admin-dashboard">
            <div className="dashboard-card">
                <h1>Admin Dashboard</h1>
                <p>This is admin page.</p>
                <button onClick={handleLogout}>Logout</button>
            </div>
        </div>
    );
}

export default Admin;
