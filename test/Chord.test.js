import * as ChordModule from '../src/js/helpers/Chord';

const Chord = ChordModule.default?.default ?? ChordModule.default ?? ChordModule;

describe('Chord class test', () => {
  const chord = new Chord();

  test('Calculating chord', () => {
    expect(chord.calcChord('C', 'major').join('')).toBe('CEG');
    expect(chord.calcChord('F#', 'diminished').join('')).toBe('F#AC');
    expect(chord.calcChord('C', 'minor').join('')).toBe('CD#G');
    expect(chord.calcChord('D#', 'major').join('')).toBe('D#GA#');
    expect(chord.calcChord('G#', 'augmented').join('')).toBe('G#CE');
  });
});
