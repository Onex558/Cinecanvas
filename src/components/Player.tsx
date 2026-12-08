
import { useSearchParams } from "react-router";

const Player = () => {
  const [searchParams] = useSearchParams();

  const id = searchParams.get("id");
  const type = searchParams.get("type") || "movie";

  if (!id || !["movie", "tv"].includes(type)) {
    return (
      <div className="h-screen bg-black text-white flex items-center justify-center">
        Invalid movie or show ID.
      </div>
    );
  }

  const movieURL = `https://cinecub.stream/?id=${encodeURIComponent(id)}&type=${type}`;

  return (
    <div className="w-full h-screen bg-black">
      <iframe
        src={movieURL}
        title="Sxhub Player"
        className="w-full h-full"
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

export default Player;
