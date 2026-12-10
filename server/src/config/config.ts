export default {
  logger: {
    level: 'debug',
    transport: ['file', 'console'],
    exceptionFile: 'logs/exception.log',
    logFile: 'logs/console.log',
  },
  middlewares: {
    pre: [{ __ssdGlobalMiddlewares__: 'bookAPisMiddleWare' }],
    post: [],
    sequences: {},
  },
  ids: { enabled: true, issuerURL: 'https://ids.neutrinos.co' },
};
