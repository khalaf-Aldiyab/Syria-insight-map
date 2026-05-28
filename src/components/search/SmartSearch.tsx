import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { Card } from '../ui/Card';
import { useDebounce } from '../../hooks/useDebounce';
import mockData from '../../data/mockData.json';

interface SmartSearchProps {
  onSearch?: (query: string, results: any[]) => void;
}

export const SmartSearch: React.FC<SmartSearchProps> = () => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const debouncedQuery = useDebounce(query, 300);

  const results = React.useMemo(() => {
    if (!debouncedQuery.trim()) return [];

    const searchTerm = debouncedQuery.toLowerCase();
    const results: any[] = [];

    // Search in governorates
    mockData.governorates.forEach((gov) => {
      if (
        gov.name.includes(searchTerm) ||
        gov.nameEn.toLowerCase().includes(searchTerm)
      ) {
        results.push({ type: 'governorate', data: gov });
      }

      // Search in opportunities
      (gov.opportunities || []).forEach((opp: any) => {
        if (
          opp.title.includes(searchTerm) ||
          opp.titleEn?.toLowerCase().includes(searchTerm) ||
          opp.description.includes(searchTerm)
        ) {
          results.push({ type: 'opportunity', data: { ...opp, governorateId: gov.id } });
        }
      });
    });

    return results.slice(0, 10);
  }, [debouncedQuery]);

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        <div className="relative flex items-center">
          <Search className="absolute right-4 text-secondary-emerald" size={20} />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder="ابحث عن محافظات أو فرص استثمارية..."
            className="w-full pl-4 pr-12 py-3 bg-surface-card border border-text-secondary/20 rounded-lg text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-secondary-emerald/50 transition-colors"
          />
          {query && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => {
                setQuery('');
                setIsOpen(false);
              }}
              className="absolute left-4 text-text-secondary hover:text-text-primary transition-colors"
            >
              <X size={20} />
            </motion.button>
          )}
        </div>

        {/* Results Dropdown */}
        {isOpen && (results.length > 0 || debouncedQuery.trim()) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 z-50"
          >
            <Card className="max-h-96 overflow-y-auto space-y-2">
              {results.length > 0 ? (
                results.map((result, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="w-full text-right p-3 rounded-lg hover:bg-surface-card/50 transition-all text-text-primary hover:text-secondary-emerald"
                  >
                    {result.type === 'governorate' && (
                      <div>
                        <p className="font-bold">{result.data.name}</p>
                        <p className="text-xs text-text-secondary">محافظة</p>
                      </div>
                    )}
                    {result.type === 'opportunity' && (
                      <div>
                        <p className="font-bold">{result.data.title}</p>
                        <p className="text-xs text-text-secondary">{result.data.sector}</p>
                      </div>
                    )}
                  </motion.button>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-text-secondary">لم يتم العثور على نتائج</p>
                </div>
              )}
            </Card>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
