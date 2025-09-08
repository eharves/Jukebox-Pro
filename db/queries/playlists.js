import db from "#db/client";

export async function createPlaylist(name, description, userId) {
  const result = await db.query(
    `INSERT INTO playlists (name, description, user_id)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [name, description, userId]
  );
  return result.rows[0];
}

export async function getPlaylistsByUser(userId) {
  const result = await db.query(
    `SELECT * FROM playlists WHERE user_id = $1`,
    [userId]
  );
  return result.rows;
}

export async function getPlaylistById(id) {
  const result = await db.query(
    `SELECT * FROM playlists WHERE id = $1`,
    [id]
  );
  return result.rows[0];
}
