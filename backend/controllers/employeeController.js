const Employee = require("../models/employeeModel");

function validateEmployee(req, res) {
    const { name, email, department, salary } = req.body;

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        typeof department !== "string" ||
        !department.trim() ||
        salary === undefined ||
        salary === null ||
        salary === "" ||
        !Number.isFinite(Number(salary)) ||
        Number(salary) < 0
    ) {
        res.status(400).json({
            message: "Please provide valid employee details"
        });
        return false;
    }

    return true;
}

exports.getEmployees = (req, res) => {
    Employee.getAll((err, result) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        res.json(result);
    });
};

exports.getEmployee = (req, res) => {
    Employee.getById(req.params.id, (err, result) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        if (!result.length) {
            return res.status(404).json({ message: "Employee not found" });
        }

        res.json(result[0]);
    });
};

exports.addEmployee = (req, res) => {
    if (!validateEmployee(req, res)) return;

    Employee.create(req.body, (err, result) => {
        if (err) {
            if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    message: "Email already exists"
                });
            }

            return res.status(500).json({ message: err.message });
        }

        res.status(201).json({
            message: "Employee added successfully",
            id: result.insertId
        });
    });
};

exports.updateEmployee = (req, res) => {
    if (!validateEmployee(req, res)) return;

    Employee.update(req.params.id, req.body, (err, result) => {
        if (err) {
            if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    message: "Email already exists"
                });
            }

            return res.status(500).json({ message: err.message });
        }

        if (!result.affectedRows) {
            return res.status(404).json({ message: "Employee not found" });
        }

        res.json({ message: "Employee updated successfully" });
    });
};

exports.deleteEmployee = (req, res) => {
    Employee.delete(req.params.id, (err, result) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        if (!result.affectedRows) {
            return res.status(404).json({ message: "Employee not found" });
        }

        res.json({ message: "Employee deleted successfully" });
    });
};