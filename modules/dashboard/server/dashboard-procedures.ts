import { db } from '@/db';
import { careers, projects, review, techStacks, users } from '@/db/schema';
import { baseProcedure, createTRPCRouter } from '@/trpc/init';
import { avg, count } from 'drizzle-orm';

export const dashboardRouter = createTRPCRouter({
  getCount: baseProcedure.query(async () => {
    // Get counts from all tables
    const projectsCountResult = await db.select({ count: count() }).from(projects);
    const usersCountResult = await db.select({ count: count() }).from(users);
    const reviewsCountResult = await db.select({ count: count() }).from(review);
    const techStacksCountResult = await db.select({ count: count() }).from(techStacks);
    const careerCountResult = await db.select({ count: count() }).from(careers);

    const allReviews = await db.select({ rating: review.rating }).from(review);

    // Calculate average rating manually
    let reviewRating = 0;
    if (allReviews.length > 0) {
      const sum = allReviews.reduce((acc, curr) => acc + (curr.rating || 0), 0);
      reviewRating = Number((sum / allReviews.length).toFixed(2)); // Round to 1 decimal place and convert to number
    }

    // Get rating distribution (count of reviews for each star rating 1-5)
    const ratingDistributionResult = await db
      .select({
        rating: review.rating,
        count: count(),
      })
      .from(review)
      .groupBy(review.rating)
      .orderBy(review.rating);

    // Format the rating distribution into a clean object
    type RatingKey = 1 | 2 | 3 | 4 | 5;

    // Define a type for the rating distribution object
    type RatingDistribution = {
      [key in RatingKey]: number;
    };
    const ratingDistribution: RatingDistribution = {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0,
    };

    // Fill in the actual counts from the query result
    ratingDistributionResult.forEach((item) => {
      if (item.rating >= 1 && item.rating <= 5) {
        ratingDistribution[item.rating as RatingKey] = item.count;
      }
    });

    // Extract values from results (with fallbacks to 0 if null)
    const projectsCount = projectsCountResult[0]?.count ?? 0;
    const usersCount = usersCountResult[0]?.count ?? 0;
    const reviewsCount = reviewsCountResult[0]?.count ?? 0;
    const techStacksCount = techStacksCountResult[0]?.count ?? 0;
    const careerCount = careerCountResult[0]?.count ?? 0;

    return {
      projectsCount,
      usersCount,
      reviewsCount,
      techStacksCount,
      careerCount,
      reviewRating,
      ratingDistribution,
    };
  }),
});
