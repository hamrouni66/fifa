    import React from 'react'
    import Players from '../Players';
    import Player from './Player';
    const ListPlayer = () => {
      // group players into rows of 4 for display
      const rows = [];
      for (let i = 0; i < Players.length; i += 4) {
        rows.push(Players.slice(i, i + 4));
      }

      return (
        <div>
          <h1>Liste des Joueurs</h1>
          {rows.map((row, rIndex) => (
            <div key={rIndex} style={{ display: 'flex',justifyContent:"space-around", gap: '12px', marginBottom: '16px' }}>
              {row.map((py, idx) => (
                <Player key={rIndex * 4 + idx} py={py} />
              ))}
            </div>
          ))}
        </div>
      )
    }

    export default ListPlayer