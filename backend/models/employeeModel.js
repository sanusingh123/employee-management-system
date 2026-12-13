const db = require("../config/db");

exports.getAll = (callback) => {
    db.query("SELECT * FROM employees ORDER BY id DESC", callback);
};

exports.getById = (id, callback) => {
    db.query(
        "SELECT * FROM employees WHERE id = ?",
        [id],
        callback
    );
};

exports.create = (data, callback) => {
    const sql = `
        INSERT INTO employees
        (name, email, phone, department, salary)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        data.name,
        data.email,
        data.phone || null,
        data.department,
        data.salary
    ], callback);
};

exports.update = (id, data, callback) => {
    const sql = `
        UPDATE employees
        SET name=?, email=?, phone=?, department=?, salary=?
        WHERE id=?
    `;

    db.query(sql, [
        data.name,
        data.email,
        data.phone || null,
        data.department,
        data.salary,
        id
    ], callback);
};

exports.delete = (id, callback) => {
    db.query(
        "DELETE FROM employees WHERE id = ?",
        [id],
        callback
    );
};