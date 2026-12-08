import * as ScaleModule from '../src/js/helpers/Scale';

const Scale = ScaleModule.default?.default ?? ScaleModule.default ?? ScaleModule;

describe('Scales', () => {
  test('should calculate major, minor and pentatonic scales', () => {
    expect(new Scale('C', 'major').getScale().join('')).toBe('CDEFGAB');
    expect(new Scale('C', 'natural_minor').getScale().join('')).toBe('CDD#FGG#A#');
    expect(new Scale('C', 'harmonic_minor').getScale().join('')).toBe('CDD#FGG#B');
    expect(new Scale('C', 'melodic_minor').getScale().join('')).toBe('CDD#FGAB');
    expect(new Scale('E♭', 'natural_minor', false).getScale().join('')).toBe('E♭FG♭A♭B♭BD♭');
    expect(new Scale('C#', 'pentatonic_major').getScale().join('')).toBe('C#D#FG#A#');
    expect(new Scale('F', 'pentatonic_major').getScale().join('')).toBe('FGACD');
    expect(new Scale('B', 'pentatonic_minor').getScale().join('')).toBe('BDEF#A');
    expect(new Scale('E', 'pentatonic_minor').getScale().join('')).toBe('EGABD');
    expect(new Scale('E♭', 'pentatonic_minor', false).getScale().join('')).toBe('E♭G♭A♭B♭D♭');
  });

  test('should calculate the seven diatonic modes', () => {
    expect(new Scale('C', 'major').getScale().join('')).toBe('CDEFGAB');
    expect(new Scale('C', 'dorian').getScale().join('')).toBe('CDD#FGAA#');
    expect(new Scale('C', 'phrygian').getScale().join('')).toBe('CC#D#FGG#A#');
    expect(new Scale('C', 'lydian').getScale().join('')).toBe('CDEF#GAB');
    expect(new Scale('C', 'mixolydian').getScale().join('')).toBe('CDEFGAA#');
    expect(new Scale('C', 'natural_minor').getScale().join('')).toBe('CDD#FGG#A#');
    expect(new Scale('C', 'locrian').getScale().join('')).toBe('CC#D#FF#G#A#');
  });
});
