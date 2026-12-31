import { useCallback, useEffect, useState } from 'react';
import { getLandingData } from '../services/landingService';

const emptyData = {
  settings: {},
  partners: [],
  featured_resources: [],
  testimonials: [],
  use_cases: [],
  posts: [],
  faqs: [],
  footer: null,
  layout: [],
};

export function useLandingData(enabled = true) {
  const [data, setData] = useState(emptyData);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(false);

  const refetch = useCallback(() => {
    let active = true;
    setLoading(true);
    setError(false);
    getLandingData()
      .then((res) => {
        if (active && res) {
          setData({
            settings: res.settings || {},
            partners: Array.isArray(res.partners) ? res.partners : [],
            featured_resources: Array.isArray(res.featured_resources) ? res.featured_resources : [],
            testimonials: Array.isArray(res.testimonials) ? res.testimonials : [],
            use_cases: Array.isArray(res.use_cases) ? res.use_cases : [],
            posts: Array.isArray(res.posts) ? res.posts : [],
            faqs: Array.isArray(res.faqs) ? res.faqs : [],
            footer: res.footer || null,
            layout: Array.isArray(res.layout) ? res.layout : [],
          });
          setError(false);
        }
      })
      .catch(() => {
        if (active) {
          setError(true);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return undefined;
    }
    return refetch();
  }, [enabled, refetch]);

  return { data, loading, error, refetch };
}
