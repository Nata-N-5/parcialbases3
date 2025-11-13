const express = require("express");
const SqlService = require("../../services/sqlService");

const router = express.Router();


// ========== POST entry to table ==========

/////////////////////////////ASIS ////////////////////
//POST user
router.post('/post-user', async (req, res) => { 
  const {professorId, name, email, category, state } = req.body;  
  if (!professorId || !name || !email|| !category || !state) {
    return res.status(400).send("Missing fields."); 
  }

  const db = new SqlService();
  //const tableName = "test_table" 
  try { 
    await db.connectToDb(); 
    await db.query(
      `INSERT INTO professor (professorId, name, email, category, state) VALUES (?, ?, ?, ?, ?)`, 
      [professorId, name, email, category, state ]
    );
    res.status(200).send("Entry created");
  } catch (err) { 
    console.error("SQL error:", err);
    res.status(500).send("Error creating entry.");
  } finally { 
    await db.closeConnection();
  }
});


///GET ALL USER
router.get('/get-all-user', async (req, res) => { 
  const db = new SqlService(); 
  //const tableName = "test_table"
  try {
    await db.connectToDb();
    const data = await db.query(`SELECT * FROM professor`); 
    res.status(200).json(data); 
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error fetching data.");
  } finally {
    await db.closeConnection(); 
  }
});

//GET ONE USER
router.get('/get-one-user/:professorId', async (req, res) => { 
  const db = new SqlService();
  //const tableName = "test_table"
  try {
    await db.connectToDb();
    const result = await db.query(
      `SELECT * FROM professor WHERE professorId = ? `,
      [req.params.professorId] 
    );
    await db.closeConnection();

    if (result.length === 0) {
      res.status(404).send("Entry not found.");
    } else {
      res.status(200).json(result[0]);
    }
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error retrieving info.");
  }
});

module.exports = router;