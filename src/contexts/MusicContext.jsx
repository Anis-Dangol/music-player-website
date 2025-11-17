import { createContext, useContext, useEffect, useState } from "react";

export const MusicContext = createContext();

const songs = [
  {
    id: 1,
    title: "A COLD PLAY",
    artist: "The Kid Laroi",
    url: "/public/songs/A COLD PLAY.m4a",
    duration: "2:59",
  },
  {
    id: 2,
    title: "Sailor Song (Lyrics)",
    artist: "Gigi Perez",
    url: "/public/songs/Gigi Perez - Sailor Song (Lyrics).m4a",
    duration: "3:29",
  },
  {
    id: 3,
    title: "EYES CLOSED (OFFICIAL MV)",
    artist: "JISOO X ZAYN",
    url: "/public/songs/JISOO X ZAYN - EYES CLOSED (OFFICIAL MV).m4a",
    duration: "3:11",
  },
  {
    id: 4,
    title: "Love U Like That [Official Video]",
    artist: "Lauv",
    url: "/public/songs/Lauv - Love U Like That [Official Video].m4a",
    duration: "3:32",
  },
  {
    id: 5,
    title: "On My Mind (Lyrics)",
    artist: "Maximillian",
    url: "/public/songs/Maximillian - On My Mind (Lyrics).m4a",
    duration: "2:54",
  },
  {
    id: 6,
    title: "Drive Me Crazy (Visualizer)",
    artist: "Myles Lloyd",
    url: "/public/songs/Myles Lloyd - Drive Me Crazy (Visualizer).m4a",
    duration: "2:42",
  },
  {
    id: 7,
    title: "Teenage Dream (Lyric Video)",
    artist: "Stephen Dawes",
    url: "/public/songs/Stephen Dawes - Teenage Dream (Lyric Video).m4a",
    duration: "3:00",
  },
  {
    id: 8,
    title: "whoa (mind in awe) (Audio)",
    artist: "XXXTENTACION",
    url: "/public/songs/XXXTENTACION - whoa (mind in awe) (Audio).m4a",
    duration: "2:37",
  },
];

export const MusicProvider = ({ children }) => {
  const [allSongs, setAllSongs] = useState(songs);
  const [currentTrack, setCurrentTrack] = useState(songs[0]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [playlists, setPlaylists] = useState([]);

  useEffect(() => {
    const savedPlaylists = localStorage.getItem("musicPlayerPlaylists");
    if (savedPlaylists) {
      const playlists = JSON.parse(savedPlaylists);
      setPlaylists(playlists);
    }
  }, []);

  useEffect(() => {
    if (playlists.length > 0) {
      localStorage.setItem("musicPlayerPlaylists", JSON.stringify(playlists));
    } else {
      localStorage.removeItem("musicPlayerPlaylists");
    }
  }, [playlists]);

  const handlePlaySong = (song, index) => {
    setCurrentTrack(song);
    setCurrentTrackIndex(index);
    setIsPlaying(false);
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => {
      const nextIndex = (prev + 1) % allSongs.length;
      setCurrentTrack(allSongs[nextIndex]);
      return nextIndex;
    });
    setIsPlaying(false);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => {
      const nextIndex = prev === 0 ? allSongs.length - 1 : prev - 1;
      setCurrentTrack(allSongs[nextIndex]);
      return nextIndex;
    });
    setIsPlaying(false);
  };

  const formatTime = (time) => {
    if (isNaN(time) || time === undefined) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const createPlaylist = (name) => {
    const newPlaylist = {
      id: Date.now(),
      name,
      songs: [],
    };

    setPlaylists((prev) => [...prev, newPlaylist]);
  };

  const deletePlaylist = (playlistId) => {
    setPlaylists((prev) =>
      prev.filter((playlist) => playlist.id !== playlistId)
    );
  };

  const addSongToPlaylist = (playlistId, song) => {
    setPlaylists((prev) =>
      prev.map((playlist) => {
        if (playlist.id === playlistId) {
          return { ...playlist, songs: [...playlist.songs, song] };
        } else {
          return playlist;
        }
      })
    );
  };

  const play = () => setIsPlaying(true);
  const pause = () => setIsPlaying(false);

  return (
    <MusicContext.Provider
      value={{
        allSongs,
        handlePlaySong,
        currentTrackIndex,
        currentTrack,
        setCurrentTrack,
        currentTime,
        setCurrentTime,
        formatTime,
        duration,
        setDuration,
        nextTrack,
        prevTrack,
        play,
        pause,
        isPlaying,
        volume,
        setVolume,
        createPlaylist,
        playlists,
        addSongToPlaylist,
        deletePlaylist,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const contextValue = useContext(MusicContext);
  if (!contextValue) {
    throw new Error("useMusic must be used inside of MusicProvider");
  }

  return contextValue;
};
