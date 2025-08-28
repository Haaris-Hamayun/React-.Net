import React, { useState, useEffect, Fragment } from "react";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { Container, Row, Col } from "react-bootstrap";

const CRUD = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // ✅ Correct useState hooks
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [isActive, setIsActive] = useState(0);

  // this for edit
  const [editID, setID] = useState("");
  const [editname, setEditName] = useState("");
  const [editage, setEditAge] = useState("");
  const [editIsActive, setIsEditActive] = useState(0);

  const empdata = [
    { id: 1, name: "John Doe", age: 32, isActive: 1 },
    { id: 2, name: "Jane Smith", age: 28, isActive: 1 },
    { id: 3, name: "Peter Jones", age: 45, isActive: 0 },
  ];

  const [data, setData] = useState([]);

  useEffect(() => {
    setData(empdata);
  }, []); // ✅ fixed dependency

  const handleEdit = (id) => {
    const emp = data.find((e) => e.id === id);
    if (emp) {
      setID(emp.id);
      setEditName(emp.name);
      setEditAge(emp.age);
      setIsEditActive(emp.isActive);
    }
    handleShow();
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure to delete this employee?")) {
      setData(data.filter((emp) => emp.id !== id));
    }
  };

  const handleUpdate = () => {
    const updatedData = data.map((emp) =>
      emp.id === editID
        ? { ...emp, name: editname, age: editage, isActive: editIsActive }
        : emp
    );
    setData(updatedData);
    handleClose();
  };

  return (
    <Fragment>
      <Container>
        <Row>
          <Col>
            <input
              type="text"
              className="form-control"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Col>
          <Col>
            <input
              type="text"
              className="form-control"
              placeholder="Enter Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </Col>
          <Col>
            <input
              type="checkbox"
              checked={isActive === 1}
              onChange={(e) => setIsActive(e.target.checked ? 1 : 0)}
            />
            <label> IsActive </label>
          </Col>
          <Col>
            <Button className="btn btn-primary">Submit</Button>
          </Col>
        </Row>
      </Container>

      <br />

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Age</th>
            <th>isActive</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data && data.length > 0 ? (
            data.map((item, index) => {
              return (
                <tr key={index}>
                  <td>{index + 1} </td>
                  <td>{item.name}</td>
                  <td>{item.age}</td>
                  <td>{item.isActive}</td>
                  <td>
                    <Button
                      variant="warning"
                      size="sm"
                      onClick={() => handleEdit(item.id)}
                    >
                      Edit
                    </Button>{" "}
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                Loading...
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Modify / Update Employee</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Col>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Name"
                value={editname}
                onChange={(e) => setEditName(e.target.value)}
              />
            </Col>
            <Col>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Age"
                value={editage}
                onChange={(e) => setEditAge(e.target.value)}
              />
            </Col>
            <Col>
              <input
                type="checkbox"
                checked={editIsActive === 1}
                onChange={(e) => setIsEditActive(e.target.checked ? 1 : 0)}
              />
              <label> IsActive </label>
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleUpdate}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </Fragment>
  );
};

export default CRUD;
