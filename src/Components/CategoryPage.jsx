import React, { useEffect, useState } from "react";

import { Col, Container, Form, Row, Button, Table } from "react-bootstrap";

const CategoryPage = (props) => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ title: "", imageUrl: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchCategories = async () => {
    try {
      const res = await fetch(
        "https://days-test-project-default-rtdb.firebaseio.com/categories.json"
      );
      const data = await res.json();
      const loadedCategories = Object.entries(data).map(([id, category]) => ({
        id,
        ...category,
      }));
      setCategories(loadedCategories);
      props.send(loadedCategories);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await fetch(
          `https://days-test-project-default-rtdb.firebaseio.com/categories/${editingId}.json`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(form),
          }
        );
      } else {
        const data = await fetch(
          "https://days-test-project-default-rtdb.firebaseio.com/categories.json",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(form),
          }
        );
        const response = await data.json();
      }

      setForm({ title: "", imageUrl: "" });
      setEditingId(null);
      fetchCategories();
    } catch (error) {
      console.error("Error saving category:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(
        `https://days-test-project-default-rtdb.firebaseio.com/categories/${id}.json`,
        {
          method: "DELETE",
        }
      );
      fetchCategories();
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  const handleEdit = (category) => {
    setForm({ title: category.title, imageUrl: category.imageUrl });
    setEditingId(category.id);
  };

  return (
    <Container className="mt-4">
      <h3 className="mb-3">Category Management</h3>

      <Form onSubmit={handleSubmit}>
        <Row className="align-items-end">
          <Col md={4}>
            <Form.Group controlId="categoryTitle">
              <Form.Label>Category Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                placeholder="Enter title"
                value={form.title}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col md={5}>
            <Form.Group controlId="categoryImage">
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                type="text"
                name="imageUrl"
                value={form.imageUrl}
                onChange={handleChange}
                placeholder="Enter image URL"
                required
              />
            </Form.Group>
          </Col>

          <Col md={3}>
            <Button type="submit" variant="primary" className="w-100">
              {editingId ? "Update" : "Add"} Category
            </Button>
          </Col>
        </Row>
      </Form>
      <Table striped bordered hover className="mt-4">
        <thead>
          <tr>
            <th>Titile</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => (
            <tr key={cat.id}>
              <td>{cat.title}</td>
              <td>
                <img
                  src={cat.imageUrl?.trim() || "https://via.placeholder.com/50"}
                  alt={cat.title}
                  style={{ width: "50px", height: "50px", objectFit: "cover" }}
                />
              </td>
              <td>
                <Button
                  variant="success"
                  size="sm"
                  onClick={() => handleEdit(cat)}
                  className="me-2"
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(cat.id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default CategoryPage;
