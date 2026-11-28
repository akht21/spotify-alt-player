import type { Artist, TimeRange, Track } from "../../types";
import type { UserProfile, UserTopItems } from "../../types/user";
import { spotifyFetch } from "./spotifyFetch";

export function fetchUserProfile() {
  return spotifyFetch<UserProfile>("/me");
}

export function fetchUserTopItems(
  type: "artists",
  time_range?: TimeRange,
  limit?: number,
): Promise<UserTopItems<Artist>>;

export function fetchUserTopItems(
  type: "tracks",
  time_range?: TimeRange,
  limit?: number,
): Promise<UserTopItems<Track>>;

export function fetchUserTopItems(
  type: "artists" | "tracks",
  time_range: TimeRange = "short_term",
  limit = 20,
) {
  return spotifyFetch<UserTopItems<Artist | Track>>(
    `/me/top/${type}?time_range=${time_range}&limit=${limit}`,
  );
}
