import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Dumbbell,
  History,
  Settings,
  Check,
  Plus,
  Trash2,
  Download,
  Upload,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Calendar,
  Award,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Filter,
} from 'lucide-react';

// ============================================================================
// INITIAL DEFAULT ROUTINES & BASELINE HISTORY
// ============================================================================

const DEFAULT_SPLITS = [
  {
    id: 'push',
    name: 'Push',
    exercises: [
      {
        id: 'push-1',
        name: 'Bench Press',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 52.5,
        targetReps: '3x6-8',
        setsCount: 3,
      },
      {
        id: 'push-2',
        name: 'Incline Dumbbell Press',
        mode: 'pair',
        unit: 'kg',
        defaultWeight: 36,
        targetReps: '3x8-10',
        setsCount: 3,
      },
      {
        id: 'push-3',
        name: 'Overhead Barbell Press',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 30,
        targetReps: '3x8-10',
        setsCount: 3,
      },
      {
        id: 'push-4',
        name: 'Pec Deck',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 45,
        targetReps: '3x10-12',
        setsCount: 3,
      },
      {
        id: 'push-5',
        name: 'Lateral Raise - Red Weston Machine',
        mode: 'pin',
        unit: 'pin',
        defaultWeight: 8,
        targetReps: '3x12-15',
        setsCount: 3,
      },
      {
        id: 'push-6',
        name: 'Overhead Tricep Extensions',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 22.5,
        targetReps: '3x10-12',
        setsCount: 3,
      },
      {
        id: 'push-7',
        name: 'Tricep Pushdowns',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 25,
        targetReps: '3x10-12',
        setsCount: 3,
      },
    ],
  },
  {
    id: 'pull',
    name: 'Pull',
    exercises: [
      {
        id: 'pull-1',
        name: 'Bent-Over Rows',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 80,
        targetReps: '3x6-8',
        setsCount: 3,
      },
      {
        id: 'pull-2',
        name: 'Lat Pulldowns',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 60,
        targetReps: '3x8-10',
        setsCount: 3,
      },
      {
        id: 'pull-3',
        name: 'T-Bar Rows',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 45,
        targetReps: '3x8-10',
        setsCount: 3,
      },
      {
        id: 'pull-4',
        name: 'Face Pulls',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 22.5,
        targetReps: '3x12-15',
        setsCount: 3,
      },
      {
        id: 'pull-5',
        name: 'Incline Curls',
        mode: 'pair',
        unit: 'kg',
        defaultWeight: 14,
        targetReps: '3x10-12',
        setsCount: 3,
      },
      {
        id: 'pull-6',
        name: 'Bayesian Curls',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 10,
        targetReps: '3x10-12',
        setsCount: 3,
      },
    ],
  },
  {
    id: 'legs',
    name: 'Legs',
    exercises: [
      {
        id: 'legs-1',
        name: 'Squats',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 110,
        targetReps: '3x5-8',
        setsCount: 3,
      },
      {
        id: 'legs-2',
        name: 'Romanian Deadlifts',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 90,
        targetReps: '3x6-8',
        setsCount: 3,
      },
      {
        id: 'legs-3',
        name: 'Split Squats',
        mode: 'pair',
        unit: 'kg',
        defaultWeight: 36,
        targetReps: '3x8-10',
        setsCount: 3,
      },
      {
        id: 'legs-4',
        name: 'Leg Curls',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 36,
        targetReps: '3x10-12',
        setsCount: 3,
      },
      {
        id: 'legs-5',
        name: 'Calf Raises',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 60,
        targetReps: '3x12-15',
        setsCount: 3,
      },
    ],
  },
  {
    id: 'upper-acc',
    name: 'Upper Accessory',
    exercises: [
      {
        id: 'ua-1',
        name: 'Incline Dumbbell Press',
        mode: 'pair',
        unit: 'kg',
        defaultWeight: 36,
        targetReps: '3x8-10',
        setsCount: 3,
      },
      {
        id: 'ua-2',
        name: 'Lat Pulldowns',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 60,
        targetReps: '3x8-10',
        setsCount: 3,
      },
      {
        id: 'ua-3',
        name: 'Lateral Raise - Red Weston Machine',
        mode: 'pin',
        unit: 'pin',
        defaultWeight: 8,
        targetReps: '3x12-15',
        setsCount: 3,
      },
      {
        id: 'ua-4',
        name: 'Face Pulls',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 22.5,
        targetReps: '3x12-15',
        setsCount: 3,
      },
      {
        id: 'ua-5',
        name: 'Bayesian Curls',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 10,
        targetReps: '3x10-12',
        setsCount: 3,
      },
      {
        id: 'ua-6',
        name: 'Tricep Pushdowns',
        mode: 'single',
        unit: 'kg',
        defaultWeight: 25,
        targetReps: '3x10-12',
        setsCount: 3,
      },
    ],
  },
];

// Create realistic baseline history so "Last Session" banners work immediately on first launch
const createInitialHistory = () => {
  const daysAgo = (n) => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return d.toISOString();
  };

  return [
    {
      id: 'seed-push-1',
      date: daysAgo(4),
      splitId: 'push',
      splitName: 'Push',
      exercises: [
        {
          name: 'Bench Press',
          mode: 'single',
          unit: 'kg',
          sets: [
            { weight: '52.5', reps: '7' },
            { weight: '52.5', reps: '6' },
            { weight: '50', reps: '8' },
          ],
        },
        {
          name: 'Incline Dumbbell Press',
          mode: 'pair',
          unit: 'kg',
          sets: [
            { weight: '36', reps: '9' },
            { weight: '36', reps: '8' },
            { weight: '36', reps: '8' },
          ],
        },
        {
          name: 'Overhead Barbell Press',
          mode: 'single',
          unit: 'kg',
          sets: [
            { weight: '30', reps: '9' },
            { weight: '30', reps: '8' },
            { weight: '30', reps: '8' },
          ],
        },
        {
          name: 'Pec Deck',
          mode: 'single',
          unit: 'kg',
          sets: [
            { weight: '45', reps: '11' },
            { weight: '45', reps: '10' },
            { weight: '45', reps: '10' },
          ],
        },
        {
          name: 'Lateral Raise - Red Weston Machine',
          mode: 'pin',
          unit: 'pin',
          sets: [
            { weight: '8', reps: '14' },
            { weight: '8', reps: '13' },
            { weight: '8', reps: '12' },
          ],
        },
        {
          name: 'Overhead Tricep Extensions',
          mode: 'single',
          unit: 'kg',
          sets: [
            { weight: '22.5', reps: '11' },
            { weight: '22.5', reps: '10' },
            { weight: '22.5', reps: '10' },
          ],
        },
        {
          name: 'Tricep Pushdowns',
          mode: 'single',
          unit: 'kg',
          sets: [
            { weight: '25', reps: '12' },
            { weight: '25', reps: '11' },
            { weight: '25', reps: '10' },
          ],
        },
      ],
    },
    {
      id: 'seed-pull-1',
      date: daysAgo(3),
      splitId: 'pull',
      splitName: 'Pull',
      exercises: [
        {
          name: 'Bent-Over Rows',
          mode: 'single',
          unit: 'kg',
          sets: [
            { weight: '80', reps: '7' },
            { weight: '80', reps: '6' },
            { weight: '80', reps: '6' },
          ],
        },
        {
          name: 'Lat Pulldowns',
          mode: 'single',
          unit: 'kg',
          sets: [
            { weight: '60', reps: '9' },
            { weight: '60', reps: '9' },
            { weight: '60', reps: '8' },
          ],
        },
        {
          name: 'T-Bar Rows',
          mode: 'single',
          unit: 'kg',
          sets: [
            { weight: '45', reps: '9' },
            { weight: '45', reps: '8' },
            { weight: '45', reps: '8' },
          ],
        },
        {
          name: 'Face Pulls',
          mode: 'single',
          unit: 'kg',
          sets: [
            { weight: '22.5', reps: '14' },
            { weight: '22.5', reps: '13' },
            { weight: '22.5', reps: '12' },
          ],
        },
        {
          name: 'Incline Curls',
          mode: 'pair',
          unit: 'kg',
          sets: [
            { weight: '14', reps: '11' },
            { weight: '14', reps: '10' },
            { weight: '14', reps: '10' },
          ],
        },
        {
          name: 'Bayesian Curls',
          mode: 'single',
          unit: 'kg',
          sets: [
            { weight: '10', reps: '12' },
            { weight: '10', reps: '11' },
            { weight: '10', reps: '10' },
          ],
        },
      ],
    },
    {
      id: 'seed-legs-1',
      date: daysAgo(2),
      splitId: 'legs',
      splitName: 'Legs',
      exercises: [
        {
          name: 'Squats',
          mode: 'single',
          unit: 'kg',
          sets: [
            { weight: '110', reps: '6' },
            { weight: '110', reps: '6' },
            { weight: '110', reps: '5' },
          ],
        },
        {
          name: 'Romanian Deadlifts',
          mode: 'single',
          unit: 'kg',
          sets: [
            { weight: '90', reps: '7' },
            { weight: '90', reps: '7' },
            { weight: '90', reps: '6' },
          ],
        },
        {
          name: 'Split Squats',
          mode: 'pair',
          unit: 'kg',
          sets: [
            { weight: '36', reps: '9' },
            { weight: '36', reps: '8' },
            { weight: '36', reps: '8' },
          ],
        },
        {
          name: 'Leg Curls',
          mode: 'single',
          unit: 'kg',
          sets: [
            { weight: '36', reps: '11' },
            { weight: '36', reps: '10' },
            { weight: '36', reps: '10' },
          ],
        },
        {
          name: 'Calf Raises',
          mode: 'single',
          unit: 'kg',
          sets: [
            { weight: '60', reps: '14' },
            { weight: '60', reps: '13' },
            { weight: '60', reps: '12' },
          ],
        },
      ],
    },
  ];
};

const STORAGE_KEYS = {
  SPLITS: 'gymlog_splits_v1',
  HISTORY: 'gymlog_history_v1',
  ACTIVE_DRAFT: 'gymlog_active_draft_v1',
  ACTIVE_SPLIT_ID: 'gymlog_active_split_id_v1',
};

// ============================================================================
// HELPER UTILITIES
// ============================================================================

const formatDisplayDate = (isoString) => {
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-GB', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return 'Today';
  }
};

const getModeBadge = (mode) => {
  if (mode === 'pair') {
    return {
      label: 'Combined Pair (kg)',
      classes: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    };
  }
  if (mode === 'pin') {
    return {
      label: 'Machine Pin',
      classes: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    };
  }
  return {
    label: 'Single Load (kg)',
    classes: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  };
};

// Find most recent logged sets for a given exercise name across history
const findLastSessionForExercise = (history, exerciseName) => {
  const sorted = [...history].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
  for (const session of sorted) {
    const found = session.exercises.find(
      (ex) => ex.name.toLowerCase().trim() === exerciseName.toLowerCase().trim()
    );
    if (found && found.sets && found.sets.length > 0) {
      return {
        date: session.date,
        sets: found.sets,
      };
    }
  }
  return null;
};

// Build fresh draft sets for a split using last session values or defaults
const buildDraftForSplit = (split, history) => {
  const draft = {};
  if (!split) return draft;

  split.exercises.forEach((ex) => {
    const lastSession = findLastSessionForExercise(history, ex.name);
    const sets = Array.from({ length: ex.setsCount || 3 }, (_, idx) => {
      const prevSet =
        lastSession?.sets?.[idx] ||
        lastSession?.sets?.[lastSession.sets.length - 1];
      return {
        id: `${ex.id}-set-${idx + 1}-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 6)}`,
        weight: prevSet
          ? String(prevSet.weight)
          : String(ex.defaultWeight ?? ''),
        reps: '',
        completed: false,
      };
    });
    draft[ex.id] = sets;
  });

  return draft;
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Active bottom navigation tab: 'log' | 'history' | 'settings'
  const [activeTab, setActiveTab] = useState('log');

  // Persistent Splits
  const [splits, setSplits] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SPLITS);
      return saved ? JSON.parse(saved) : DEFAULT_SPLITS;
    } catch {
      return DEFAULT_SPLITS;
    }
  });

  // Persistent Workout History
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.HISTORY);
      return saved ? JSON.parse(saved) : createInitialHistory();
    } catch {
      return createInitialHistory();
    }
  });

  // Selected Split ID
  const [activeSplitId, setActiveSplitId] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.ACTIVE_SPLIT_ID) || 'push';
    } catch {
      return 'push';
    }
  });

  // Active Workout Drafts keyed by splitId -> exerciseId -> array of set objects
  const [draftsBySplit, setDraftsBySplit] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ACTIVE_DRAFT);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Toast feedback banner
  const [toast, setToast] = useState(null);

  // Add Custom Exercise Modal/Drawer State
  const [showAddExercise, setShowAddExercise] = useState(false);
  const [newExName, setNewExName] = useState('');
  const [newExMode, setNewExMode] = useState('single');
  const [newExWeight, setNewExWeight] = useState('');
  const [newExTargetReps, setNewExTargetReps] = useState('3x8-10');

  // History view states
  const [expandedWorkoutIds, setExpandedWorkoutIds] = useState({});
  const [selectedExerciseFilter, setSelectedExerciseFilter] = useState('ALL');

  // Reset confirmation inline state (never using window.confirm)
  const [confirmResetStep, setConfirmResetStep] = useState(false);

  const fileInputRef = useRef(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  // Persist to localStorage automatically
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SPLITS, JSON.stringify(splits));
    } catch (e) {
      console.error('Failed saving splits', e);
    }
  }, [splits]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
    } catch (e) {
      console.error('Failed saving history', e);
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_SPLIT_ID, activeSplitId);
    } catch (e) {
      console.error('Failed saving active split id', e);
    }
  }, [activeSplitId]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.ACTIVE_DRAFT,
        JSON.stringify(draftsBySplit)
      );
    } catch (e) {
      console.error('Failed saving active draft', e);
    }
  }, [draftsBySplit]);

  const currentSplit = useMemo(
    () => splits.find((s) => s.id === activeSplitId) || splits[0],
    [splits, activeSplitId]
  );

  // Ensure currentSplit has an initialized draft
  useEffect(() => {
    if (!currentSplit) return;
    setDraftsBySplit((prev) => {
      const existingSplitDraft = prev[currentSplit.id];
      if (existingSplitDraft) {
        // Ensure any newly added exercise in split also exists in draft
        let changed = false;
        const updated = { ...existingSplitDraft };
        currentSplit.exercises.forEach((ex) => {
          if (!updated[ex.id]) {
            changed = true;
            const lastSession = findLastSessionForExercise(history, ex.name);
            updated[ex.id] = Array.from(
              { length: ex.setsCount || 3 },
              (_, idx) => {
                const prevSet = lastSession?.sets?.[idx];
                return {
                  id: `${ex.id}-set-${idx + 1}-${Date.now()}`,
                  weight: prevSet
                    ? String(prevSet.weight)
                    : String(ex.defaultWeight ?? ''),
                  reps: '',
                  completed: false,
                };
              }
            );
          }
        });
        return changed ? { ...prev, [currentSplit.id]: updated } : prev;
      }

      return {
        ...prev,
        [currentSplit.id]: buildDraftForSplit(currentSplit, history),
      };
    });
  }, [currentSplit, history]);

  const currentSplitDraft = draftsBySplit[currentSplit?.id] || {};

  // Calculate completed sets count for active workout
  const completedSetsStats = useMemo(() => {
    let completed = 0;
    let total = 0;
    if (!currentSplit) return { completed: 0, total: 0 };
    currentSplit.exercises.forEach((ex) => {
      const sets = currentSplitDraft[ex.id] || [];
      total += sets.length;
      completed += sets.filter((s) => s.completed).length;
    });
    return { completed, total };
  }, [currentSplit, currentSplitDraft]);

  // ============================================================================
  // SET & EXERCISE HANDLERS
  // ============================================================================

  const handleSetFieldChange = (exerciseId, setId, field, value) => {
    setDraftsBySplit((prev) => {
      const splitDraft = prev[currentSplit.id] || {};
      const sets = splitDraft[exerciseId] || [];
      const updatedSets = sets.map((s) =>
        s.id === setId ? { ...s, [field]: value } : s
      );
      return {
        ...prev,
        [currentSplit.id]: {
          ...splitDraft,
          [exerciseId]: updatedSets,
        },
      };
    });
  };

  const handleToggleSetComplete = (exercise, setItem) => {
    const lastSession = findLastSessionForExercise(history, exercise.name);
    const setIndex = (currentSplitDraft[exercise.id] || []).findIndex(
      (s) => s.id === setItem.id
    );
    const fallbackReps =
      lastSession?.sets?.[setIndex]?.reps ||
      exercise.targetReps.split('-')[0]?.replace(/^\d+x/, '') ||
      '8';

    setDraftsBySplit((prev) => {
      const splitDraft = prev[currentSplit.id] || {};
      const sets = splitDraft[exercise.id] || [];
      const updatedSets = sets.map((s) => {
        if (s.id !== setItem.id) return s;
        const nextCompleted = !s.completed;
        // Auto-fill reps with reference if user taps check with blank reps for 1-handed speed
        const nextReps =
          nextCompleted && (!s.reps || s.reps.trim() === '')
            ? String(fallbackReps)
            : s.reps;
        const nextWeight =
          nextCompleted && (!s.weight || s.weight.trim() === '')
            ? String(exercise.defaultWeight)
            : s.weight;
        return {
          ...s,
          weight: nextWeight,
          reps: nextReps,
          completed: nextCompleted,
        };
      });

      return {
        ...prev,
        [currentSplit.id]: {
          ...splitDraft,
          [exercise.id]: updatedSets,
        },
      };
    });
  };

  const handleAddSet = (exercise) => {
    setDraftsBySplit((prev) => {
      const splitDraft = prev[currentSplit.id] || {};
      const existingSets = splitDraft[exercise.id] || [];
      const lastSet = existingSets[existingSets.length - 1];
      const newSet = {
        id: `${exercise.id}-set-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 5)}`,
        weight: lastSet ? lastSet.weight : String(exercise.defaultWeight ?? ''),
        reps: '',
        completed: false,
      };
      return {
        ...prev,
        [currentSplit.id]: {
          ...splitDraft,
          [exercise.id]: [...existingSets, newSet],
        },
      };
    });
  };

  const handleDeleteSet = (exerciseId, setId) => {
    setDraftsBySplit((prev) => {
      const splitDraft = prev[currentSplit.id] || {};
      const existingSets = splitDraft[exerciseId] || [];
      if (existingSets.length <= 1) {
        showToast('Keep at least 1 set per exercise', 'error');
        return prev;
      }
      return {
        ...prev,
        [currentSplit.id]: {
          ...splitDraft,
          [exerciseId]: existingSets.filter((s) => s.id !== setId),
        },
      };
    });
  };

  const handleAddCustomExercise = (e) => {
    e.preventDefault();
    const trimmedName = newExName.trim();
    if (!trimmedName) {
      showToast('Enter an exercise name', 'error');
      return;
    }

    const parsedWeight = parseFloat(newExWeight);
    const validWeight = !isNaN(parsedWeight) ? parsedWeight : 0;
    const unit = newExMode === 'pin' ? 'pin' : 'kg';

    const newExercise = {
      id: `custom-${Date.now()}`,
      name: trimmedName,
      mode: newExMode,
      unit,
      defaultWeight: validWeight,
      targetReps: newExTargetReps.trim() || '3x8-10',
      setsCount: 3,
    };

    setSplits((prev) =>
      prev.map((split) =>
        split.id === currentSplit.id
          ? { ...split, exercises: [...split.exercises, newExercise] }
          : split
      )
    );

    setNewExName('');
    setNewExWeight('');
    setNewExMode('single');
    setNewExTargetReps('3x8-10');
    setShowAddExercise(false);
    showToast(`Added "${trimmedName}" to ${currentSplit.name}`);
  };

  const handleRemoveExerciseFromSplit = (exerciseId, exerciseName) => {
    setSplits((prev) =>
      prev.map((split) =>
        split.id === currentSplit.id
          ? {
              ...split,
              exercises: split.exercises.filter((ex) => ex.id !== exerciseId),
            }
          : split
      )
    );
    showToast(`Removed ${exerciseName}`);
  };

  const handleFinishAndSaveWorkout = () => {
    if (!currentSplit) return;

    const loggedExercises = [];
    currentSplit.exercises.forEach((ex) => {
      const sets = currentSplitDraft[ex.id] || [];
      // Save completed sets, or sets where user entered both weight and reps
      const validSets = sets
        .filter((s) => s.completed || (s.weight !== '' && s.reps !== ''))
        .map((s) => ({
          weight: String(s.weight || '0'),
          reps: String(s.reps || '0'),
        }));

      if (validSets.length > 0) {
        loggedExercises.push({
          name: ex.name,
          mode: ex.mode,
          unit: ex.unit,
          sets: validSets,
        });
      }
    });

    if (loggedExercises.length === 0) {
      showToast('Complete at least 1 set before saving', 'error');
      return;
    }

    const newWorkoutRecord = {
      id: `workout-${Date.now()}`,
      date: new Date().toISOString(),
      splitId: currentSplit.id,
      splitName: currentSplit.name,
      exercises: loggedExercises,
    };

    const updatedHistory = [newWorkoutRecord, ...history];
    setHistory(updatedHistory);

    // Reset current split draft with new "last session" weights pre-filled
    setDraftsBySplit((prev) => ({
      ...prev,
      [currentSplit.id]: buildDraftForSplit(currentSplit, updatedHistory),
    }));

    showToast(`${currentSplit.name} workout saved to history!`);
    setActiveTab('history');
  };

  // ============================================================================
  // BACKUP & SETTINGS HANDLERS
  // ============================================================================

  const handleExportJSON = () => {
    try {
      const payload = {
        app: 'GymLog Pro',
        version: 1,
        exportedAt: new Date().toISOString(),
        splits,
        history,
        draftsBySplit,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const dateStamp = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `gymlog-backup-${dateStamp}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('JSON backup downloaded');
    } catch (err) {
      showToast('Export failed', 'error');
    }
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (
          !parsed ||
          (!Array.isArray(parsed.history) && !Array.isArray(parsed.splits))
        ) {
          showToast('Invalid GymLog backup file', 'error');
          return;
        }
        if (Array.isArray(parsed.splits)) setSplits(parsed.splits);
        if (Array.isArray(parsed.history)) setHistory(parsed.history);
        if (parsed.draftsBySplit && typeof parsed.draftsBySplit === 'object') {
          setDraftsBySplit(parsed.draftsBySplit);
        }
        showToast('Backup restored successfully!');
      } catch {
        showToast('Could not read JSON file', 'error');
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsText(file);
  };

  const handleResetToDefault = () => {
    const freshHistory = createInitialHistory();
    setSplits(DEFAULT_SPLITS);
    setHistory(freshHistory);
    setActiveSplitId('push');
    setDraftsBySplit({});
    setConfirmResetStep(false);
    showToast('Routine and baseline logs reset to default');
  };

  // ============================================================================
  // DERIVED HISTORY DATA
  // ============================================================================

  const allLoggedExerciseNames = useMemo(() => {
    const names = new Set();
    splits.forEach((s) => s.exercises.forEach((ex) => names.add(ex.name)));
    history.forEach((w) => w.exercises.forEach((ex) => names.add(ex.name)));
    return Array.from(names).sort();
  }, [splits, history]);

  const sortedHistory = useMemo(() => {
    return [...history].sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [history]);

  // Progression list when a single exercise is selected in History filter
  const singleExerciseProgression = useMemo(() => {
    if (selectedExerciseFilter === 'ALL') return [];
    const entries = [];
    sortedHistory.forEach((workout) => {
      const match = workout.exercises.find(
        (ex) => ex.name.toLowerCase() === selectedExerciseFilter.toLowerCase()
      );
      if (match) {
        const topWeight = Math.max(
          ...match.sets.map((s) => parseFloat(s.weight) || 0)
        );
        entries.push({
          workoutId: workout.id,
          date: workout.date,
          splitName: workout.splitName,
          sets: match.sets,
          unit: match.unit || 'kg',
          mode: match.mode || 'single',
          topWeight,
        });
      }
    });
    return entries;
  }, [sortedHistory, selectedExerciseFilter]);

  const todayFormatted = useMemo(() => {
    return new Date().toLocaleDateString('en-GB', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
  }, []);

  // ============================================================================
  // RENDER
  // ============================================================================

  return (
    <div className="min-h-screen w-full bg-zinc-950 text-zinc-100 flex justify-center overflow-x-hidden selection:bg-emerald-500/30">
      {/* Mobile-first centered container */}
      <div className="w-full max-w-md min-h-screen bg-zinc-950 flex flex-col relative border-x border-zinc-900/80 shadow-2xl">
        {/* Floating Toast Feedback */}
        {toast && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-sm pointer-events-none">
            <div
              className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl border backdrop-blur-md text-sm font-medium transition-all ${
                toast.type === 'error'
                  ? 'bg-rose-950/90 border-rose-500/50 text-rose-100'
                  : 'bg-emerald-950/95 border-emerald-500/50 text-emerald-100'
              }`}
            >
              {toast.type === 'error' ? (
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              )}
              <span>{toast.message}</span>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 1: LOG WORKOUT VIEW                                            */}
        {/* ================================================================== */}
        {activeTab === 'log' && (
          <>
            {/* Sticky Top Header */}
            <header className="sticky top-0 z-30 bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800/90 px-4 pt-3 pb-3">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-400">
                    <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{todayFormatted}</span>
                    <span className="text-zinc-600">•</span>
                    <span className="text-emerald-400 font-semibold">
                      {completedSetsStats.completed}/{completedSetsStats.total}{' '}
                      sets
                    </span>
                  </div>
                  <h1 className="text-lg font-bold tracking-tight text-white">
                    {currentSplit?.name} Session
                  </h1>
                </div>

                <button
                  type="button"
                  onClick={handleFinishAndSaveWorkout}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.98] text-zinc-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-1.5 shrink-0"
                >
                  <Check className="w-4 h-4 stroke-[2.75]" />
                  <span>Finish & Save</span>
                </button>
              </div>

              {/* Split Selector Pills */}
              <div className="grid grid-cols-4 gap-1.5 bg-zinc-900 p-1 rounded-xl border border-zinc-800">
                {splits.map((split) => {
                  const isActive = split.id === currentSplit?.id;
                  return (
                    <button
                      key={split.id}
                      type="button"
                      onClick={() => setActiveSplitId(split.id)}
                      className={`min-h-[40px] px-1.5 py-1.5 rounded-lg text-xs font-bold transition-all truncate ${
                        isActive
                          ? 'bg-zinc-800 text-emerald-400 shadow-sm border border-emerald-500/30'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {split.name === 'Upper Accessory'
                        ? 'Upper Acc'
                        : split.name}
                    </button>
                  );
                })}
              </div>
            </header>

            {/* Exercise Cards List */}
            <main className="flex-1 px-3.5 pt-4 pb-28 space-y-4">
              {currentSplit?.exercises.map((exercise) => {
                const badge = getModeBadge(exercise.mode);
                const lastSession = findLastSessionForExercise(
                  history,
                  exercise.name
                );
                const sets = currentSplitDraft[exercise.id] || [];
                const allSetsDone =
                  sets.length > 0 && sets.every((s) => s.completed);

                return (
                  <section
                    key={exercise.id}
                    className={`rounded-2xl border transition-colors overflow-hidden ${
                      allSetsDone
                        ? 'bg-zinc-900/90 border-emerald-500/40'
                        : 'bg-zinc-900/80 border-zinc-800'
                    }`}
                  >
                    {/* Card Header */}
                    <div className="p-3.5 pb-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="text-base font-bold text-white leading-snug">
                          {exercise.name}
                        </h2>
                        {exercise.id.startsWith('custom-') && (
                          <button
                            type="button"
                            onClick={() =>
                              handleRemoveExerciseFromSplit(
                                exercise.id,
                                exercise.name
                              )
                            }
                            aria-label={`Remove ${exercise.name}`}
                            className="p-2 -mr-1.5 -mt-1 text-zinc-500 hover:text-rose-400 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      {/* Badges Row */}
                      <div className="flex flex-wrap items-center gap-1.5 mt-2">
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${badge.classes}`}
                        >
                          {badge.label}
                        </span>
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700/80">
                          Target: {exercise.targetReps}
                        </span>
                      </div>

                      {/* Last Session Reference Banner */}
                      <div className="mt-2.5 px-3 py-2 rounded-xl bg-zinc-950/80 border border-zinc-800/90 flex items-center justify-between gap-2 text-xs">
                        <span className="text-zinc-400 font-medium shrink-0">
                          Last session:
                        </span>
                        {lastSession ? (
                          <span className="text-zinc-200 font-mono font-medium truncate">
                            {lastSession.sets
                              .map(
                                (s) =>
                                  `${s.weight}${
                                    exercise.unit === 'pin' ? 'p' : 'kg'
                                  }×${s.reps}`
                              )
                              .join(' · ')}
                          </span>
                        ) : (
                          <span className="text-zinc-500 italic">
                            First time logging
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Column Headers */}
                    <div className="grid grid-cols-[36px_1fr_84px_76px_48px] gap-1.5 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-500 border-t border-zinc-800/60">
                      <div className="text-center">Set</div>
                      <div>Prev</div>
                      <div className="text-center">
                        {exercise.unit === 'pin' ? 'Pin' : 'Weight'}
                      </div>
                      <div className="text-center">Reps</div>
                      <div className="text-center">Done</div>
                    </div>

                    {/* Set Rows */}
                    <div className="divide-y divide-zinc-800/60">
                      {sets.map((setItem, index) => {
                        const prevRef = lastSession?.sets?.[index];
                        return (
                          <div
                            key={setItem.id}
                            className={`grid grid-cols-[36px_1fr_84px_76px_48px] items-center gap-1.5 px-3.5 py-2 transition-colors ${
                              setItem.completed
                                ? 'bg-emerald-500/12'
                                : 'bg-transparent'
                            }`}
                          >
                            {/* Set Number / Long-press or tap delete when >1 set */}
                            <div className="flex flex-col items-center justify-center">
                              <span
                                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                                  setItem.completed
                                    ? 'bg-emerald-500/20 text-emerald-300'
                                    : 'bg-zinc-800 text-zinc-300'
                                }`}
                              >
                                {index + 1}
                              </span>
                            </div>

                            {/* Previous Reference */}
                            <div className="text-xs font-mono text-zinc-400 truncate pr-1">
                              {prevRef
                                ? `${prevRef.weight}${
                                    exercise.unit === 'pin' ? 'p' : ''
                                  }×${prevRef.reps}`
                                : '—'}
                            </div>

                            {/* Weight Input */}
                            <div>
                              <input
                                type="text"
                                inputMode="decimal"
                                pattern="[0-9]*[.,]?[0-9]*"
                                aria-label={`Set ${index + 1} weight`}
                                placeholder={String(exercise.defaultWeight)}
                                value={setItem.weight}
                                onChange={(e) =>
                                  handleSetFieldChange(
                                    exercise.id,
                                    setItem.id,
                                    'weight',
                                    e.target.value
                                  )
                                }
                                className={`w-full min-h-[44px] px-2 rounded-xl text-center font-mono text-base font-bold border outline-none transition-all ${
                                  setItem.completed
                                    ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-100'
                                    : 'bg-zinc-950 border-zinc-700/90 text-white focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20'
                                }`}
                              />
                            </div>

                            {/* Reps Input */}
                            <div>
                              <input
                                type="text"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                aria-label={`Set ${index + 1} reps`}
                                placeholder={
                                  prevRef?.reps
                                    ? String(prevRef.reps)
                                    : exercise.targetReps
                                        .split('-')[0]
                                        ?.replace(/^\d+x/, '') || '8'
                                }
                                value={setItem.reps}
                                onChange={(e) =>
                                  handleSetFieldChange(
                                    exercise.id,
                                    setItem.id,
                                    'reps',
                                    e.target.value
                                  )
                                }
                                className={`w-full min-h-[44px] px-2 rounded-xl text-center font-mono text-base font-bold border outline-none transition-all ${
                                  setItem.completed
                                    ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-100'
                                    : 'bg-zinc-950 border-zinc-700/90 text-white focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20'
                                }`}
                              />
                            </div>

                            {/* Tap-to-Complete Checkmark Button */}
                            <div className="flex justify-center">
                              <button
                                type="button"
                                onClick={() =>
                                  handleToggleSetComplete(exercise, setItem)
                                }
                                aria-label={`Mark set ${index + 1} complete`}
                                className={`w-[44px] h-[44px] rounded-xl flex items-center justify-center transition-all active:scale-90 ${
                                  setItem.completed
                                    ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/25'
                                    : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-400 border border-zinc-700'
                                }`}
                              >
                                <Check className="w-5 h-5 stroke-[2.75]" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Card Footer: + Add Set & Remove Last Set */}
                    <div className="px-3.5 py-2.5 bg-zinc-950/40 border-t border-zinc-800/70 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleAddSet(exercise)}
                        className="min-h-[44px] px-3.5 py-2 rounded-xl bg-zinc-800/90 hover:bg-zinc-800 active:scale-[0.98] text-zinc-200 text-xs font-bold flex items-center gap-1.5 border border-zinc-700/70 transition-all"
                      >
                        <Plus className="w-4 h-4 text-emerald-400" />
                        <span>Add Set</span>
                      </button>

                      {sets.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            handleDeleteSet(
                              exercise.id,
                              sets[sets.length - 1].id
                            )
                          }
                          className="min-h-[44px] px-3 py-2 rounded-xl text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 text-xs font-semibold flex items-center gap-1 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove Set</span>
                        </button>
                      )}
                    </div>
                  </section>
                );
              })}

              {/* Add Custom Exercise Section */}
              {!showAddExercise ? (
                <button
                  type="button"
                  onClick={() => setShowAddExercise(true)}
                  className="w-full min-h-[48px] py-3.5 px-4 rounded-2xl border border-dashed border-zinc-700 hover:border-emerald-500/60 bg-zinc-900/40 hover:bg-zinc-900 text-zinc-300 font-bold text-sm flex items-center justify-center gap-2 transition-all"
                >
                  <Plus className="w-4 h-4 text-emerald-400" />
                  <span>Add Exercise to {currentSplit?.name}</span>
                </button>
              ) : (
                <form
                  onSubmit={handleAddCustomExercise}
                  className="p-4 rounded-2xl bg-zinc-900 border border-emerald-500/40 space-y-3.5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white">
                      New Exercise ({currentSplit?.name})
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowAddExercise(false)}
                      className="text-xs font-semibold text-zinc-400 hover:text-white px-2 py-1"
                    >
                      Cancel
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1">
                      Exercise Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Cable Flyes"
                      value={newExName}
                      onChange={(e) => setNewExName(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-zinc-950 border border-zinc-700 text-white text-sm outline-none focus:border-emerald-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1">
                      Load Type
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { id: 'single', label: 'Single (kg)' },
                        { id: 'pair', label: 'Pair (kg)' },
                        { id: 'pin', label: 'Machine Pin' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setNewExMode(opt.id)}
                          className={`min-h-[44px] px-2 rounded-xl text-xs font-bold border transition-all ${
                            newExMode === opt.id
                              ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                              : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-400 mb-1">
                        Default {newExMode === 'pin' ? 'Pin' : 'Weight (kg)'}
                      </label>
                      <input
                        type="text"
                        inputMode="decimal"
                        placeholder="20"
                        value={newExWeight}
                        onChange={(e) => setNewExWeight(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 rounded-xl bg-zinc-950 border border-zinc-700 text-white font-mono text-sm outline-none focus:border-emerald-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-400 mb-1">
                        Target Sets × Reps
                      </label>
                      <input
                        type="text"
                        placeholder="3x10-12"
                        value={newExTargetReps}
                        onChange={(e) => setNewExTargetReps(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 rounded-xl bg-zinc-950 border border-zinc-700 text-white text-sm outline-none focus:border-emerald-400"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[46px] rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm transition-all"
                  >
                    Save Exercise
                  </button>
                </form>
              )}
            </main>
          </>
        )}

        {/* ================================================================== */}
        {/* TAB 2: HISTORY & PROGRESSION VIEW                                  */}
        {/* ================================================================== */}
        {activeTab === 'history' && (
          <>
            <header className="sticky top-0 z-30 bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800/90 px-4 pt-4 pb-3.5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h1 className="text-lg font-bold text-white">
                    Workout History
                  </h1>
                  <p className="text-xs text-zinc-400">
                    {sortedHistory.length} total session
                    {sortedHistory.length === 1 ? '' : 's'} logged
                  </p>
                </div>
                <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Award className="w-5 h-5" />
                </div>
              </div>

              {/* Exercise Filter Dropdown */}
              <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                  <Filter className="w-4 h-4 text-zinc-400" />
                </div>
                <select
                  aria-label="Filter history by exercise"
                  value={selectedExerciseFilter}
                  onChange={(e) => setSelectedExerciseFilter(e.target.value)}
                  className="w-full min-h-[44px] pl-9 pr-8 rounded-xl bg-zinc-900 border border-zinc-700 text-sm font-semibold text-zinc-100 outline-none focus:border-emerald-400 appearance-none"
                >
                  <option value="ALL">All Completed Sessions</option>
                  {allLoggedExerciseNames.map((name) => (
                    <option key={name} value={name}>
                      Progression: {name}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                  <ChevronDown className="w-4 h-4 text-zinc-400" />
                </div>
              </div>
            </header>

            <main className="flex-1 px-3.5 pt-4 pb-28 space-y-3.5">
              {/* Single Exercise Progression View */}
              {selectedExerciseFilter !== 'ALL' ? (
                singleExerciseProgression.length === 0 ? (
                  <div className="p-8 text-center rounded-2xl bg-zinc-900/60 border border-zinc-800 text-zinc-400 text-sm">
                    No logged sets found for{' '}
                    <strong className="text-white">
                      {selectedExerciseFilter}
                    </strong>{' '}
                    yet.
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="px-3.5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between">
                      <span className="text-xs font-semibold text-emerald-200">
                        Personal Best Load
                      </span>
                      <span className="text-sm font-mono font-bold text-emerald-400">
                        {Math.max(
                          ...singleExerciseProgression.map((e) => e.topWeight)
                        )}{' '}
                        {singleExerciseProgression[0]?.unit === 'pin'
                          ? 'pin'
                          : 'kg'}
                      </span>
                    </div>

                    {singleExerciseProgression.map((entry) => (
                      <div
                        key={entry.workoutId}
                        className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-zinc-300">
                            {formatDisplayDate(entry.date)}
                          </span>
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-400">
                            {entry.splitName}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {entry.sets.map((s, idx) => (
                            <div
                              key={idx}
                              className="px-3 py-1.5 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-xs"
                            >
                              <span className="text-zinc-500 mr-1.5">
                                #{idx + 1}
                              </span>
                              <span className="text-white font-bold">
                                {s.weight}
                                {entry.unit === 'pin' ? 'p' : 'kg'}
                              </span>
                              <span className="text-zinc-400"> × {s.reps}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )
              ) : sortedHistory.length === 0 ? (
                <div className="p-8 text-center rounded-2xl bg-zinc-900/60 border border-zinc-800 text-zinc-400 text-sm">
                  No workouts saved yet. Complete a session in the Log Workout
                  tab!
                </div>
              ) : (
                /* Chronological Grouped Sessions */
                sortedHistory.map((workout) => {
                  const isExpanded = !!expandedWorkoutIds[workout.id];
                  const totalSets = workout.exercises.reduce(
                    (acc, ex) => acc + (ex.sets?.length || 0),
                    0
                  );

                  return (
                    <div
                      key={workout.id}
                      className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedWorkoutIds((prev) => ({
                            ...prev,
                            [workout.id]: !prev[workout.id],
                          }))
                        }
                        className="w-full min-h-[64px] p-4 flex items-center justify-between text-left active:bg-zinc-800/60 transition-colors"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-base font-bold text-white">
                              {workout.splitName}
                            </span>
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                              {workout.exercises.length} exercises • {totalSets}{' '}
                              sets
                            </span>
                          </div>
                          <p className="text-xs text-zinc-400 mt-1">
                            {formatDisplayDate(workout.date)}
                          </p>
                        </div>
                        <div className="w-9 h-9 rounded-xl bg-zinc-800 flex items-center justify-center text-zinc-300 shrink-0">
                          {isExpanded ? (
                            <ChevronUp className="w-5 h-5" />
                          ) : (
                            <ChevronDown className="w-5 h-5" />
                          )}
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="px-4 pb-4 pt-1 border-t border-zinc-800/80 divide-y divide-zinc-800/60">
                          {workout.exercises.map((ex, idx) => (
                            <div
                              key={idx}
                              className="py-2.5 first:pt-2 last:pb-0"
                            >
                              <div className="flex items-center justify-between gap-2 mb-1.5">
                                <span className="text-sm font-bold text-zinc-100">
                                  {ex.name}
                                </span>
                                <span className="text-[10px] font-semibold text-zinc-400 uppercase">
                                  {ex.mode === 'pair'
                                    ? 'Pair'
                                    : ex.mode === 'pin'
                                    ? 'Pin'
                                    : 'Single'}
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {ex.sets.map((s, sIdx) => (
                                  <span
                                    key={sIdx}
                                    className="px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-200"
                                  >
                                    {s.weight}
                                    {ex.unit === 'pin' ? 'p' : 'kg'} × {s.reps}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </main>
          </>
        )}

        {/* ================================================================== */}
        {/* TAB 3: BACKUP & SETUP VIEW                                         */}
        {/* ================================================================== */}
        {activeTab === 'settings' && (
          <>
            <header className="sticky top-0 z-30 bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800/90 px-4 py-4">
              <h1 className="text-lg font-bold text-white">Backup & Setup</h1>
              <p className="text-xs text-zinc-400">
                Keep your training logs portable and safe on your device
              </p>
            </header>

            <main className="flex-1 px-4 pt-4 pb-28 space-y-4">
              {/* Storage Status Card */}
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <Sparkles className="w-4 h-4" />
                  <span>Auto-Save Active (Device Storage)</span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Every set you check off, custom exercise you add, and finished
                  workout is saved immediately to your phone&apos;s local
                  browser storage.
                </p>
              </div>

              {/* JSON Backup & Restore */}
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
                <h2 className="text-sm font-bold text-white">
                  Data Portability
                </h2>
                <p className="text-xs text-zinc-400">
                  Export a JSON backup file to save in iCloud/Google Drive, or
                  restore from a previous backup.
                </p>

                <button
                  type="button"
                  onClick={handleExportJSON}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-zinc-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/15 transition-all"
                >
                  <Download className="w-4 h-4 stroke-[2.5]" />
                  <span>Export JSON Backup</span>
                </button>

                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json,application/json"
                    onChange={handleImportJSON}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 active:scale-[0.99] text-zinc-100 font-bold text-sm flex items-center justify-center gap-2 border border-zinc-700 transition-all"
                  >
                    <Upload className="w-4 h-4 text-sky-400" />
                    <span>Import JSON Backup</span>
                  </button>
                </div>
              </div>

              {/* Reset Routine Section */}
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
                <h2 className="text-sm font-bold text-white">
                  Routine Management
                </h2>
                <p className="text-xs text-zinc-400">
                  Restore the original 4 splits (Push, Pull, Legs, Upper
                  Accessory) and default starting weights.
                </p>

                {!confirmResetStep ? (
                  <button
                    type="button"
                    onClick={() => setConfirmResetStep(true)}
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold text-sm flex items-center justify-center gap-2 transition-all"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset to Default Routine</span>
                  </button>
                ) : (
                  <div className="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 space-y-3">
                    <p className="text-xs font-semibold text-rose-200">
                      Are you sure? This will overwrite any custom exercises and
                      reset logs to the starter baseline.
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmResetStep(false)}
                        className="min-h-[44px] rounded-xl bg-zinc-800 text-zinc-200 font-bold text-xs"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleResetToDefault}
                        className="min-h-[44px] rounded-xl bg-rose-500 text-white font-bold text-xs"
                      >
                        Yes, Reset All
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </main>
          </>
        )}

        {/* ================================================================== */}
        {/* BOTTOM STICKY NAVIGATION BAR                                       */}
        {/* ================================================================== */}
        <nav
          aria-label="Primary Navigation"
          className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-40 bg-zinc-950/95 backdrop-blur-md border-t border-zinc-800/90 px-3 pt-2 pb-[max(0.65rem,env(safe-area-inset-bottom))]"
        >
          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab('log')}
              className={`min-h-[48px] rounded-xl flex flex-col items-center justify-center gap-1 transition-all ${
                activeTab === 'log'
                  ? 'bg-emerald-500/15 text-emerald-400 font-bold'
                  : 'text-zinc-400 hover:text-zinc-200 font-medium'
              }`}
            >
              <Dumbbell className="w-5 h-5" />
              <span className="text-[11px]">Log Workout</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className={`min-h-[48px] rounded-xl flex flex-col items-center justify-center gap-1 transition-all ${
                activeTab === 'history'
                  ? 'bg-emerald-500/15 text-emerald-400 font-bold'
                  : 'text-zinc-400 hover:text-zinc-200 font-medium'
              }`}
            >
              <History className="w-5 h-5" />
              <span className="text-[11px]">History</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`min-h-[48px] rounded-xl flex flex-col items-center justify-center gap-1 transition-all ${
                activeTab === 'settings'
                  ? 'bg-emerald-500/15 text-emerald-400 font-bold'
                  : 'text-zinc-400 hover:text-zinc-200 font-medium'
              }`}
            >
              <Settings className="w-5 h-5" />
              <span className="text-[11px]">Backup & Setup</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
