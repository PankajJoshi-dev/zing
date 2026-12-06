/**
 * Error type for failures that should be represented in the WebSocket protocol.
 */
export class WsError extends Error {
  constructor(message, code = 'WS_ERROR') {
    super(message);
    this.name = 'WsError';
    this.code = code;
  }
}

