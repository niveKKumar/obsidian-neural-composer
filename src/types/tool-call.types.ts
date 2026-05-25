export type ToolCallRequest = {
  id: string
  name: string
  arguments?: string
  /**
   * Gemini thinking models (2.5+) attach a thought_signature to every
   * FunctionCallPart. It must be re-sent verbatim when the function call
   * appears in the conversation history, or the API returns a 400 error.
   */
  thought_signature?: string
}

export type ToolCallResponse =
  | {
      status:
        | ToolCallResponseStatus.PendingApproval
        | ToolCallResponseStatus.Rejected
        | ToolCallResponseStatus.Running
    }
  | {
      status: ToolCallResponseStatus.Success
      data: {
        type: 'text'
        text: string
      }
    }
  | {
      status: ToolCallResponseStatus.Error
      error: string
    }
  | {
      status: ToolCallResponseStatus.Aborted
    }

export enum ToolCallResponseStatus {
  PendingApproval = 'pending_approval',
  Rejected = 'rejected',
  Running = 'running',
  Success = 'success',
  Error = 'error',
  Aborted = 'aborted',
}
