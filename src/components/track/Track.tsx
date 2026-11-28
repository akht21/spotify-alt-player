import styles from "./track.module.css";
import type { Artist } from "../../types";
import PlayingAnimation from "../icons/playingAnimation";
import pauseIcon from "../../assets/icons/pause_alt.svg";
import playIcon from "../../assets/icons/play_alt.svg";
import SaveMarkerIcon from "../icons/saveMarkerIcon";
import plusIcon from "../../assets/icons/plus_circle.svg";

interface Props {
  num: number;
  name: string;
  imageSrc: string;
  artists: Artist[];
  durationMs: number;
  isActive: boolean;
  isSaved: boolean;
  onPlay: () => void;
  onPause: () => void;
}

const Track = ({
  num,
  name,
  imageSrc,
  artists,
  durationMs,
  isActive,
  isSaved,
  onPlay,
  onPause,
}: Props) => {
  // TODO: fix on save / remove
  const onSaveRemove = () => {};

  const durationMin = Math.floor(durationMs / 60000);
  const durationSec = Math.floor((durationMs % 60000) / 1000);

  return (
    <div className={styles.track}>
      <div className={styles.section}>
        <div className={styles.number_wrapper}>
          {isActive ? (
            <>
              <span className={styles.number}>
                <PlayingAnimation />
              </span>
              <button className={styles.play} onClick={onPause}>
                <img className={styles.play_icon} src={pauseIcon} alt="" />
              </button>
            </>
          ) : (
            <>
              <span className={styles.number}>{num}</span>
              <button className={styles.play} onClick={onPlay}>
                <img className={styles.play_icon} src={playIcon} alt="" />
              </button>
            </>
          )}
        </div>
        <img className={styles.image} src={imageSrc} alt="" />
        <div className={styles.info}>
          <span className={`${isActive && styles.name_active} ${styles.name}`}>{name}</span>
          <span className={styles.artists_list}>
            {artists.map((artist, index) => (
              <span className={styles.artist} key={artist.id}>
                {artist.name}
                {index < artists.length - 1 && ", "}
              </span>
            ))}
          </span>
        </div>
      </div>
      <div className={styles.section}>
        <button className={styles.save_button} onClick={onSaveRemove}>
          {isSaved ? (
            <SaveMarkerIcon height="1.3rem" width="1.3rem" />
          ) : (
            <img src={plusIcon} alt="" className={styles.save_image} />
          )}
        </button>
        <span
          className={styles.duration}
        >{`${durationMin} : ${String(durationSec).padStart(2, "0")}`}</span>
      </div>
    </div>
  );
};

export default Track;
