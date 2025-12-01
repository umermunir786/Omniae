import {create} from 'zustand';
import {persist} from 'zustand/middleware';
import {Storage} from '@/services/storage';

interface PlanATripState {
  isCountryPickerVisible?: boolean;
  selectedCountry?: string;
  countryNeedKnow?: boolean;
}

interface DigitalSimState {
  originPath?: string;
  setOriginPath: (path?: string) => void;
  clearOriginPath: () => void;

  planATrip?: PlanATripState;
  setPlanATrip: (payload: Partial<PlanATripState>) => void;
  clearPlanATrip: () => void;
}

export const useDigitalSimStore = create<DigitalSimState>()(
  persist(
    set => ({
      originPath: undefined,
      setOriginPath: path => set({originPath: path}),
      clearOriginPath: () => set({originPath: undefined}),

      planATrip: {
        isCountryPickerVisible: false,
        selectedCountry: '',
        countryNeedKnow: false,
      },
      setPlanATrip: payload =>
        set(state => ({
          planATrip: {
            ...(state.planATrip ?? {}),
            ...payload,
          },
        })),
      clearPlanATrip: () =>
        set({
          planATrip: {
            isCountryPickerVisible: false,
            selectedCountry: '',
            countryNeedKnow: false,
          },
        }),
    }),
    {
      name: 'digital-sim-store',
      storage: Storage,
    },
  ),
);

export type DigitalSimStates = DigitalSimState;
export type {PlanATripState};
