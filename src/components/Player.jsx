import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import React from 'react';
import placeholder from '../images/placeholder.svg';

const Player = ({ py }) => {
  // ensure py exists
  const defaults = {
    name: 'Nom inconnu',
    team: 'EST',
    nationality: 'N/A',
    jerseyNumber: '—',
    age: '—',
    image: placeholder,
  };

  // merge defaults with provided py without renaming keys
  const safePy = Object.assign({}, defaults, py || {});

  // render using the same attribute names (name, team, nationality, jerseyNumber, age, image)
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img
        variant="top"
        src={safePy.image}
        alt={safePy.name}
        onError={(e) => {
          if (e && e.target) e.target.src = placeholder;
        }}
      />
      <Card.Body>
        <Card.Title>{safePy.name}</Card.Title>
        <Card.Text>
          {safePy.team} <br />
          {safePy.nationality} <br />
          {safePy.jerseyNumber} <br />
          {safePy.age} <br />
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Player;