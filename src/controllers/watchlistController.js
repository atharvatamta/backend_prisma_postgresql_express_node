import { prisma } from "../config/db.js";

const addToWatchlist = async (req, res) => {
  try {
    const { movieId, status, rating, notes } = req.body;
    //verify the movie exists
    const movie = await prisma.movie.findUnique({
      where: {
        id: movieId,
      },
    });
    if (!movie) {
      return res.status(404).json({
        error: "movie does not exist",
      });
    }

    //check if already added
    const existingInWatchlist = await prisma.watchListItem.findFirst({
      where: {
        userId: req.user.id,
        movieId: movieId,
      },
    });
    if (existingInWatchlist) {
      return res.status(400).json({
        error: "movie already exists",
      });
    }

    const watchlistItem = await prisma.watchListItem.create({
      data: {
        userId: req.user.id,
        movieId,
        status: status || "PLANNED",
        rating,
        notes,
      },
    });
    res.status(201).json({ data: { watchlistItem } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { addToWatchlist };
 