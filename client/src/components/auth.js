
export const getToken = () => {
    return {
        name: sessionStorage.getItem("adminName"),
        password: sessionStorage.getItem("adminPassword")
    };
};

export const isAuthenticated = () => {
    return !!(
        sessionStorage.getItem("adminName") &&
        sessionStorage.getItem("adminPassword")
    );
};

export const clearAuth = () => {
    sessionStorage.removeItem("adminName");
    sessionStorage.removeItem("adminPassword");
};

export const logout = (navigate) => {
    clearAuth();
    navigate("/admin-login", { replace: true });
};

export const handleAuthResponse = (response, navigate) => {
    if (response.status === 401 || response.status === 403) {
        clearAuth();

        navigate("/admin-login", {
            replace: true,
            state: { expired: true }
        });

        return false;
    }

    return true;
};
