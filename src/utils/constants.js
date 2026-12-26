export const GAME_STATUS = {
  STARTED: 'STARTED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
};

export const ROUND_STATUS = {
  WINNER: 'WINNER',
  PLAYED: 'PLAYED',
  FIRST_DROP: 'FIRST_DROP',
  MIDDLE_DROP: 'MIDDLE_DROP',
  FULL_COUNT: 'FULL_COUNT',
};

// Default points pre-filled in the round form; change to match your house rules
export const DEFAULT_ROUND_POINTS = {
  WINNER: 0,
  FIRST_DROP: 20,
  MIDDLE_DROP: 40,
  FULL_COUNT: 80,
};

export const GAME_STATUS_LABEL = {
  STARTED: 'Not started',
  IN_PROGRESS: 'In progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

export const ROUND_STATUS_LABEL = {
  WINNER: 'Winner',
  PLAYED: 'Played',
  FIRST_DROP: 'First drop',
  MIDDLE_DROP: 'Middle drop',
  FULL_COUNT: 'Full count',
};

// Short tags shown next to a score in the rounds grid. PLAYED has none, so plain scores stay clean.
export const ROUND_STATUS_SHORT = {
  WINNER: 'W',
  FIRST_DROP: 'FD',
  MIDDLE_DROP: 'MD',
  FULL_COUNT: 'FC',
};

