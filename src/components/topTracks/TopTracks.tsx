import { useQuery } from "@tanstack/react-query";
import { fetchUserTopItems } from "../../services/api/user.ts";
import { fetchLibraryContains } from "../../services/api/library.ts";
import usePlayback from "../../hooks/usePlayback.ts";
import usePlaybackActions from "../../hooks/usePlaybackActions.ts";
import type { TimeRange } from "../../types";
import Track from "../track";
import styles from "./topTracks.module.css";

const TOP_COUNT = 10;

interface Props {
  timeRange: TimeRange;
}

const TopTracks = ({ timeRange }: Props) => {
  const { data: playbackData } = usePlayback();
  const { playTracks, pause } = usePlaybackActions();

  const { data: topTracks, isLoading } = useQuery({
    queryKey: ["user-top-tracks", timeRange, TOP_COUNT],
    queryFn: () => fetchUserTopItems("tracks", timeRange, TOP_COUNT),
  });

  const trackUris = topTracks?.items.map((track) => track.uri) ?? [];

  const { data: savedTracks } = useQuery({
    queryKey: ["track-save", trackUris],
    queryFn: () => fetchLibraryContains(trackUris),
    enabled: trackUris.length > 0,
  });

  // TODO: add skeleton while loading (create skeleton on track)

  if (isLoading || !topTracks) {
    return null;
  }

  const tracksList = topTracks.items.map((track, index) => ({
    ...track,
    is_saved: savedTracks?.[index] ?? false,
  }));

  const onPlay = (index: number) => {
    playTracks({
      uris: trackUris.slice(index),
    });
  };

  return (
    <div className={styles.top_tracks}>
      {tracksList.map((track, index) => (
        <Track
          key={track.id}
          num={index + 1}
          imageSrc={track.album.images[1]?.url}
          name={track.name}
          artists={track.artists}
          durationMs={track.duration_ms}
          isActive={playbackData?.item?.id === track.id}
          isSaved={track.is_saved}
          onPlay={() => onPlay(index)}
          onPause={pause}
        />
      ))}
    </div>
  );
};

export default TopTracks;
