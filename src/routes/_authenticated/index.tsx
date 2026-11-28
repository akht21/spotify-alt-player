import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import PlaylistsCards from "../../components/playlistsCards";
import TopTracks from "../../components/topTracks";
import styles from "./index.module.css";

export const Route = createFileRoute("/_authenticated/")({
  component: Index,
});

function Index() {
  const [timeRange, setTimeRange] = useState<"long_term" | "medium_term" | "short_term">(
    "short_term",
  );

  return (
    <>
      <section className={styles.section}>
        <h1 className={styles.section_header}>Your stuff</h1>
        <PlaylistsCards />
      </section>
      <section className={`${styles.section} ${styles.section_split}`}>
        <div>
          <div className={styles.section_header_wrapper}>
            <h1 className={styles.section_header}>Top tracks</h1>
            <div className={styles.top_track_time_range}>
              <button
                className={`${timeRange === "long_term" && styles.active} ${styles.top_track_time_range_item}`}
                onClick={() => setTimeRange("long_term")}
              >
                1 year
              </button>
              /
              <button
                className={`${timeRange === "medium_term" && styles.active} ${styles.top_track_time_range_item}`}
                onClick={() => setTimeRange("medium_term")}
              >
                6 month
              </button>
              /
              <button
                className={`${timeRange === "short_term" && styles.active} ${styles.top_track_time_range_item}`}
                onClick={() => setTimeRange("short_term")}
              >
                4 weeks
              </button>
            </div>
          </div>
          <div className={styles.top_tracks_wrapper}>
            <TopTracks timeRange={timeRange} />
          </div>
        </div>
        <div>
          <h1 className={styles.section_header}>Top artists</h1>
        </div>
      </section>
    </>
  );
}
