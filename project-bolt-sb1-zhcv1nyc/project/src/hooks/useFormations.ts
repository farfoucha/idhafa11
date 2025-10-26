import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { FormationWithDetails } from '../types';

export function useFormations() {
  const [formations, setFormations] = useState<FormationWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchFormations();
  }, []);

  async function fetchFormations() {
    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('formations')
        .select(`
          *,
          categories (*),
          themes (*)
        `)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;

      setFormations(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }

  return { formations, loading, error, refetch: fetchFormations };
}
