import Redux from '../../vendor/redux-runtime.js';

function items(state = [], { type, payload }) {
  switch (type) {
    case 'items/save':
      return state.some(item => item.id === payload.id)
        ? state.map(item => item.id === payload.id ? payload : item)
        : [...state, payload];
    case 'items/delete':
      return state.filter(item => item.id !== payload);
    default:
      return state;
  }
}

function posts(state = [], { type, payload }) {
  switch (type) {
    case 'posts/add': return [payload, ...state];
    case 'posts/delete': return state.filter(post => post.id !== payload);
    default: return state;
  }
}

export default Redux.combineReducers({ items, posts });
