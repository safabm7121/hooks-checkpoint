import React, { useState } from 'react'
import { Button, Form, Modal } from 'react-bootstrap'

const AddMovie = ({add}) => {
    // states
   const [show, setShow] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [rate, setRate] = useState(0);
    const [posterUrl, setPosterUrl] = useState("");
    const [trailer, setTrailer] = useState("");
  
    // handlers
    const handleTitle =(e) => {
      setTitle(e.target.value);
    }
    const handleDescription =(e) => {
      setDescription(e.target.value);
    }
    const handleRate =(e) => {
      setRate(e.target.value);
    }
    const handlePosterUrl =(e) => {
      setPosterUrl(e.target.value);
    }
    const handleTrailer =(e) => {
      setTrailer(e.target.value);
    }

  
  
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
  
    const handleAdd = () => {
    let newMovie = { title, description, rate, posterUrl, trailer };
      add (newMovie);
      handleClose();
    }


  return (
    /* Add Movie Modal */
    <div className="d-flex justify-content-center mt-4">
      <Button variant="dark" onClick={handleShow}>
        add movie
      </Button>
      {/* Modal */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>add new movie</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Title</Form.Label>
              <Form.Control
                onChange={handleTitle}
                type="text"
                placeholder="movie title"
                autoFocus
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label onChange={handleDescription}>description</Form.Label>
              <Form.Control as="textarea" rows={3} />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label onChange={handleRate}>rate</Form.Label>
              <Form.Control type="number" placeholder="5" autoFocus />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label onChange={handlePosterUrl}>posterUrl</Form.Label>
              <Form.Control
                type="text"
                placeholder="http://google.com/movie.png"
              />

              <Form.Label onChange={handleTrailer}>trailerurl</Form.Label>
              <Form.Control
                type="link"
                placeholder="https://www.youtube.com/movietrailer/link"
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="dark" onClick={handleAdd}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default AddMovie