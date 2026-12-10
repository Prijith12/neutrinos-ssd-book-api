export default {
  logger: {
    level: 'debug',
    transport: ['file', 'console'],
    exceptionFile: 'logs/exception.log',
    logFile: 'logs/console.log',
  },
  middlewares: {
    pre: [
      { ids: 'hrefstart' },
      { __ssdGlobalMiddlewares__: 'sd_7EmxxOk703exD5hF' },
      { __ssdGlobalMiddlewares__: 'cors' },
    ],
    post: [],
    sequences: {
      IDSAuthroizedAPIs: { pre: [{ ids: 'Authorize' }], post: [] },
      isAdminMiddleware: { pre: [], post: [] },
    },
  },
  ids: {
    client_id: 'rOAujS4QhK9E0NTp_v5B8',
    client_secret:
      'P_lIx0LoV1utWCI11kgTdTRQ8Cr2zgF8BAungUXy_Lczz1lylUbJRT3VCtngASpPlYM8k2EcBLiIMBTNaYRbFA',
    issuerURL: 'https://ids.neutrinos.co',
    enabled: true,
  },
};
