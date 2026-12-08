
import { useParams } from "react-router";

const Player = () => {
  const { playerId } = useParams();

  if (!playerId) {
    return <div className="w-full h-screen bg-black text-white flex items-center justify-center">
      Movie not found.
    </div>;
  }

  const movieURL = `https://vidsrc.sh/embed/movie/${encodeURIComponent(playerId)}`;

  return (
    <div className="w-full h-screen bg-black">
      <iframe
        className="w-full h-screen"
        allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        referrerPolicy="no-referrer"
        src={movieURL}
        title="Movie Player"
      />
    </div>
  );
};

export default Player;
