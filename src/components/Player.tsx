
import { useParams } from "react-router";

const Player = () => {
  const { playerId } = useParams();

  if (!playerId) {
    return (
      <div className="w-full h-screen bg-black text-white flex items-center justify-center">
        Movie not found.
      </div>
    );
  }

  const movieURL = `https://vidsrc.sh/embed/movie/${encodeURIComponent(playerId)}`;

  return (
    <div className="w-full h-screen bg-black overflow-hidden">
      <iframe
        className="w-full h-full"
        src={movieURL}
        title="Movie Player"
        allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-presentation allow-forms"
      />
    </div>
  );
};

export default Player;
