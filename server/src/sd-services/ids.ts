// _neu_generated_code__dont_modify_directly_
let instance = null;
//CORE_REFERENCE_IMPORTS
//append_imports_start

import cookieParser from 'cookie-parser'; //_splitter_
import * as crypto from 'crypto'; //_splitter_
import { dirname } from 'path'; //_splitter_
import * as url from 'url'; //_splitter_
import { fileURLToPath } from 'url'; //_splitter_
import * as settings from '../config/config'; //_splitter_
import { Middleware } from '../middleware/Middleware'; //_splitter_
import { SDBaseService } from '../services/SDBaseService'; //_splitter_
import { TracerService } from '../services/TracerService'; //_splitter_
import log from '../utils/Logger'; //_splitter_
import * as sd_Tv3x9iNYaH9go749 from './idsutil'; //_splitter_
//append_imports_end
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
export class ids {
  private sdService = new SDBaseService();
  private tracerService = new TracerService();
  private app;
  private serviceBasePath: string;
  private generatedMiddlewares: Object;
  private serviceName: string;

  private globalTimers: any;
  private constructor(
    app,
    generatedeMiddlewares,
    routeCall,
    middlewareCall,
    globalTimers
  ) {
    this.serviceName = 'ids';
    this.app = app;
    this.serviceBasePath = this.app.settings.base;
    this.generatedMiddlewares = generatedeMiddlewares;
    this.globalTimers = globalTimers;
  }

  static getInstance(
    app?,
    generatedeMiddlewares?,
    routeCall?,
    middlewareCall?,
    globalTimers?
  ) {
    if (!instance) {
      instance = new ids(
        app,
        generatedeMiddlewares,
        routeCall,
        middlewareCall,
        globalTimers
      );
    }
    instance.mountCalls(routeCall, middlewareCall);
    return instance;
  }

  private mountCalls(routeCall, middlewareCall) {
    if (routeCall) {
      this.mountAllPaths();
      this.mountAllListeners();
    }
    if (middlewareCall) {
      this.generatedMiddlewares[this.serviceName] = {};
      this.mountAllMiddlewares();
      this.mountTimers();
    }
  }

  async mountAllListeners() {
    //append_listeners
  }

  async mountTimers() {
    //appendnew_flow_ids_TimerStart
  }

  private mountAllMiddlewares() {
    log.debug('mounting all middlewares for service :: ids');
    let mw_hrefstart: Middleware = new Middleware(
      this.serviceName,
      'hrefstart',
      async (req, res, next) => {
        let bh = {};
        try {
          bh = this.sdService.__constructDefault({ local: {} }, req, res, next);
          let parentSpanInst = null;
          bh = await this.sd_LJpI5l3puUxCjo2w(bh, parentSpanInst);
          //appendnew_next_sd_Ao7MzHIT5xJzRPsv
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_Ao7MzHIT5xJzRPsv');
        }
      }
    );
    this.generatedMiddlewares[this.serviceName]['hrefstart'] = mw_hrefstart;
    let mw_Authorize: Middleware = new Middleware(
      this.serviceName,
      'Authorize',
      async (req, res, next) => {
        let bh = {};
        try {
          bh = this.sdService.__constructDefault({ local: {} }, req, res, next);
          let parentSpanInst = null;
          bh = await this.sd_jWwwmABeVh4gqGPR(bh, parentSpanInst);
          //appendnew_next_sd_vNCQjDtzmbDZsoKl
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_vNCQjDtzmbDZsoKl');
        }
      }
    );
    this.generatedMiddlewares[this.serviceName]['Authorize'] = mw_Authorize;
    //appendnew_flow_ids_MiddlewareStart
  }

  private mountAllPaths() {
    log.debug('mounting all paths for service :: ids');

    this.app['get'](
      `${this.serviceBasePath}/login`,
      cookieParser(),
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'pre',
        this.generatedMiddlewares
      ),

      async (req, res, next) => {
        let bh: any = {};
        try {
          bh = this.sdService.__constructDefault(
            { local: {}, input: {} },
            req,
            res,
            next
          );
          let parentSpanInst = null;
          bh = await this.sd_lJEttRG7hP8ZGWLb(bh, parentSpanInst);
          //appendnew_next_sd_8yPrEQYufv8X0Yb8
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_8yPrEQYufv8X0Yb8');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );

    this.app['get'](
      `${this.serviceBasePath}/login/cb`,
      cookieParser(),
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'pre',
        this.generatedMiddlewares
      ),

      async (req, res, next) => {
        let bh: any = {};
        try {
          bh = this.sdService.__constructDefault(
            { local: {}, input: {} },
            req,
            res,
            next
          );
          let parentSpanInst = null;
          bh = await this.sd_sdJeYZgRPrIO30M2(bh, parentSpanInst);
          //appendnew_next_sd_JO6E2rUZc1StTmJV
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_JO6E2rUZc1StTmJV');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );

    this.app['get'](
      `${this.serviceBasePath}/user/info`,
      cookieParser(),
      this.sdService.getMiddlesWaresBySequenceId(
        'IDSAuthroizedAPIs',
        'pre',
        this.generatedMiddlewares
      ),

      async (req, res, next) => {
        let bh: any = {};
        try {
          bh = this.sdService.__constructDefault(
            { local: {}, input: {} },
            req,
            res,
            next
          );
          let parentSpanInst = null;
          bh = await this.sd_wbwk0CYtHkk4KwSS(bh, parentSpanInst);
          //appendnew_next_sd_chGs3r9RLMLVUVdD
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_chGs3r9RLMLVUVdD');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        'IDSAuthroizedAPIs',
        'post',
        this.generatedMiddlewares
      )
    );

    this.app['get'](
      `${this.serviceBasePath}/logout`,
      cookieParser(),
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'pre',
        this.generatedMiddlewares
      ),

      async (req, res, next) => {
        let bh: any = {};
        try {
          bh = this.sdService.__constructDefault(
            { local: {}, input: {} },
            req,
            res,
            next
          );
          let parentSpanInst = null;
          bh = await this.sd_UFFFkGKCEWEPzVBL(bh, parentSpanInst);
          //appendnew_next_sd_9M0SpUuqq7kHVeNu
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_9M0SpUuqq7kHVeNu');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );

    this.app['get'](
      `${this.serviceBasePath}/logout/cb`,
      cookieParser(),
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'pre',
        this.generatedMiddlewares
      ),

      async (req, res, next) => {
        let bh: any = {};
        try {
          bh = this.sdService.__constructDefault(
            { local: {}, input: {} },
            req,
            res,
            next
          );
          let parentSpanInst = null;
          bh = await this.sd_q9hx4pAW5Pdn3ZQU(bh, parentSpanInst);
          //appendnew_next_sd_1tyn2TyGllerFUpH
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_1tyn2TyGllerFUpH');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );
    //appendnew_flow_ids_HttpIn
  }
  //   service flows_ids

  //appendnew_flow_ids_start

  async sd_lJEttRG7hP8ZGWLb(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_lJEttRG7hP8ZGWLb',
      parentSpanInst
    );
    try {
      bh.local.idsConfigured = false;
      if (
        settings.default.hasOwnProperty('ids') &&
        settings.default['ids'].hasOwnProperty('client_id') &&
        settings.default['ids'].hasOwnProperty('client_secret')
      ) {
        bh.local.idsConfigured = true;
      }
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_cxXPGcRRz9SR3y37(bh, parentSpanInst);
      //appendnew_next_sd_lJEttRG7hP8ZGWLb
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_lJEttRG7hP8ZGWLb',
        spanInst,
        'sd_lJEttRG7hP8ZGWLb'
      );
    }
  }

  async sd_cxXPGcRRz9SR3y37(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_cxXPGcRRz9SR3y37',
      parentSpanInst
    );
    try {
      if (
        this.sdService.operators['true'](
          bh.local.idsConfigured,
          undefined,
          undefined,
          undefined
        )
      ) {
        bh = await this.sd_ArECBOM8UjEF5zHw(bh, parentSpanInst);
      } else {
        bh = await this.sd_LgIOJkWoMVXC6SZZ(bh, parentSpanInst);
      }
      this.tracerService.sendData(spanInst, bh);

      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_cxXPGcRRz9SR3y37',
        spanInst,
        'sd_cxXPGcRRz9SR3y37'
      );
    }
  }

  async sd_ArECBOM8UjEF5zHw(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_ArECBOM8UjEF5zHw',
      parentSpanInst
    );
    try {
      bh.local.reqParams = {
        state: crypto.randomBytes(16).toString('hex'),
        nonce: crypto.randomBytes(16).toString('hex'),
        isMobile: bh.input.query.isMobile,
        redirectTo: bh.input.query.redirectTo,
      };
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_PwamTnkp86WHONQ5(bh, parentSpanInst);
      //appendnew_next_sd_ArECBOM8UjEF5zHw
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_ArECBOM8UjEF5zHw',
        spanInst,
        'sd_ArECBOM8UjEF5zHw'
      );
    }
  }

  async sd_PwamTnkp86WHONQ5(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_PwamTnkp86WHONQ5',
      parentSpanInst
    );
    try {
      let requestObject = bh.web.req;
      if (requestObject.session) {
        requestObject.session.data = bh.local.reqParams;
      }
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_V3lykHauRVFr6z6b(bh, parentSpanInst);
      //appendnew_next_sd_PwamTnkp86WHONQ5
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_PwamTnkp86WHONQ5',
        spanInst,
        'sd_PwamTnkp86WHONQ5'
      );
    }
  }

  async sd_V3lykHauRVFr6z6b(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_V3lykHauRVFr6z6b',
      parentSpanInst
    );
    try {
      const sd_Tv3x9iNYaH9go749Instance: sd_Tv3x9iNYaH9go749.idsutil =
        sd_Tv3x9iNYaH9go749.idsutil.getInstance();
      let outputVariables =
        await sd_Tv3x9iNYaH9go749Instance.getIDSClientInstance(
          spanInst,
          undefined
        );
      bh.input.client = outputVariables.input.clientInstance;

      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_mG3c70xh15GcFOLa(bh, parentSpanInst);
      //appendnew_next_sd_V3lykHauRVFr6z6b
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_V3lykHauRVFr6z6b',
        spanInst,
        'sd_V3lykHauRVFr6z6b'
      );
    }
  }

  async sd_mG3c70xh15GcFOLa(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_mG3c70xh15GcFOLa',
      parentSpanInst
    );
    try {
      const sd_Tv3x9iNYaH9go749Instance: sd_Tv3x9iNYaH9go749.idsutil =
        sd_Tv3x9iNYaH9go749.idsutil.getInstance();
      let outputVariables =
        await sd_Tv3x9iNYaH9go749Instance.getAuthorizationParams(
          spanInst,
          undefined
        );
      bh.input.authParams = outputVariables.input.authParams;

      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_rGFgcahnxUXK9Wue(bh, parentSpanInst);
      //appendnew_next_sd_mG3c70xh15GcFOLa
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_mG3c70xh15GcFOLa',
        spanInst,
        'sd_mG3c70xh15GcFOLa'
      );
    }
  }

  async sd_rGFgcahnxUXK9Wue(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_rGFgcahnxUXK9Wue',
      parentSpanInst
    );
    try {
      const authorizationRequest = Object.assign(
        {
          redirect_uri: url.resolve(bh.web.req.href, '/api/login/cb'),
          scope: 'openid profile email address phone user',
          state: bh.local.reqParams.state,
          nonce: bh.local.reqParams.nonce,
          response_type: bh.input.client.response_types[0],
        },
        bh.input.authParams
      );

      bh.local.redirectHeaders = {
        location: bh.input.client.authorizationUrl(authorizationRequest),
      };

      this.tracerService.sendData(spanInst, bh);
      await this.sd_yJB3SpRa8B28Q9kw(bh, parentSpanInst);
      //appendnew_next_sd_rGFgcahnxUXK9Wue
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_rGFgcahnxUXK9Wue',
        spanInst,
        'sd_rGFgcahnxUXK9Wue'
      );
    }
  }

  async sd_yJB3SpRa8B28Q9kw(bh, parentSpanInst) {
    try {
      bh.web.res.set(bh.local.redirectHeaders);

      bh.web.res.status(302).send('redirecting');

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_yJB3SpRa8B28Q9kw');
    }
  }

  async sd_LgIOJkWoMVXC6SZZ(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_LgIOJkWoMVXC6SZZ',
      parentSpanInst
    );
    try {
      bh.local.res = {
        message:
          'IDS client not registered. Register on the Neutrinos Stuido and try again',
      };
      this.tracerService.sendData(spanInst, bh);
      await this.sd_B3dgYVa2dD23OVKD(bh, parentSpanInst);
      //appendnew_next_sd_LgIOJkWoMVXC6SZZ
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_LgIOJkWoMVXC6SZZ',
        spanInst,
        'sd_LgIOJkWoMVXC6SZZ'
      );
    }
  }

  async sd_B3dgYVa2dD23OVKD(bh, parentSpanInst) {
    try {
      bh.web.res.status(404).send(bh.local.res.message);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_B3dgYVa2dD23OVKD');
    }
  }

  async sd_LJpI5l3puUxCjo2w(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_LJpI5l3puUxCjo2w',
      parentSpanInst
    );
    try {
      const protocol =
        bh.input.headers['x-forwarded-proto'] || bh.web.req.protocol;
      const href =
        protocol + '://' + bh.web.req.get('Host') + bh.web.req.originalUrl;
      bh.web.req.href = href;
      this.tracerService.sendData(spanInst, bh);
      await this.sd_bmEUouOJhHdSzgad(bh, parentSpanInst);
      //appendnew_next_sd_LJpI5l3puUxCjo2w
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_LJpI5l3puUxCjo2w',
        spanInst,
        'sd_LJpI5l3puUxCjo2w'
      );
    }
  }

  async sd_bmEUouOJhHdSzgad(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_bmEUouOJhHdSzgad',
      parentSpanInst
    );
    try {
      bh.web.next();
      this.tracerService.sendData(spanInst, bh);

      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_bmEUouOJhHdSzgad',
        spanInst,
        'sd_bmEUouOJhHdSzgad'
      );
    }
  }

  async sd_sdJeYZgRPrIO30M2(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_sdJeYZgRPrIO30M2',
      parentSpanInst
    );
    try {
      let requestObject = bh.web.req;
      if (requestObject.session) {
        bh.input.sessionParams = JSON.parse(
          JSON.stringify(requestObject.session)
        );
      }

      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_CRHaRBsW8r35pZvJ(bh, parentSpanInst);
      //appendnew_next_sd_sdJeYZgRPrIO30M2
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_sdJeYZgRPrIO30M2',
        spanInst,
        'sd_sdJeYZgRPrIO30M2'
      );
    }
  }

  async sd_CRHaRBsW8r35pZvJ(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_CRHaRBsW8r35pZvJ',
      parentSpanInst
    );
    try {
      const sd_Tv3x9iNYaH9go749Instance: sd_Tv3x9iNYaH9go749.idsutil =
        sd_Tv3x9iNYaH9go749.idsutil.getInstance();
      let outputVariables =
        await sd_Tv3x9iNYaH9go749Instance.getIDSClientInstance(
          spanInst,
          undefined
        );
      bh.input.client = outputVariables.input.clientInstance;

      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_xSSnABMaLC51kG9y(bh, parentSpanInst);
      //appendnew_next_sd_CRHaRBsW8r35pZvJ
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_CRHaRBsW8r35pZvJ',
        spanInst,
        'sd_CRHaRBsW8r35pZvJ'
      );
    }
  }

  async sd_xSSnABMaLC51kG9y(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_xSSnABMaLC51kG9y',
      parentSpanInst
    );
    try {
      const params = bh.input.client.callbackParams(bh.web.req);
      let tokenset = await bh.input.client.callback(
        url.resolve(bh.web.req.href, 'cb'),
        params,
        {
          nonce: bh.input.sessionParams.data.nonce,
          state: bh.input.sessionParams.data.state,
        }
      );

      bh.local.redirectTo = bh.input.sessionParams.data.redirectTo;

      bh.local.userDetails = {
        tokenset: Object.assign({}, tokenset),
        userInfo: await bh.input.client.userinfo(tokenset['access_token']),
      };
      bh.local.userDetails['tokenset']['claims'] = Object.assign(
        {},
        tokenset.claims()
      );
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_f7j5q0K9Uod293hM(bh, parentSpanInst);
      //appendnew_next_sd_xSSnABMaLC51kG9y
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_xSSnABMaLC51kG9y',
        spanInst,
        'sd_xSSnABMaLC51kG9y'
      );
    }
  }

  async sd_f7j5q0K9Uod293hM(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_f7j5q0K9Uod293hM',
      parentSpanInst
    );
    try {
      let requestObject = bh.web.req;
      if (requestObject.session) {
        requestObject.session.data = bh.local.userDetails;
      }
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_myPXedQFAfIsN80t(bh, parentSpanInst);
      //appendnew_next_sd_f7j5q0K9Uod293hM
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_f7j5q0K9Uod293hM',
        spanInst,
        'sd_f7j5q0K9Uod293hM'
      );
    }
  }

  async sd_myPXedQFAfIsN80t(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_myPXedQFAfIsN80t',
      parentSpanInst
    );
    try {
      if (
        this.sdService.operators['se'](
          bh.input.sessionParams.data.isMobile,
          'true',
          undefined,
          undefined
        )
      ) {
        bh = await this.sd_drM9I7IEbySdWtHo(bh, parentSpanInst);
      } else {
        bh = await this.sd_5vC1rHlfEUYdwy42(bh, parentSpanInst);
      }
      this.tracerService.sendData(spanInst, bh);

      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_myPXedQFAfIsN80t',
        spanInst,
        'sd_myPXedQFAfIsN80t'
      );
    }
  }

  async sd_drM9I7IEbySdWtHo(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_drM9I7IEbySdWtHo',
      parentSpanInst
    );
    try {
      bh.local.htmlResponse = `
 <html>
   <script>
      let _timer;
      _timer = setInterval(() => {
                  if(window.webkit) {
                      window.webkit.messageHandlers.cordova_iab.postMessage(JSON.stringify({'auth': 'success'}));
                      clearInterval(_timer);
                  }
              }, 250);
      
   </script>
</html>`;
      this.tracerService.sendData(spanInst, bh);
      await this.sd_CHUOZUVwutSOCTmF(bh, parentSpanInst);
      //appendnew_next_sd_drM9I7IEbySdWtHo
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_drM9I7IEbySdWtHo',
        spanInst,
        'sd_drM9I7IEbySdWtHo'
      );
    }
  }

  async sd_CHUOZUVwutSOCTmF(bh, parentSpanInst) {
    try {
      bh.web.res.set({
        'Content-Security-Policy':
          "script-src 'sha256-wcX+PzUovy0uNFqMGCbbbzuT5v4aAxU9obFNyt6BHAQ='",
      });

      bh.web.res.status(200).send(bh.local.htmlResponse);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_CHUOZUVwutSOCTmF');
    }
  }

  async sd_5vC1rHlfEUYdwy42(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_5vC1rHlfEUYdwy42',
      parentSpanInst
    );
    try {
      bh.local.redirectHeaders = {
        location: bh.local.redirectTo,
      };
      this.tracerService.sendData(spanInst, bh);
      await this.sd_JabmS5w01cs7LHnr(bh, parentSpanInst);
      //appendnew_next_sd_5vC1rHlfEUYdwy42
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_5vC1rHlfEUYdwy42',
        spanInst,
        'sd_5vC1rHlfEUYdwy42'
      );
    }
  }

  async sd_JabmS5w01cs7LHnr(bh, parentSpanInst) {
    try {
      bh.web.res.set(bh.local.redirectHeaders);

      bh.web.res.status(302).send('Redirecting');

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_JabmS5w01cs7LHnr');
    }
  }

  async sd_wbwk0CYtHkk4KwSS(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_wbwk0CYtHkk4KwSS',
      parentSpanInst
    );
    try {
      let requestObject = bh.web.req;
      if (requestObject.session) {
        bh.local.session = JSON.parse(JSON.stringify(requestObject.session));
      }

      this.tracerService.sendData(spanInst, bh);
      await this.sd_Q9Rc1YZWsStxNgZp(bh, parentSpanInst);
      //appendnew_next_sd_wbwk0CYtHkk4KwSS
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_wbwk0CYtHkk4KwSS',
        spanInst,
        'sd_wbwk0CYtHkk4KwSS'
      );
    }
  }

  async sd_Q9Rc1YZWsStxNgZp(bh, parentSpanInst) {
    try {
      bh.web.res.status(200).send(bh.local.session.data.userInfo);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_Q9Rc1YZWsStxNgZp');
    }
  }

  async sd_05chjke5Q0RVseQj(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_05chjke5Q0RVseQj',
      parentSpanInst
    );
    try {
      bh.web.res.redirect('/api/login');
      this.tracerService.sendData(spanInst, bh);
      //appendnew_next_sd_05chjke5Q0RVseQj
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_05chjke5Q0RVseQj',
        spanInst,
        'sd_05chjke5Q0RVseQj'
      );
    }
  }

  async sd_UFFFkGKCEWEPzVBL(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_UFFFkGKCEWEPzVBL',
      parentSpanInst
    );
    try {
      let requestObject = bh.web.req;
      if (requestObject.session) {
        bh.local.sessionData = JSON.parse(
          JSON.stringify(requestObject.session)
        );
      }

      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_l4Alv718UiDlKyDI(bh, parentSpanInst);
      //appendnew_next_sd_UFFFkGKCEWEPzVBL
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_UFFFkGKCEWEPzVBL',
        spanInst,
        'sd_UFFFkGKCEWEPzVBL'
      );
    }
  }

  async sd_l4Alv718UiDlKyDI(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_l4Alv718UiDlKyDI',
      parentSpanInst
    );
    try {
      bh.local.sessionExists = false;
      if (
        bh.local.sessionData &&
        bh.local.sessionData.data &&
        bh.local.sessionData.data.tokenset
      ) {
        bh.local.sessionData['data']['redirectTo'] =
          bh.input.query['redirectTo'];
        bh.local.sessionData['data']['isMobile'] = bh.input.query['isMobile'];
        bh.local.sessionExists = true;
      } else {
        delete bh.local.sessionData['redirectTo'];
      }
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_VbijOYq3WPnZDmN0(bh, parentSpanInst);
      //appendnew_next_sd_l4Alv718UiDlKyDI
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_l4Alv718UiDlKyDI',
        spanInst,
        'sd_l4Alv718UiDlKyDI'
      );
    }
  }

  async sd_VbijOYq3WPnZDmN0(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_VbijOYq3WPnZDmN0',
      parentSpanInst
    );
    try {
      const sd_Tv3x9iNYaH9go749Instance: sd_Tv3x9iNYaH9go749.idsutil =
        sd_Tv3x9iNYaH9go749.idsutil.getInstance();
      let outputVariables =
        await sd_Tv3x9iNYaH9go749Instance.getIDSClientInstance(
          spanInst,
          undefined
        );
      bh.input.client = outputVariables.input.clientInstance;

      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_S0vNGnkRguvVDVpY(bh, parentSpanInst);
      //appendnew_next_sd_VbijOYq3WPnZDmN0
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_VbijOYq3WPnZDmN0',
        spanInst,
        'sd_VbijOYq3WPnZDmN0'
      );
    }
  }

  async sd_S0vNGnkRguvVDVpY(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_S0vNGnkRguvVDVpY',
      parentSpanInst
    );
    try {
      let unsatisfied = true;
      if (
        this.sdService.operators['true'](
          bh.local.sessionExists,
          undefined,
          undefined,
          undefined
        )
      ) {
        bh = await this.sd_suv9EUA5VLUToHXz(bh, parentSpanInst);
        unsatisfied = false;
      }
      if (unsatisfied) {
        bh = await this.sd_KSmgtzNjoarV5uKO(bh, parentSpanInst);
      }
      this.tracerService.sendData(spanInst, bh);

      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_S0vNGnkRguvVDVpY',
        spanInst,
        'sd_S0vNGnkRguvVDVpY'
      );
    }
  }

  async sd_suv9EUA5VLUToHXz(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_suv9EUA5VLUToHXz',
      parentSpanInst
    );
    try {
      await Promise.all([
        bh.local.sessionData.data.tokenset.access_token
          ? bh.input.client.revoke(
              bh.local.sessionData.data.tokenset.access_token,
              'access_token'
            )
          : undefined,
        bh.local.sessionData.data.tokenset.refresh_token
          ? bh.input.client.revoke(
              bh.local.sessionData.data.tokenset.refresh_token,
              'refresh_token'
            )
          : undefined,
      ]);

      bh.local.res = {
        idsURL: url.format(
          Object.assign(
            url.parse(bh.input.client.issuer.end_session_endpoint),
            {
              search: null,
              query: {
                id_token_hint: bh.local.sessionData.data.tokenset.id_token,
                post_logout_redirect_uri: url.resolve(
                  bh.web.req.href,
                  '/api/logout/cb'
                ),
                client_id: settings.default['ids']['client_id'],
              },
            }
          )
        ),
        sessionExists: true,
      };

      // Remove user info and tokenset before login redirect
      bh.local.sessionData.data.tokenset = null;
      bh.local.sessionData.data.userInfo = null;
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_dCWCI7Lqpk6tk1KJ(bh, parentSpanInst);
      //appendnew_next_sd_suv9EUA5VLUToHXz
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_suv9EUA5VLUToHXz',
        spanInst,
        'sd_suv9EUA5VLUToHXz'
      );
    }
  }

  async sd_dCWCI7Lqpk6tk1KJ(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_dCWCI7Lqpk6tk1KJ',
      parentSpanInst
    );
    try {
      let requestObject = bh.web.req;
      if (requestObject.session) {
        requestObject.session.data = bh.local.sessionData.data;
      }
      this.tracerService.sendData(spanInst, bh);
      await this.sd_hptJxbSeCoFAyP8o(bh, parentSpanInst);
      //appendnew_next_sd_dCWCI7Lqpk6tk1KJ
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_dCWCI7Lqpk6tk1KJ',
        spanInst,
        'sd_dCWCI7Lqpk6tk1KJ'
      );
    }
  }

  async sd_hptJxbSeCoFAyP8o(bh, parentSpanInst) {
    try {
      bh.web.res.status(200).send(bh.local.res);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_hptJxbSeCoFAyP8o');
    }
  }

  async sd_KSmgtzNjoarV5uKO(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_KSmgtzNjoarV5uKO',
      parentSpanInst
    );
    try {
      bh.local.res = {
        sessionExists: false,
      };
      this.tracerService.sendData(spanInst, bh);
      await this.sd_hptJxbSeCoFAyP8o(bh, parentSpanInst);
      //appendnew_next_sd_KSmgtzNjoarV5uKO
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_KSmgtzNjoarV5uKO',
        spanInst,
        'sd_KSmgtzNjoarV5uKO'
      );
    }
  }

  async sd_q9hx4pAW5Pdn3ZQU(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_q9hx4pAW5Pdn3ZQU',
      parentSpanInst
    );
    try {
      bh.local.isPasswordResetCallback =
        !!bh.input.query.password_reset_username;
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_dZmDwbVR2XoIsawI(bh, parentSpanInst);
      //appendnew_next_sd_q9hx4pAW5Pdn3ZQU
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_q9hx4pAW5Pdn3ZQU',
        spanInst,
        'sd_q9hx4pAW5Pdn3ZQU'
      );
    }
  }

  async sd_dZmDwbVR2XoIsawI(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_dZmDwbVR2XoIsawI',
      parentSpanInst
    );
    try {
      if (
        this.sdService.operators['true'](
          bh.local.isPasswordResetCallback,
          undefined,
          undefined,
          undefined
        )
      ) {
        bh = await this.sd_eMjUUHBVWrvhoBY1(bh, parentSpanInst);
      } else if (
        this.sdService.operators['false'](
          bh.local.isPasswordResetCallback,
          undefined,
          undefined,
          undefined
        )
      ) {
        bh = await this.sd_Y8dkwxtU0ika7ace(bh, parentSpanInst);
      }
      this.tracerService.sendData(spanInst, bh);

      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_dZmDwbVR2XoIsawI',
        spanInst,
        'sd_dZmDwbVR2XoIsawI'
      );
    }
  }

  async sd_eMjUUHBVWrvhoBY1(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_eMjUUHBVWrvhoBY1',
      parentSpanInst
    );
    try {
      const sessionStore = bh.web.req.sessionStore;
      const res = new Promise((res, rej) => {
        sessionStore.all((err, sessions) => {
          const promises = Object.keys(sessions).map((sid) => {
            return new Promise((resolve, reject) => {
              sessionStore.get(sid, (err, session) => {
                if (
                  session?.data?.userInfo?.username ===
                  bh.input.query.password_reset_username
                ) {
                  log.debug(
                    `[LCB] username matched::${session.data.userInfo.username}`
                  );
                  sessionStore.destroy(sid, (err, d) => {
                    resolve(d);
                  });
                } else {
                  resolve(undefined);
                }
              });
            });
          });
          Promise.all(promises).then((d) => res(d));
        });
      });

      const rr = await res;
      this.tracerService.sendData(spanInst, bh);
      await this.sd_pp7QwKQT2lM18W7K(bh, parentSpanInst);
      //appendnew_next_sd_eMjUUHBVWrvhoBY1
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_eMjUUHBVWrvhoBY1',
        spanInst,
        'sd_eMjUUHBVWrvhoBY1'
      );
    }
  }

  async sd_pp7QwKQT2lM18W7K(bh, parentSpanInst) {
    try {
      bh.web.res.status(200).send({ message: 'destroyed' });

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_pp7QwKQT2lM18W7K');
    }
  }

  async sd_Y8dkwxtU0ika7ace(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_Y8dkwxtU0ika7ace',
      parentSpanInst
    );
    try {
      let requestObject = bh.web.req;
      if (requestObject.session) {
        bh.local.sessionData = JSON.parse(
          JSON.stringify(requestObject.session)
        );
      }

      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_twnDaRKynezpe78u(bh, parentSpanInst);
      //appendnew_next_sd_Y8dkwxtU0ika7ace
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_Y8dkwxtU0ika7ace',
        spanInst,
        'sd_Y8dkwxtU0ika7ace'
      );
    }
  }

  async sd_twnDaRKynezpe78u(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_twnDaRKynezpe78u',
      parentSpanInst
    );
    try {
      let requestObject = bh.web.req;
      if (requestObject.session) {
        let p = function () {
          return new Promise<void | string>((resolve, reject) => {
            requestObject.session.destroy(function (error) {
              if (error) {
                return reject(error);
              }
              return resolve();
            });
          });
        };
        await p();
      }
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_JZZWxDgw5O2e9h9z(bh, parentSpanInst);
      //appendnew_next_sd_twnDaRKynezpe78u
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_twnDaRKynezpe78u',
        spanInst,
        'sd_twnDaRKynezpe78u'
      );
    }
  }

  async sd_JZZWxDgw5O2e9h9z(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_JZZWxDgw5O2e9h9z',
      parentSpanInst
    );
    try {
      if (
        this.sdService.operators['se'](
          bh.local.sessionData.data.isMobile,
          'true',
          undefined,
          undefined
        )
      ) {
        bh = await this.sd_oPJ60swdBaZNjIV2(bh, parentSpanInst);
      } else {
        bh = await this.sd_ghicp33klU6VBVR0(bh, parentSpanInst);
      }
      this.tracerService.sendData(spanInst, bh);

      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_JZZWxDgw5O2e9h9z',
        spanInst,
        'sd_JZZWxDgw5O2e9h9z'
      );
    }
  }

  async sd_oPJ60swdBaZNjIV2(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_oPJ60swdBaZNjIV2',
      parentSpanInst
    );
    try {
      bh.local.res = `<html>
   <script>
      var _timer;
      _timer = setInterval(() => {
                  if(window.webkit) {
                      window.webkit.messageHandlers.cordova_iab.postMessage(JSON.stringify({'auth': 'success'}));
                      clearInterval(_timer);
                  }
              }, 250);
      
   </script>
</html>`;
      this.tracerService.sendData(spanInst, bh);
      await this.sd_QagWoKpYAvMDgocG(bh, parentSpanInst);
      //appendnew_next_sd_oPJ60swdBaZNjIV2
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_oPJ60swdBaZNjIV2',
        spanInst,
        'sd_oPJ60swdBaZNjIV2'
      );
    }
  }

  async sd_QagWoKpYAvMDgocG(bh, parentSpanInst) {
    try {
      bh.web.res.set({
        'Content-Security-Policy':
          "script 'sha256-j4HHWBMKh2PoLEAu017BWktgUmmL7VVMjnHuNWUHGOg='",
      });

      bh.web.res.status(200).send(bh.local.res);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_QagWoKpYAvMDgocG');
    }
  }

  async sd_ghicp33klU6VBVR0(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_ghicp33klU6VBVR0',
      parentSpanInst
    );
    try {
      bh.local.redirectHeaders = {
        location: bh.local.sessionData.data.redirectTo,
      };
      this.tracerService.sendData(spanInst, bh);
      await this.sd_v0w8zNQpNpzTpFVh(bh, parentSpanInst);
      //appendnew_next_sd_ghicp33klU6VBVR0
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_ghicp33klU6VBVR0',
        spanInst,
        'sd_ghicp33klU6VBVR0'
      );
    }
  }

  async sd_v0w8zNQpNpzTpFVh(bh, parentSpanInst) {
    try {
      bh.web.res.set(bh.local.redirectHeaders);

      bh.web.res.status(302).send('redirecting');

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_v0w8zNQpNpzTpFVh');
    }
  }

  async sd_jWwwmABeVh4gqGPR(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_jWwwmABeVh4gqGPR',
      parentSpanInst
    );
    try {
      bh.local = {};
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_pirJ75eXmIlVZ3iB(bh, parentSpanInst);
      //appendnew_next_sd_jWwwmABeVh4gqGPR
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_jWwwmABeVh4gqGPR',
        spanInst,
        'sd_jWwwmABeVh4gqGPR'
      );
    }
  }

  async sd_pirJ75eXmIlVZ3iB(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_pirJ75eXmIlVZ3iB',
      parentSpanInst
    );
    try {
      let requestObject = bh.web.req;
      if (requestObject.session) {
        bh.local.sessionData = JSON.parse(
          JSON.stringify(requestObject.session)
        );
      }

      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_EjzRiSDP2vYC1NRP(bh, parentSpanInst);
      //appendnew_next_sd_pirJ75eXmIlVZ3iB
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_pirJ75eXmIlVZ3iB',
        spanInst,
        'sd_pirJ75eXmIlVZ3iB'
      );
    }
  }

  async sd_EjzRiSDP2vYC1NRP(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_EjzRiSDP2vYC1NRP',
      parentSpanInst
    );
    try {
      bh.local.sessionExists = false;

      if (
        bh.local.sessionData &&
        bh.local.sessionData.data &&
        bh.local.sessionData.data.tokenset &&
        bh.local.sessionData.data.tokenset.access_token &&
        bh.local.sessionData.data.tokenset.refresh_token
      ) {
        bh.local.sessionExists = true;
      }
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_nDigeVhQFgiLVMDz(bh, parentSpanInst);
      //appendnew_next_sd_EjzRiSDP2vYC1NRP
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_EjzRiSDP2vYC1NRP',
        spanInst,
        'sd_EjzRiSDP2vYC1NRP'
      );
    }
  }

  async sd_nDigeVhQFgiLVMDz(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_nDigeVhQFgiLVMDz',
      parentSpanInst
    );
    try {
      let unsatisfied = true;
      if (
        this.sdService.operators['true'](
          bh.local.sessionExists,
          undefined,
          undefined,
          undefined
        )
      ) {
        bh = await this.sd_GPmHvtub0NIAu850(bh, parentSpanInst);
        unsatisfied = false;
      }
      if (unsatisfied) {
        bh = await this.sd_PtqmpO37YEKKNNzf(bh, parentSpanInst);
      }
      this.tracerService.sendData(spanInst, bh);

      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_nDigeVhQFgiLVMDz',
        spanInst,
        'sd_nDigeVhQFgiLVMDz'
      );
    }
  }

  async sd_GPmHvtub0NIAu850(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_GPmHvtub0NIAu850',
      parentSpanInst
    );
    try {
      const sd_Tv3x9iNYaH9go749Instance: sd_Tv3x9iNYaH9go749.idsutil =
        sd_Tv3x9iNYaH9go749.idsutil.getInstance();
      let outputVariables = await sd_Tv3x9iNYaH9go749Instance.handleTokenExpiry(
        spanInst,
        bh.local.sessionData,
        undefined
      );
      bh.local.newSession = outputVariables.input.newSession;

      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_xoPLd6uBU0KjFzxf(bh, parentSpanInst);
      //appendnew_next_sd_GPmHvtub0NIAu850
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_GPmHvtub0NIAu850',
        spanInst,
        'sd_GPmHvtub0NIAu850'
      );
    }
  }

  async sd_xoPLd6uBU0KjFzxf(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_xoPLd6uBU0KjFzxf',
      parentSpanInst
    );
    try {
      if (
        this.sdService.operators['false'](
          bh.local.newSession,
          undefined,
          undefined,
          undefined
        )
      ) {
        bh = await this.sd_YIUw6pELHPbdjsul(bh, parentSpanInst);
      } else {
        bh = await this.sd_RPv7vlAjtWX07nF3(bh, parentSpanInst);
      }
      this.tracerService.sendData(spanInst, bh);

      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_xoPLd6uBU0KjFzxf',
        spanInst,
        'sd_xoPLd6uBU0KjFzxf'
      );
    }
  }

  async sd_YIUw6pELHPbdjsul(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_YIUw6pELHPbdjsul',
      parentSpanInst
    );
    try {
      let requestObject = bh.web.req;
      if (requestObject.session) {
        let p = function () {
          return new Promise<void | string>((resolve, reject) => {
            requestObject.session.destroy(function (error) {
              if (error) {
                return reject(error);
              }
              return resolve();
            });
          });
        };
        await p();
      }
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_4KNnBtVHnzazGG2c(bh, parentSpanInst);
      //appendnew_next_sd_YIUw6pELHPbdjsul
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_YIUw6pELHPbdjsul',
        spanInst,
        'sd_YIUw6pELHPbdjsul'
      );
    }
  }

  async sd_4KNnBtVHnzazGG2c(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_4KNnBtVHnzazGG2c',
      parentSpanInst
    );
    try {
      bh.local.res = {
        code: 'TOKEN_EXPIRED',
        message: 'Token invalid or access revoked',
      };
      this.tracerService.sendData(spanInst, bh);
      await this.sd_ogBnIcIsNsSeYato(bh, parentSpanInst);
      //appendnew_next_sd_4KNnBtVHnzazGG2c
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_4KNnBtVHnzazGG2c',
        spanInst,
        'sd_4KNnBtVHnzazGG2c'
      );
    }
  }

  async sd_ogBnIcIsNsSeYato(bh, parentSpanInst) {
    try {
      bh.web.res.status(403).send(bh.local.res);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_ogBnIcIsNsSeYato');
    }
  }

  async sd_RPv7vlAjtWX07nF3(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_RPv7vlAjtWX07nF3',
      parentSpanInst
    );
    try {
      if (
        this.sdService.operators['true'](
          bh.local.newSession.rotated,
          undefined,
          undefined,
          undefined
        )
      ) {
        bh = await this.sd_KV7C8dj74EXCcwEg(bh, parentSpanInst);
      } else {
        bh = await this.sd_pb9AmiftSoYruNbx(bh, parentSpanInst);
      }
      this.tracerService.sendData(spanInst, bh);

      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_RPv7vlAjtWX07nF3',
        spanInst,
        'sd_RPv7vlAjtWX07nF3'
      );
    }
  }

  async sd_KV7C8dj74EXCcwEg(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_KV7C8dj74EXCcwEg',
      parentSpanInst
    );
    try {
      delete bh.local.newSession.rotated;
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_6Wwc19FT5DQ8W44H(bh, parentSpanInst);
      //appendnew_next_sd_KV7C8dj74EXCcwEg
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_KV7C8dj74EXCcwEg',
        spanInst,
        'sd_KV7C8dj74EXCcwEg'
      );
    }
  }

  async sd_6Wwc19FT5DQ8W44H(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_6Wwc19FT5DQ8W44H',
      parentSpanInst
    );
    try {
      let requestObject = bh.web.req;
      if (requestObject.session) {
        requestObject.session.data = bh.local.newSession;
      }
      this.tracerService.sendData(spanInst, bh);
      await this.sd_pb9AmiftSoYruNbx(bh, parentSpanInst);
      //appendnew_next_sd_6Wwc19FT5DQ8W44H
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_6Wwc19FT5DQ8W44H',
        spanInst,
        'sd_6Wwc19FT5DQ8W44H'
      );
    }
  }

  async sd_pb9AmiftSoYruNbx(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_pb9AmiftSoYruNbx',
      parentSpanInst
    );
    try {
      bh.web.next();
      this.tracerService.sendData(spanInst, bh);

      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_pb9AmiftSoYruNbx',
        spanInst,
        'sd_pb9AmiftSoYruNbx'
      );
    }
  }

  async sd_PtqmpO37YEKKNNzf(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_PtqmpO37YEKKNNzf',
      parentSpanInst
    );
    try {
      if (
        this.sdService.operators['cont'](
          bh.input.path,
          '/user/info',
          undefined,
          undefined
        )
      ) {
        bh = await this.sd_aYDHeRkKeeXHBAPE(bh, parentSpanInst);
      } else {
        bh = await this.sd_NGNzCvPpAyxzMSHe(bh, parentSpanInst);
      }
      this.tracerService.sendData(spanInst, bh);

      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_PtqmpO37YEKKNNzf',
        spanInst,
        'sd_PtqmpO37YEKKNNzf'
      );
    }
  }

  async sd_aYDHeRkKeeXHBAPE(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_aYDHeRkKeeXHBAPE',
      parentSpanInst
    );
    try {
      bh.local.res = { message: 'Session expired' };
      this.tracerService.sendData(spanInst, bh);
      await this.sd_ogBnIcIsNsSeYato(bh, parentSpanInst);
      //appendnew_next_sd_aYDHeRkKeeXHBAPE
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_aYDHeRkKeeXHBAPE',
        spanInst,
        'sd_aYDHeRkKeeXHBAPE'
      );
    }
  }

  async sd_NGNzCvPpAyxzMSHe(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_NGNzCvPpAyxzMSHe',
      parentSpanInst
    );
    try {
      bh.local.res = { code: 'NO_SESSION', message: 'Session not present' };
      this.tracerService.sendData(spanInst, bh);
      await this.sd_ogBnIcIsNsSeYato(bh, parentSpanInst);
      //appendnew_next_sd_NGNzCvPpAyxzMSHe
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_NGNzCvPpAyxzMSHe',
        spanInst,
        'sd_NGNzCvPpAyxzMSHe'
      );
    }
  }

  //appendnew_node

  // error_handler_slot
  private async errorHandler(
    bh,
    e,
    src,
    parentSpanInst?,
    functionName?
  ): Promise<any> {
    console.error(e);
    bh.error = e;
    bh.errorSource = src;
    bh.errorFunName = functionName;
    this.tracerService.sendData(parentSpanInst, bh, true);
    if (
      false ||
      (await this.sd_lEuRuTq0ReHCjV0A(bh, parentSpanInst)) ||
      (await this.sd_4PpMcLKSQYvMJHnH(bh, parentSpanInst))
      /*appendnew_next_Catch*/
    ) {
      return bh;
    } else {
      if (bh.web.next) {
        bh.web.next(e);
      } else {
        throw e;
      }
    }
  }
  async sd_lEuRuTq0ReHCjV0A(bh, parentSpanInst) {
    const nodes = [
      'sd_mG3c70xh15GcFOLa',
      'sd_JO6E2rUZc1StTmJV',
      'sd_CRHaRBsW8r35pZvJ',
      'sd_xSSnABMaLC51kG9y',
      'sd_sdJeYZgRPrIO30M2',
      'sd_myPXedQFAfIsN80t',
      'sd_drM9I7IEbySdWtHo',
      'sd_5vC1rHlfEUYdwy42',
      'sd_CHUOZUVwutSOCTmF',
      'sd_JabmS5w01cs7LHnr',
    ];
    if (nodes.includes(bh.errorSource)) {
      bh = await this.sd_05chjke5Q0RVseQj(bh, parentSpanInst);
      //appendnew_next_sd_lEuRuTq0ReHCjV0A
      return true;
    }
    return false;
  }
  async sd_4PpMcLKSQYvMJHnH(bh, parentSpanInst) {
    const nodes = ['sd_GPmHvtub0NIAu850'];
    if (nodes.includes(bh.errorSource)) {
      bh = await this.sd_4KNnBtVHnzazGG2c(bh, parentSpanInst);
      //appendnew_next_sd_4PpMcLKSQYvMJHnH
      return true;
    }
    return false;
  }
  //appendnew_flow_ids_Catch
}
