export const getToken = () => sessionStorage.getItem("adminToken");

export const isAuthenticated = () => {
    const token = getToken();
    if (!token) return false;

    try {
        const payloadPart = token.split(".")[1];
        const payload = JSON.parse(atob(payloadPart.replace(/-/g, "+").replace(/_/g, "/")));
        return !payload.exp || payload.exp * 1000 > Date.now();
    } catch (error) {
        return false;
    }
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
        navigate("/admin-login", { replace: true, state: { expired: true } });
        return false;
    }
    return true;
};
