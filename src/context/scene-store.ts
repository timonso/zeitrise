import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { setURLDate } from '@/components/utils/url-sync';
import { Camera } from 'three';
import type { OrbitControls } from 'three-stdlib';
import { ToastMessage } from '@/components/panels/toast-panel';
import type { EventProps } from '@/components/content/event-types';
import { dateToDecade } from '@/components/utils/date-utils';

export { dateToDecade } from '@/components/utils/date-utils';

export type NavigationMode = 'EXPLORE' | 'DAY' | 'DIVE' | 'MAP' | 'ABOUT';

export enum EventCategory {
    People = 'People',
    Movies = 'Movies',
    Music = 'Music',
    Literature = 'Literature',
    Events = 'Events'
}

export const yearToTargetY = (year: number) => {
    year = year % 10;
    return year + 0.35 * year + 0.65;
}

export const monthToRotation = (month: number) => {
    return (month * 2 * Math.PI) / 12;
}

export const rotationToMonth = (rotation: number) => {
    const month = Math.round((rotation * 12) / (2 * Math.PI)) % 12;
    return month < 0 ? month + 12 : month;
}

export const targetYToYear = (targetY: number) => {
    const year = Math.round(targetY / 1.35);
    return year;
}

const INITIAL_TARGET_HEIGHT = yearToTargetY(4.5);

export const setCameraTargetToYear = (year: number) => {
    const cameraTarget = useCameraStore.getState().cameraTarget;
    const setCameraTarget = useCameraStore.getState().setCameraTarget;
    setCameraTarget([cameraTarget[0], yearToTargetY(year), cameraTarget[2]]);
}

export const incOrDecTarget = (direction: 'up' | 'down') => {
    const cameraTarget = useCameraStore.getState().cameraTarget;
    const target = cameraTarget[1];
    const targetYear = targetYToYear(target);
    const step = direction === 'up' ? 1 : -1; 
    const newTarget = Math.min(Math.max(targetYear + step, 0), 9)
    setCameraTargetToYear(newTarget);
}

export const resetCameraTarget = () => {
    const setCameraTarget = useCameraStore.getState().setCameraTarget;
    setCameraTarget([0, INITIAL_TARGET_HEIGHT, 0]);
}

type NavigationState = {
    currentMode: NavigationMode;
    setCurrentMode: (mode: NavigationMode) => void;
}

type CameraState = {
    orbitControls: OrbitControls | null;
    setOrbitControls: (controls: OrbitControls) => void;
    camera: Camera | null;
    setCamera: (camera: Camera) => void;
    cameraTarget: [number, number, number];
    setCameraTarget: (target: [number, number, number]) => void;
    rotation: { x: number; y: number; z: number };
    setRotation: (r: { x: number; y: number; z: number }) => void;
};

const getDayKey = (date: Date) =>
    new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();

type DateState = {
    hoveredDate: Date | null;
    hoveredDateKey: number | null;
    setHoveredDate: (date: Date | null) => void;
    selectedDate: Date | null;
    selectedDateKey: number | null;
    setSelectedDate: (date: Date) => void;
    setSelectedDateFromURL: (date: Date) => void;
    currentDecade: number;
    setCurrentDecade: (decade: number) => void;
    currentRotation: [number, number, number];
    setCurrentRotation: (rotation: [number, number, number]) => void;
    selectedIsFocused: boolean;
    setSelectedIsFocused: (focused: boolean) => void;
};

type UIState = {
    isSidePanelExpanded: boolean;
    setIsSidePanelExpanded: (expanded: boolean) => void;
    sceneLoading: boolean;
    setSceneLoading: (loading: boolean) => void;
    isInterfaceVisible: boolean;
    setIsInterfaceVisible: (visible: boolean) => void;
    toast: ToastMessage | null;
    setToast: (toast: ToastMessage | null) => void;
}

type EventState = {
    events: EventProps[];
    setEvents: (events: EventProps[]) => void;
}

type EventFilterState = {
    selectedCategories: EventCategory[];
    setSelectedCategories: (categories: EventCategory[]) => void;
    toggleCategory: (category: EventCategory) => void;
}

export const useCameraStore = create<CameraState>()(
    subscribeWithSelector((set) => ({
        camera: null,
        setCamera: (camera) => set({ camera }),
        orbitControls: null,
        setOrbitControls: (orbitControls) => set({ orbitControls }),
        cameraTarget: [0, INITIAL_TARGET_HEIGHT, 0],
        setCameraTarget: (target) => set({ cameraTarget: target }),
        rotation: { x: 0, y: 0, z: 0 },
        setRotation: (rotation) => set({ rotation }),
    })),
);

export const useCameraWriter = create<CameraState>()(
    subscribeWithSelector((set) => ({
        camera: null,
        setCamera: (camera) => set({ camera }),
        orbitControls: null,
        setOrbitControls: (orbitControls) => set({ orbitControls }),
        cameraTarget: [0, INITIAL_TARGET_HEIGHT, 0],
        setCameraTarget: (target) => set({ cameraTarget: target }),
        rotation: { x: 0, y: 0, z: 0 },
        setRotation: (rotation) => set({ rotation }),
    })),
);

export const useDateStore = create<DateState>()(
    subscribeWithSelector((set) => ({
        hoveredDate: null,
        hoveredDateKey: null,
        setHoveredDate: (date) => {
            set({ hoveredDate: date, hoveredDateKey: date ? getDayKey(date) : null });
        },
        selectedDate: new Date(),
        selectedDateKey: getDayKey(new Date()),
        setSelectedDate: (date) => {
            set({ selectedDate: date, selectedDateKey: getDayKey(date) });
            set({ currentDecade: dateToDecade(date) });
            setURLDate(date);
            // setCameraTargetToYear(date.getFullYear());
        },
        setSelectedDateFromURL: (date) => {
            set({ selectedDate: date, selectedDateKey: getDayKey(date) });
            set({ currentDecade: dateToDecade(date) });
            // setCameraTargetToYear(date.getFullYear());
        },
        setCurrentDecade: (decade) => set({ currentDecade: decade }),
        currentDecade: 2020,
        currentRotation: [0, 0, 0],
        setCurrentRotation: (rotation) => set({ currentRotation: rotation }),
        selectedIsFocused: true,
        setSelectedIsFocused: (focused) => set({ selectedIsFocused: focused }),
    })),
);

export const useUIStore = create<UIState>()(
    subscribeWithSelector((set) => ({
        isSidePanelExpanded: true,
        setIsSidePanelExpanded: (expanded) => set({ isSidePanelExpanded: expanded }),
        sceneLoading: true,
        setSceneLoading: (loading) => set({ sceneLoading: loading }),
        isInterfaceVisible: true,
        setIsInterfaceVisible: (visible) => set({ isInterfaceVisible: visible }),
        toast: {message: 'WORK IN PROGRESS', category: 'issue'},
        setToast: (toast) => set({ toast }),
    })),
);

export const useNavigationStore = create<NavigationState>()(
    subscribeWithSelector((set) => ({
        currentMode: 'DAY',
        setCurrentMode: (mode) => set({ currentMode: mode }),
    })),
);

export const useEventStore = create<EventState>()(
    subscribeWithSelector((set) => ({
        events: [],
        setEvents: (events) => set({ events }),
    })),
);

export const useEventFilterStore = create<EventFilterState>()(
    subscribeWithSelector((set, get) => ({
        selectedCategories: [EventCategory.Events, EventCategory.People, EventCategory.Movies, EventCategory.Music, EventCategory.Literature],
        setSelectedCategories: (categories: EventCategory[]) => {
            set({ selectedCategories: categories});
        },
        toggleCategory: (category) => {
            const currentCategories = get().selectedCategories;
            if (currentCategories.includes(category)) {
                set({ selectedCategories: currentCategories.filter(c => c !== category) });
            } else {
                set({ selectedCategories: [...currentCategories, category] });
            }
        },
    })),
);
