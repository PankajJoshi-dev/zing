// Keep these event names in sync with client/src/constants/events.js.
export const EVENTS = Object.freeze({
  ROOM_CREATE: 'room:create',
  ROOM_JOIN: 'room:join',
  ROOM_LEAVE: 'room:leave',
  PEER_JOINED: 'peer:joined',
  PEER_LEFT: 'peer:left',
  SIGNAL_OFFER: 'signal:offer',
  SIGNAL_ANSWER: 'signal:answer',
  SIGNAL_ICE_CANDIDATE: 'signal:ice-candidate',
  ERROR: 'error',
});

