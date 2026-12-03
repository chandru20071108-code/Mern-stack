
function User() {
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/";
    };

    return (
        <div className="dashboard user-dashboard">
            <div className="dashboard-card">
                <h1>User Dashboard</h1>
                <p>This is user page.</p>
                <button onClick={handleLogout}>Logout</button>
            </div>
        </div>
    );
}

export default User;
