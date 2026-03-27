import { useCallback, useEffect, useRef, useState } from 'react';
import { reviewTestimonials } from '@/entities';
import {
  REVIEWS_AUTO_PLAY_MS,
  REVIEWS_PAUSE_AFTER_INTERACTION_MS,
  REVIEWS_PER_PAGE,
} from '../constants';

export const useReviewsSlider = () => {
  const [currentSlide, setCurrentSlideState] = useState(0);
  const pauseUntilRef = useRef(0);
  const totalSlides = Math.ceil(reviewTestimonials.length / REVIEWS_PER_PAGE);

  const setCurrentSlide = useCallback((value: number | ((prev: number) => number)) => {
    pauseUntilRef.current = Date.now() + REVIEWS_PAUSE_AFTER_INTERACTION_MS;
    setCurrentSlideState(value);
  }, []);

  const goPrev = useCallback(() => {
    pauseUntilRef.current = Date.now() + REVIEWS_PAUSE_AFTER_INTERACTION_MS;
    setCurrentSlideState((s) => (s <= 0 ? totalSlides - 1 : s - 1));
  }, [totalSlides]);

  const goNext = useCallback(() => {
    pauseUntilRef.current = Date.now() + REVIEWS_PAUSE_AFTER_INTERACTION_MS;
    setCurrentSlideState((s) => (s >= totalSlides - 1 ? 0 : s + 1));
  }, [totalSlides]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (Date.now() < pauseUntilRef.current) return;
      setCurrentSlideState((s) => (s >= totalSlides - 1 ? 0 : s + 1));
    }, REVIEWS_AUTO_PLAY_MS);
    return () => window.clearInterval(timer);
  }, [totalSlides]);

  return {
    currentSlide,
    setCurrentSlide,
    totalSlides,
    goPrev,
    goNext,
  };
};
