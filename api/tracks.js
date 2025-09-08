import express from "express";
import { getTracks, getTrackById, getPlaylistsByTrackId } from "#db/queries/tracks";
import requireUser from "./middleware/requireUser.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const tracks = await getTracks();
  res.send(tracks);
});

router.get("/:id", async (req, res) => {
  const track = await getTrackById(req.params.id);
  if (!track) return res.status(404).send("Track not found.");
  res.send(track);
});

router.get("/:id/playlists", requireUser, async (req, res) => {
  const playlists = await getPlaylistsByTrackId(req.params.id, req.user.id);
  res.send(playlists);
});

export default router;
