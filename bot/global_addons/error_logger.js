export function logError(scope,error){console.error(JSON.stringify({time:new Date().toISOString(),scope,code:error?.code??'ERROR',type:error?.name??'Error'}))}
export class AppError extends Error{constructor(message,status=400){super(message);this.status=status}}
