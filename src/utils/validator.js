// src/utils/validator.js

function registerValidator(data) {
    let errors = [];

    // name
    if (!data.name) {
        errors.push("Name is required");
    } else if (typeof data.name !== "string") {
        errors.push("Name must be string");
    } else if (data.name.trim().length < 3) {
        errors.push("Name must be at least 3 characters");
    }

    // email
    if (!data.email) {
        errors.push("Email is required");
    } else if (typeof data.email !== "string") {
        errors.push("Email must be string");
    } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            errors.push("Email format is invalid");
        }
    }

    // password
    if (!data.password) {
        errors.push("Password is required");
    } else if (typeof data.password !== "string") {
        errors.push("Password must be string");
    } else if (data.password.length < 6) {
        errors.push("Password must be at least 6 characters");
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

function loginValidator(data) {
    let errors = [];

    // email
    if (!data.email) {
        errors.push("Email is required");
    }

    // password
    if (!data.password) {
        errors.push("Password is required");
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

module.exports = {
    registerValidator,
    loginValidator
};
