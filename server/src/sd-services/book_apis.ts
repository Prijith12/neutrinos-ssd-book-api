// _neu_generated_code__dont_modify_directly_
let instance = null;
//CORE_REFERENCE_IMPORTS
//append_imports_start

import cookieParser from 'cookie-parser'; //_splitter_
import { dirname } from 'path'; //_splitter_
import { fileURLToPath } from 'url'; //_splitter_
import { SDBaseService } from '../services/SDBaseService'; //_splitter_
import { TracerService } from '../services/TracerService'; //_splitter_
import log from '../utils/Logger'; //_splitter_
import { GenericRDBMSOperations } from '../utils/ndefault-sql/ExecuteSql/GenericRDBMSOperations'; //_splitter_
//append_imports_end
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
export class book_apis {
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
    this.serviceName = 'book_apis';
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
      instance = new book_apis(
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
    //appendnew_flow_book_apis_TimerStart
  }

  private mountAllMiddlewares() {
    log.debug('mounting all middlewares for service :: book_apis');
    //appendnew_flow_book_apis_MiddlewareStart
  }

  private mountAllPaths() {
    log.debug('mounting all paths for service :: book_apis');

    this.app['get'](
      `${this.serviceBasePath}/books`,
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
          bh = await this.findAllBooks(bh, parentSpanInst);
          //appendnew_next_sd_1Zlq31bHUOU0PZ2m
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_1Zlq31bHUOU0PZ2m');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );

    this.app['get'](
      `${this.serviceBasePath}/book-details-openlib`,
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
          bh = await this.openlibUrl(bh, parentSpanInst);
          //appendnew_next_sd_OICg7LBQRDQmz1Nv
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_OICg7LBQRDQmz1Nv');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );

    this.app['post'](
      `${this.serviceBasePath}/books`,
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
          bh = await this.addBookScript(bh, parentSpanInst);
          //appendnew_next_sd_hXL6CNM4zaw5b0GF
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_hXL6CNM4zaw5b0GF');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );

    this.app['get'](
      `${this.serviceBasePath}/book/exists`,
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
          bh = await this.existQuery(bh, parentSpanInst);
          //appendnew_next_sd_S9zAu9KtRMkQNdDX
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_S9zAu9KtRMkQNdDX');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );
    //appendnew_flow_book_apis_HttpIn
  }
  //   service flows_book_apis

  //appendnew_flow_book_apis_start

  async findAllBooks(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'findAllBooks',
      parentSpanInst
    );
    try {
      let configObj = this.sdService.getConfigObj(
        'db-config',
        'sd_nGyLTupDi90XWiKF'
      );
      let connectionName;
      if (
        configObj &&
        configObj.hasOwnProperty('dbOption') &&
        configObj.dbOption.hasOwnProperty('name')
      ) {
        connectionName = configObj.dbOption.name;
      } else {
        throw new Error('Cannot find the selected config name');
      }
      let params = undefined;
      params = params ? params : [];
      bh.local.books = await new GenericRDBMSOperations().executeSQL(
        connectionName,
        'select * from books;',
        params
      );
      this.tracerService.sendData(spanInst, bh);
      bh = await this.findBooksAuditVariables(bh, parentSpanInst);
      //appendnew_next_findAllBooks
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_JMMiI39siGzB2EEB',
        spanInst,
        'findAllBooks'
      );
    }
  }

  async findBooksAuditVariables(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'findBooksAuditVariables',
      parentSpanInst
    );
    try {
      bh.local.sql_query = `insert into audits (operation,resource_id,user_id) values('find all books',null,null)`;
      bh.local.operation = 'find all books';
      this.tracerService.sendData(spanInst, bh);
      await this.getAllBooksHttpOut(bh, parentSpanInst);
      bh = await this.addAuditRecord(bh, parentSpanInst);
      //appendnew_next_findBooksAuditVariables
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_jnwlUcQubHnTnAKt',
        spanInst,
        'findBooksAuditVariables'
      );
    }
  }

  async getAllBooksHttpOut(bh, parentSpanInst) {
    try {
      bh.web.res.status(200).send(bh.local.books);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_JYvmF5WrCjXr9eLn');
    }
  }

  async addAuditRecord(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'addAuditRecord',
      parentSpanInst
    );
    try {
      let configObj = this.sdService.getConfigObj(
        'db-config',
        'sd_nGyLTupDi90XWiKF'
      );
      let connectionName;
      if (
        configObj &&
        configObj.hasOwnProperty('dbOption') &&
        configObj.dbOption.hasOwnProperty('name')
      ) {
        connectionName = configObj.dbOption.name;
      } else {
        throw new Error('Cannot find the selected config name');
      }
      let params = undefined;
      params = params ? params : [];
      bh.local.result = await new GenericRDBMSOperations().executeSQL(
        connectionName,
        bh.local.sql_query,
        params
      );
      this.tracerService.sendData(spanInst, bh);
      bh = await this.logAuditDbOperation(bh, parentSpanInst);
      //appendnew_next_addAuditRecord
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_2lotCUu66hk2AHKV',
        spanInst,
        'addAuditRecord'
      );
    }
  }

  async logAuditDbOperation(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'logAuditDbOperation',
      parentSpanInst
    );
    try {
      console.log('Audit DB' + bh.local.result);
      this.tracerService.sendData(spanInst, bh);
      //appendnew_next_logAuditDbOperation
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_6rw7UAKLXjcbKTj8',
        spanInst,
        'logAuditDbOperation'
      );
    }
  }

  async consoleError(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'consoleError',
      parentSpanInst
    );
    try {
      console.log(bh.error);
      this.tracerService.sendData(spanInst, bh);
      //appendnew_next_consoleError
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_XQj14mbSMujxtyl3',
        spanInst,
        'consoleError'
      );
    }
  }

  async openlibUrl(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'openlibUrl',
      parentSpanInst
    );
    try {
      bh.local.openlib_isbn_url = `https://openlibrary.org/isbn/${bh.input.query.isbn}.json`;
      console.log(bh.local.openlib_isbn_url);
      bh.local.post_req = false;

      this.tracerService.sendData(spanInst, bh);
      bh = await this.getBookDetailsOpenLib(bh, parentSpanInst);
      //appendnew_next_openlibUrl
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_vO0nPau5pKjCHPEA',
        spanInst,
        'openlibUrl'
      );
    }
  }

  async getBookDetailsOpenLib(bh, parentSpanInst) {
    try {
      let requestOptions: any = {
        url: bh.local.openlib_isbn_url,
        timeout: 30000,
        method: 'get',
        headers: {},
        followRedirects: true,
        cookies: {},
        authType: undefined,
        body: undefined,
        paytoqs: false,
        proxyConfig: undefined,
        tlsConfig: undefined,
        ret: 'json',
        params: {},
        username: undefined,
        password: undefined,
        token: undefined,
        useQuerystring: false,
      };
      requestOptions.rejectUnauthorized = false;
      requestOptions.tlsConfig = undefined;
      requestOptions.proxyConfig = undefined;
      let responseMsg: any = await this.sdService.httpRequest(
        requestOptions.url,
        requestOptions.timeout,
        requestOptions.method,
        requestOptions.headers,
        requestOptions.followRedirects,
        requestOptions.cookies,
        requestOptions.authType,
        requestOptions.body,
        requestOptions.paytoqs,
        requestOptions.proxyConfig,
        requestOptions.tlsConfig,
        requestOptions.ret,
        requestOptions.params,
        requestOptions.rejectUnauthorized,
        requestOptions.username,
        requestOptions.password,
        requestOptions.token
      );

      bh.local.book_details = responseMsg;
      bh = await this.getAuthorScript(bh, parentSpanInst);
      //appendnew_next_getBookDetailsOpenLib
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_V3VIytC3JX29w0q7');
    }
  }

  async getAuthorScript(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'getAuthorScript',
      parentSpanInst
    );
    try {
      console.log(bh.local.book_details.payload);
      if (bh.local.book_details.payload.authors == undefined) {
        bh.local.exist_author = false;
        bh.local.author = ' ';
      } else {
        bh.local.exist_author = true;
        bh.local.authors = bh.local.book_details.payload.authors[0].key;
        bh.local.authors_url = `https://openlibrary.org${bh.local.authors}.json`;
        console.log(bh.local.authors_url);
      }

      this.tracerService.sendData(spanInst, bh);
      bh = await this.isAuthorExist(bh, parentSpanInst);
      //appendnew_next_getAuthorScript
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_K4luFbz67Xn8ppez',
        spanInst,
        'getAuthorScript'
      );
    }
  }

  async isAuthorExist(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'isAuthorExist',
      parentSpanInst
    );
    try {
      if (
        this.sdService.operators['true'](
          bh.local.exist_author,
          undefined,
          undefined,
          undefined
        )
      ) {
        bh = await this.getAuthor(bh, parentSpanInst);
      } else if (
        this.sdService.operators['false'](
          bh.local.exist_author,
          undefined,
          undefined,
          undefined
        )
      ) {
        bh = await this.bookDetails(bh, parentSpanInst);
      }
      this.tracerService.sendData(spanInst, bh);

      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_wPmltrwQGFw5PNIz',
        spanInst,
        'isAuthorExist'
      );
    }
  }

  async getAuthor(bh, parentSpanInst) {
    try {
      let requestOptions: any = {
        url: bh.local.authors_url,
        timeout: 30000,
        method: 'get',
        headers: {},
        followRedirects: true,
        cookies: {},
        authType: undefined,
        body: undefined,
        paytoqs: false,
        proxyConfig: undefined,
        tlsConfig: undefined,
        ret: 'json',
        params: {},
        username: undefined,
        password: undefined,
        token: undefined,
        useQuerystring: false,
      };
      requestOptions.rejectUnauthorized = false;
      requestOptions.tlsConfig = undefined;
      requestOptions.proxyConfig = undefined;
      let responseMsg: any = await this.sdService.httpRequest(
        requestOptions.url,
        requestOptions.timeout,
        requestOptions.method,
        requestOptions.headers,
        requestOptions.followRedirects,
        requestOptions.cookies,
        requestOptions.authType,
        requestOptions.body,
        requestOptions.paytoqs,
        requestOptions.proxyConfig,
        requestOptions.tlsConfig,
        requestOptions.ret,
        requestOptions.params,
        requestOptions.rejectUnauthorized,
        requestOptions.username,
        requestOptions.password,
        requestOptions.token
      );

      bh.local.author = responseMsg;
      bh = await this.bookDetails(bh, parentSpanInst);
      //appendnew_next_getAuthor
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_sEY45nFBr5UQVWlf');
    }
  }

  async bookDetails(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'bookDetails',
      parentSpanInst
    );
    try {
      if (bh.local.exist_author == true) {
        bh.local.personal_name = bh.local.author.payload.personal_name;
      } else {
        bh.local.personal_name = ' ';
      }
      bh.local.book_details = {
        isbn: bh.input.query.isbn,
        title: bh.local.book_details.payload.title,
        author: bh.local.personal_name,
        published_year: bh.local.book_details.payload.publish_date,
      };
      console.log(bh.local.book_details);
      this.tracerService.sendData(spanInst, bh);
      bh = await this.checkGetReq(bh, parentSpanInst);
      //appendnew_next_bookDetails
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_R3sXiovFSLtOIEcH',
        spanInst,
        'bookDetails'
      );
    }
  }

  async checkGetReq(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'checkGetReq',
      parentSpanInst
    );
    try {
      if (
        this.sdService.operators['false'](
          bh.local.post_req,
          undefined,
          undefined,
          undefined
        )
      ) {
        bh = await this.getBookDetailsOpenlibHttpOut(bh, parentSpanInst);
      } else if (
        this.sdService.operators['true'](
          bh.local.post_req,
          undefined,
          undefined,
          undefined
        )
      ) {
        bh = await this.addBookQuery(bh, parentSpanInst);
      }
      this.tracerService.sendData(spanInst, bh);

      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_TUqQQjzqFQ7c6vy9',
        spanInst,
        'checkGetReq'
      );
    }
  }

  async getBookDetailsOpenlibHttpOut(bh, parentSpanInst) {
    try {
      bh.web.res.status(200).send(bh.local.book_details);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_awy3xQ620v3KAKM9');
    }
  }

  async addBookQuery(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'addBookQuery',
      parentSpanInst
    );
    try {
      bh.local.add_book_query = `
INSERT INTO books (isbn, title, author, published_year)
VALUES (
    '${bh.local.book_details.isbn}',
    '${bh.local.book_details.title}',
    '${bh.local.book_details.author}',
    ${bh.local.book_details.published_year}
)
`;

      this.tracerService.sendData(spanInst, bh);
      bh = await this.addBookSql(bh, parentSpanInst);
      //appendnew_next_addBookQuery
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_ZS9OPNmbmqPz1TiE',
        spanInst,
        'addBookQuery'
      );
    }
  }

  async addBookSql(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'addBookSql',
      parentSpanInst
    );
    try {
      let configObj = this.sdService.getConfigObj(
        'db-config',
        'sd_nGyLTupDi90XWiKF'
      );
      let connectionName;
      if (
        configObj &&
        configObj.hasOwnProperty('dbOption') &&
        configObj.dbOption.hasOwnProperty('name')
      ) {
        connectionName = configObj.dbOption.name;
      } else {
        throw new Error('Cannot find the selected config name');
      }
      let params = undefined;
      params = params ? params : [];
      bh.local.response = await new GenericRDBMSOperations().executeSQL(
        connectionName,
        bh.local.add_book_query,
        params
      );
      this.tracerService.sendData(spanInst, bh);
      await this.addBookHttpOut(bh, parentSpanInst);
      //appendnew_next_addBookSql
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_0oCgw9jBd7vxSemY',
        spanInst,
        'addBookSql'
      );
    }
  }

  async addBookHttpOut(bh, parentSpanInst) {
    try {
      bh.web.res.status(201).send(bh.local.response);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_yJ1fanZHbkb5LpM9');
    }
  }

  async addBookScript(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'addBookScript',
      parentSpanInst
    );
    try {
      bh.input.query.isbn = bh.input.body.isbn;
      bh.local.post_req = true;

      this.tracerService.sendData(spanInst, bh);
      bh = await this.openlibUrl(bh, parentSpanInst);
      //appendnew_next_addBookScript
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_AtFQoQ9oMul2bdqf',
        spanInst,
        'addBookScript'
      );
    }
  }

  async existQuery(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'existQuery',
      parentSpanInst
    );
    try {
      bh.local.exist_query = `
SELECT EXISTS (
    SELECT 1
    FROM books
    WHERE isbn = '${bh.input.query.isbn}'
) AS book_exists
`;
      this.tracerService.sendData(spanInst, bh);
      bh = await this.existSql(bh, parentSpanInst);
      //appendnew_next_existQuery
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_9a2xvSB4lzM5W1OR',
        spanInst,
        'existQuery'
      );
    }
  }

  async existSql(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan('existSql', parentSpanInst);
    try {
      let configObj = this.sdService.getConfigObj(
        'db-config',
        'sd_nGyLTupDi90XWiKF'
      );
      let connectionName;
      if (
        configObj &&
        configObj.hasOwnProperty('dbOption') &&
        configObj.dbOption.hasOwnProperty('name')
      ) {
        connectionName = configObj.dbOption.name;
      } else {
        throw new Error('Cannot find the selected config name');
      }
      let params = [];
      params = params ? params : [];
      bh.local.response = await new GenericRDBMSOperations().executeSQL(
        connectionName,
        bh.local.exist_query,
        params
      );
      this.tracerService.sendData(spanInst, bh);
      bh = await this.existScript(bh, parentSpanInst);
      //appendnew_next_existSql
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_nhTG1vC93wILUthm',
        spanInst,
        'existSql'
      );
    }
  }

  async existScript(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'existScript',
      parentSpanInst
    );
    try {
      bh.local.exists = bh.local.response[0].book_exists;
      if (bh.local.exists == 1) {
        bh.local.response = {
          exists: 'true',
        };
      } else {
        bh.local.response = {
          exists: 'false',
        };
      }
      this.tracerService.sendData(spanInst, bh);
      bh = await this.checkBookExistSwitch(bh, parentSpanInst);
      //appendnew_next_existScript
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_tXee8sxy9HlGFZYM',
        spanInst,
        'existScript'
      );
    }
  }

  async checkBookExistSwitch(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'checkBookExistSwitch',
      parentSpanInst
    );
    try {
      if (
        this.sdService.operators['se'](bh.local.exists, 1, undefined, undefined)
      ) {
        bh = await this.bookExistTrueHttpOut(bh, parentSpanInst);
      } else if (
        this.sdService.operators['se'](bh.local.exists, 0, undefined, undefined)
      ) {
        bh = await this.bookExistFalseHttpOut(bh, parentSpanInst);
      }
      this.tracerService.sendData(spanInst, bh);

      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_w0CunywlZMcesMjE',
        spanInst,
        'checkBookExistSwitch'
      );
    }
  }

  async bookExistTrueHttpOut(bh, parentSpanInst) {
    try {
      bh.web.res.status(200).send(bh.local.response);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_5f6Wt131aBidFwx5');
    }
  }

  async bookExistFalseHttpOut(bh, parentSpanInst) {
    try {
      bh.web.res.status(404).send(bh.local.response);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_cYW20PtuP2xxBmsQ');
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
      (await this.catchErrors(bh, parentSpanInst))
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
  async catchErrors(bh, parentSpanInst) {
    const catchConnectedNodes = ['sd_XQj14mbSMujxtyl3'];
    if (catchConnectedNodes.includes(bh.errorSource)) {
      return false;
    }
    bh = await this.consoleError(bh, parentSpanInst);
    //appendnew_next_catchErrors
    return true;
  }
  //appendnew_flow_book_apis_Catch
}
