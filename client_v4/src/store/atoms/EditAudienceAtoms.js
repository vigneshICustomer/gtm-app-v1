import { atom } from 'recoil';

export const selectedSignalsAtom = atom({
  key: 'selectedSignalsAtom',
  default: {
    positiveSignals: [],
    negativeSignals: []
  }
});
