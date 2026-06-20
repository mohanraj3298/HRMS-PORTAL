export const notFound = (res) => (entity) => {
    if (entity) {
        return entity;
    }
    res.status(404).end();
    return null;
};

export const notFoundError = (reject, message) => {
    return reject({
        status: 404,
        message: message,
    });
};

export const success = (res, status) => (entity) => {
    if (entity) {
        res.status(status || 200).json(entity);
    }
    return null;
};

export const globalErrorHandler = (err, req, res, next) =>
    res.status(err.status || 500).json({
        error: {
            message: err.message || "Internal Server Error",
        },
    });
