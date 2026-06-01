export const ACTIONS = {
  TOGGLE: 'TOGGLE_FAVOURITE',
  RESTORE: 'RESTORE_FAVOURITES',
};

/**
 * @param {Set} state - Set of favourite photo IDs
 * @param {{ type: string, payload: any }} action
 */
export function favouritesReducer(state, action) {
  switch (action.type) {
    case ACTIONS.TOGGLE: {
      const next = new Set(state);
      if (next.has(action.payload)) {
        next.delete(action.payload);
      } else {
        next.add(action.payload);
      }
      
      localStorage.setItem('fav_photos', JSON.stringify([...next]));
      return next;
    }
    case ACTIONS.RESTORE: {
      return new Set(action.payload);
    }
    default:
      return state;
  }
}
