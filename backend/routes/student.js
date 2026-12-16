const express = require("express");
const { getRandomId } = require("../utils/random_id");

const router = express.Router();

let students = [];

router.get("/", (req, res) => {
  try {
    res.json(students);
  } catch (error) {
    console.error(error);
  }
});

router.post("/", (req, res) => {
  try {
    const { name, age, marks } = req.body;
    const rId = getRandomId() + students.length + getRandomId();
    students.push({ id: rId, name, age, marks });
    res.json({ message: "added", id: rId });
  } catch (error) {
    console.error(error);
  }
});

router.patch("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;

    const studentIdx = students.findIndex((s) => s.id == id);
    if (studentIdx == -1) {
      res.status(404);
      return res.json({ message: "does-not-exist" });
    }

    if (data.name) students[studentIdx].name = data.name;
    if (data.age) students[studentIdx].age = data.age;
    if (data.marks) students[studentIdx].marks = data.marks;

    console.log(students[studentIdx], data);
    res.json({ message: "updated", id });
  } catch (error) {
    console.error(error);
  }
});

router.delete("/:id", (req, res) => {
  try {
    const { id } = req.params;

    const studentIdx = students.findIndex((s) => s.id == id);
    if (studentIdx == -1) {
      res.status(404);
      return res.json({ message: "does-not-exist" });
    }

    students = students.filter((_, idx) => idx != studentIdx);

    res.json({ message: "deleted", id });
  } catch (error) {
    console.error(error);
  }
});

module.exports = router;
