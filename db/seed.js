import db from "#db/client";
import { faker } from "@faker-js/faker";
import { createUser } from "#db/queries/users";
import { createPlaylist } from "#db/queries/playlists";
import { createTrack } from "#db/queries/tracks";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const user = await createUser("testuser", "password123");
  for (let i = 0; i < 5; i++) {
    const playlist = await createPlaylist(
      faker.music.songName(),
      faker.lorem.sentence(),
      user.id
    );

    for (let j = 0; j < 5; j++) {
      const track = await createTrack(
        faker.music.songName(),
        faker.number.int({ min: 60000, max: 300000 })
      );
      await createPlaylistTrack(playlist.id, track.id);
    }
  }
}
