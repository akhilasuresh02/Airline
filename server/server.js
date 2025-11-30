import express from 'express';
import dbPromise from './db.js';
import cors from 'cors';

(async () => {
  const connection = await dbPromise;

  const app = express();
  app.use(express.json());
  app.use(cors());

  // -----------------------------------------
  // GET ALL FLIGHTS
  // -----------------------------------------
  app.get('/flights', (req, res) => {
    connection.query('SELECT * FROM flights', (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      res.json(results); // send array directly
    });
  });

  // -----------------------------------------
  // GET ALL PASSENGERS
  // -----------------------------------------
  app.get('/passengers', (req, res) => {
    connection.query('SELECT * FROM passengers', (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      res.json(results);
    });
  });

  // -----------------------------------------
  // BOOK FLIGHT
  // -----------------------------------------
  app.post('/book', (req, res) => {
    const { flight_id, passenger_id } = req.body;

    connection.beginTransaction(err => {
      if (err) return res.status(500).json({ error: 'Transaction start failed' });

      const insertBooking =
        'INSERT INTO bookings (flight_id, passenger_id, booking_date) VALUES (?, ?, NOW())';

      connection.query(insertBooking, [flight_id, passenger_id], (err) => {
        if (err)
          return connection.rollback(() =>
            res.status(500).json({ error: 'Failed to insert booking' })
          );

        const updateSeats = 'UPDATE flights SET seats = seats - 1 WHERE id = ? AND seats > 0';

        connection.query(updateSeats, [flight_id], (err, result) => {
          if (err || result.affectedRows === 0)
            return connection.rollback(() =>
              res.status(500).json({ error: 'Failed to update seats' })
            );

          connection.commit(err => {
            if (err)
              return connection.rollback(() =>
                res.status(500).json({ error: 'Commit failed' })
              );

            res.json({ message: 'Booking successful' });
          });
        });
      });
    });
  });

  // -----------------------------------------
  // INSERT FLIGHT
  // -----------------------------------------
  app.post('/flights', (req, res) => {
    const { flight_number, destination, departure_time, seats } = req.body;

    if (!flight_number || !destination || !departure_time || !seats) {
      return res.status(400).json({ error: 'Missing fields' });
    }

    connection.query(
      'INSERT INTO flights (flight_number, destination, departure_time, seats) VALUES (?, ?, ?, ?)',
      [flight_number, destination, departure_time, seats],
      (err, results) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        res.status(201).json({ id: results.insertId, message: 'Flight created' });
      }
    );
  });

  // -----------------------------------------
  // UPDATE FLIGHT
  // -----------------------------------------
  app.put('/flights/:id', (req, res) => {
    const { destination } = req.body;
    const { id } = req.params;

    connection.query(
      'UPDATE flights SET destination = ? WHERE id = ?',
      [destination, id],
      (err, results) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        if (results.affectedRows === 0)
          return res.status(404).json({ error: 'Flight not found' });
        res.json({ message: 'Flight updated' });
      }
    );
  });

  // -----------------------------------------
  // DELETE FLIGHT
  // -----------------------------------------
  app.delete('/flights/:id', (req, res) => {
    const { id } = req.params;

    connection.query('DELETE FROM flights WHERE id = ?', [id], (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      if (results.affectedRows === 0)
        return res.status(404).json({ error: 'Flight not found' });
      res.json({ message: 'Flight deleted' });
    });
  });

  app.listen(3000, () => console.log('Server running on http://localhost:3000'));
})();
