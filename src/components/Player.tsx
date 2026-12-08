
import { useParams } from "react-router";

const Player = () => {
  const { playerId } = useParams();

  if (!playerId) {
    return (
      <div className="h-screen bg-black text-white flex items-center justify-center">
        Movie not found.
      </div>
    );
  }

  const movieURL = `https://vidsrc.sh/embed/movie/${encodeURIComponent(playerId)}`;

  return (
    <div className="w-full min-h-screen bg-[#05050a] text-white">

      {/* Adblock Notice */}
      <div className="flex items-center gap-3 px-4 py-3 bg-[#11111c] border-b border-[#8b6cff]/30">
        <div className="text-xl">🛡️</div>

        <div className="flex-1">
          <p className="text-sm font-semibold">
            Better viewing experience
          </p>
          <p className="text-xs text-gray-400">
            We recommend using an ad blocker for the best experience.
          </p>
        </div>
      </div>

      {/* Movie Player */}
      <div className="w-full h-[calc(100vh-65px)] bg-black">
        <iframe
          src={movieURL}
          title="Sxhub Movie Player"
          className="w-full h-full border-0"
          allow="autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="no-referrer"
        />
      </div>

    </div>
  );
};

export default Player;
