import { ErrorMapCtx, z, ZodIssueCode, ZodIssueOptionalMessage } from "zod";

const customErrorMap: z.ZodErrorMap = (
  issue: ZodIssueOptionalMessage,
  ctx: ErrorMapCtx,
) => {
  switch (issue.code) {
    case ZodIssueCode.invalid_type:
      if (issue.received === "undefined" || issue.received === "null") {
        return { message: "This field is required" };
      }
      if (issue.expected === "string") {
        return { message: "Please enter text" };
      }
      if (issue.expected === "number") {
        return { message: "Please enter a number" };
      }
      return { message: `Invalid value type` };

    case ZodIssueCode.too_small:
      if (issue.type === "string") {
        return { message: `Minimum ${issue.minimum} characters required` };
      }
      if (issue.type === "number") {
        return {
          message: `Number must be greater than or equal to ${issue.minimum}`,
        };
      }
      return { message: `Value is too small` };

    case ZodIssueCode.too_big:
      if (issue.type === "string") {
        return { message: `Maximum ${issue.maximum} characters allowed` };
      }
      if (issue.type === "number") {
        return {
          message: `Number must be less than or equal to ${issue.maximum}`,
        };
      }
      return { message: `Value is too large` };

    case ZodIssueCode.invalid_string:
      if (issue.validation === "email") {
        return { message: "Please enter a valid email address" };
      }
      if (issue.validation === "url") {
        return { message: "Please enter a valid URL" };
      }
      return { message: "Invalid text format" };

    case ZodIssueCode.invalid_date:
      return { message: "Please enter a valid date" };

    case ZodIssueCode.custom:
      return { message: issue.message || "Invalid value" };

    default:
      return { message: ctx.defaultError };
  }
};

export { customErrorMap };
