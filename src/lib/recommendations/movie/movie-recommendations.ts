import { response } from "express";
import { Movie } from "./movie.d";

async function generateEmbedding(text: string): Promise<number[]> {
  // const response = await openai.embeddings.create({
  //   model: "text-embedding-ada-002", // Example: OpenAI's embedding model
  //   input: text,
  // });
  return response.data[0].embedding;
}

export async function getMovieEmbedding(movie: Movie) {
  const movieTxt = [
    movie.name,
    movie.description ?? "",
    (movie.genre || []).join(" "),
    (movie.language || []).join(" "),
  ].join(" ");

  // Define embedding format to use
  const result = generateEmbedding(movieTxt);
  return result?.data[0]?.embedding;
}

export async function getMovieRecommendations(
  movie: Movie,
  topk: number = 5
): Promise<Movie[]> {
  const embedding = await getMovieEmbedding(movie);

  const searchRes = await milvus.search({
    collection_name: "movies",
    vector: [embedding],
    output_fields: ["movie_id"],
    topk,
    params: { nprobe: 10 },
  });

  const ids = searchRes.results.map((r) => r.movie_id);
  const res = await pg.query("SELECT * FROM movies WHERE id = ANY($1)", [ids]);

  return res.rows;
}
