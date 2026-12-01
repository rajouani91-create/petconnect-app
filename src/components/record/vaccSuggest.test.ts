import { describe, expect, it } from 'vitest';
import { vaccSuggestions } from './VaccinationSection';

describe('vaccSuggestions', () => {
  it('zeigt Katzen nur Katzen-Impfungen', () => {
    expect(vaccSuggestions('cat')).toEqual(['vsCatFlu', 'vsPanleuk', 'vsRabies', 'vsLeukosis']);
    expect(vaccSuggestions('cat')).not.toContain('vsDistemper');
  });
  it('zeigt Hunden nur Hunde-Impfungen', () => {
    expect(vaccSuggestions('dog')).toContain('vsKennel');
    expect(vaccSuggestions('dog')).not.toContain('vsCatFlu');
  });
  it('andere oder unbekannte Arten sehen die ganze Liste', () => {
    expect(vaccSuggestions('rabbit').length).toBe(9);
    expect(vaccSuggestions(null).length).toBe(9);
  });
});
