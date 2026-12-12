const DEV_ORIGINS = ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"];

// The browser addresses allowed to call this API with cookies. Production must set them explicitly.
export const getAllowedOrigins = () => {
    const configured = [process.env.FRONTEND_URL, process.env.ADMIN_URL, process.env.MERCHANT_URL].filter(Boolean);
    if (configured.length > 0) return configured;
    if (process.env.NODE_ENV === "production") {
        throw new Error("FRONTEND_URL and ADMIN_URL must be set in production");
    }
    return DEV_ORIGINS;
};
