
export const getToken = () => sessionStorage.getItem("adminToken");

export const isAuthenticated = () => {
    return !!getToken();
};

export const clearAuth = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminName");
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
