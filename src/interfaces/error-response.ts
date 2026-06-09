import type MessageResponse from "./message-response.js";

type ErrorResponse = MessageResponse & {stack? : string}

export default ErrorResponse
