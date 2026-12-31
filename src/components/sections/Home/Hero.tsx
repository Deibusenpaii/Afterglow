"use client";

import { tmdb } from "@/api/tmdb-client";
import { useExtractColors } from "@/hooks/useExtractColors";
import { getImageUrl, mutateMovieTitle } from "@/utils/movies";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Movie } from "tmdb-ts/dist/types";

const Banner: React.FC<{ movie: Movie }> = ({ movie }) => {
  const image = getImageUrl(movie.backdrop_path, "backdrop").replace("w500", "w1280");
  const { dominantColor } = useExtractColors(image);

  return (
    <section
      className="rounded-2xl p-2 transition-shadow duration-500 md:p-3"
      style={{ boxShadow: `0 0 80px -10px ${dominantColor ?? "transparent"}` }}
    >
      <div className="relative flex min-h-[55dvh] items-end overflow-hidden rounded-xl">
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/90 to-transparent" />
        <div className="relative flex max-w-xl flex-col items-start gap-3 p-5 text-white md:p-8">
          <h1>{mutateMovieTitle(movie)}</h1>
          <p className="line-clamp-2">{movie.overview}</p>
          <Link
            href={`/movie/${movie.id}`}
            className="bg-primary text-primary-foreground rounded-full px-5 py-3 font-semibold"
          >
            More info
          </Link>
        </div>
      </div>
    </section>
  );
};

const Hero = () => {
  const { data } = useQuery({
    queryKey: ["home-hero"],
    queryFn: () => tmdb.trending.trending("movie", "day"),
  });
  const movie = data?.results[0] as Movie | undefined;

  return movie ? <Banner movie={movie} /> : <div className="min-h-[55dvh]" />;
};

export default Hero;
