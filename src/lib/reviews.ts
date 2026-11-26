import { getCollection } from 'astro:content';

export async function getPublishedReviews() {
  const reviews = await getCollection('reviews', ({ data }) => !data.draft);
  return reviews.sort((a, b) => b.data.reviewedAt.getTime() - a.data.reviewedAt.getTime());
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(date);
}
