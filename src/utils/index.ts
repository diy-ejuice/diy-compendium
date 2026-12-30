import type { FlavorList, Review } from '../types';

export const getReviewUrl = ({
  vendor: { code },
  title
}: Pick<Review, 'title' | 'vendor'>) =>
  `/reviews/${code.toLowerCase()}-${title
    .replace(/"/g, '')
    .replace(/\s+/g, '-')
    .toLowerCase()}`;

export const getListUrl = ({ code }: Pick<FlavorList, 'code'>) =>
  `/lists/${code}`;
