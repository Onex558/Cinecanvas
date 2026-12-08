
import { useParams } from "react-router";

const Player = () => {
  const { playerId } = useParams();

  const movieURL = `https://vidsrc.sh/embed/movie/${encodeURIComponent(playerId)}`;

  return (
    <div className="w-full h-screen bg-black relative overflow-hidden">

      {/* Player */}
      <iframe
        className="w-full h-full"
        allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-presentation allow-forms"
        src={movieURL}
        title="Movie Player"
      />

    </div>
  );
};

export default Player;
