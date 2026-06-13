import { useEffect, useState } from 'react';

export interface DashboardData {
  name: string;
  vehicle: {
    make: string;
    model: string;
    year: number;
    licencePlate: string;
  } | null;
  purse: {
    balanceCents: number;
    monthlyContributionCents: number;
    goalCents: number;
  } | null;
}

export function useDashboardData() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/dashboard');
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const json = await res.json();
      if (json.error) {
        setError(json.error.message);
      } else {
        setData(json.data);
      }
    } catch (err: any) {
      console.warn('Dashboard data fetch failed, using defaults:', err.message);
      setError(err.message || 'Failed to fetch dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchData();
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return { data, isLoading, error, refetch: fetchData };
}
