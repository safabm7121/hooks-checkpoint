import React from 'react'
import { Button, Card } from 'react-bootstrap';
import ReactStars from 'react-stars';

const movieCard = ({movie}) => {
  // card
  return (
    <div>

      <Card
        style={{
          width: "18rem",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        
        <Card.Img
          style={{ height: "300px", objectFit: "cover" }}
          variant="top"
          src={movie.posterUrl}
        />
        <Card.Body
          style={{ flex: "1", display: "flex", flexDirection: "column" }}
        >
          <Card.Title>{movie.title}</Card.Title>
          <Card.Text
            style={{ flex: "1", overflow: "hidden", textOverflow: "ellipsis" }}
          >
            {movie.description}
          </Card.Text>
          <Card.Text>{movie.rate}</Card.Text>
          <ReactStars
            count={5}
            value={movie.rate}
            edit={false}  
            half={true}
            size={24}
            color2={'#ffd700'} />
          <a href={movie.trailer} target="_blank" rel="noopener noreferrer">
            <Button variant="dark">Watch trailer</Button>
          </a>
        </Card.Body>
      </Card>
    </div>
  );
}

export default movieCard