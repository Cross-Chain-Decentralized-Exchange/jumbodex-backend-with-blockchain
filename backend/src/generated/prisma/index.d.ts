
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model UserBridgeStats
 * 
 */
export type UserBridgeStats = $Result.DefaultSelection<Prisma.$UserBridgeStatsPayload>
/**
 * Model BlockTracker
 * 
 */
export type BlockTracker = $Result.DefaultSelection<Prisma.$BlockTrackerPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more UserBridgeStats
 * const userBridgeStats = await prisma.userBridgeStats.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more UserBridgeStats
   * const userBridgeStats = await prisma.userBridgeStats.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.userBridgeStats`: Exposes CRUD operations for the **UserBridgeStats** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more UserBridgeStats
    * const userBridgeStats = await prisma.userBridgeStats.findMany()
    * ```
    */
  get userBridgeStats(): Prisma.UserBridgeStatsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.blockTracker`: Exposes CRUD operations for the **BlockTracker** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BlockTrackers
    * const blockTrackers = await prisma.blockTracker.findMany()
    * ```
    */
  get blockTracker(): Prisma.BlockTrackerDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.7.0
   * Query Engine version: 3cff47a7f5d65c3ea74883f1d736e41d68ce91ed
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    UserBridgeStats: 'UserBridgeStats',
    BlockTracker: 'BlockTracker'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "userBridgeStats" | "blockTracker"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      UserBridgeStats: {
        payload: Prisma.$UserBridgeStatsPayload<ExtArgs>
        fields: Prisma.UserBridgeStatsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserBridgeStatsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserBridgeStatsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserBridgeStatsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserBridgeStatsPayload>
          }
          findFirst: {
            args: Prisma.UserBridgeStatsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserBridgeStatsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserBridgeStatsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserBridgeStatsPayload>
          }
          findMany: {
            args: Prisma.UserBridgeStatsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserBridgeStatsPayload>[]
          }
          create: {
            args: Prisma.UserBridgeStatsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserBridgeStatsPayload>
          }
          createMany: {
            args: Prisma.UserBridgeStatsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserBridgeStatsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserBridgeStatsPayload>[]
          }
          delete: {
            args: Prisma.UserBridgeStatsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserBridgeStatsPayload>
          }
          update: {
            args: Prisma.UserBridgeStatsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserBridgeStatsPayload>
          }
          deleteMany: {
            args: Prisma.UserBridgeStatsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserBridgeStatsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserBridgeStatsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserBridgeStatsPayload>[]
          }
          upsert: {
            args: Prisma.UserBridgeStatsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserBridgeStatsPayload>
          }
          aggregate: {
            args: Prisma.UserBridgeStatsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUserBridgeStats>
          }
          groupBy: {
            args: Prisma.UserBridgeStatsGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserBridgeStatsGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserBridgeStatsCountArgs<ExtArgs>
            result: $Utils.Optional<UserBridgeStatsCountAggregateOutputType> | number
          }
        }
      }
      BlockTracker: {
        payload: Prisma.$BlockTrackerPayload<ExtArgs>
        fields: Prisma.BlockTrackerFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BlockTrackerFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockTrackerPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BlockTrackerFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockTrackerPayload>
          }
          findFirst: {
            args: Prisma.BlockTrackerFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockTrackerPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BlockTrackerFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockTrackerPayload>
          }
          findMany: {
            args: Prisma.BlockTrackerFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockTrackerPayload>[]
          }
          create: {
            args: Prisma.BlockTrackerCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockTrackerPayload>
          }
          createMany: {
            args: Prisma.BlockTrackerCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BlockTrackerCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockTrackerPayload>[]
          }
          delete: {
            args: Prisma.BlockTrackerDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockTrackerPayload>
          }
          update: {
            args: Prisma.BlockTrackerUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockTrackerPayload>
          }
          deleteMany: {
            args: Prisma.BlockTrackerDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BlockTrackerUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BlockTrackerUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockTrackerPayload>[]
          }
          upsert: {
            args: Prisma.BlockTrackerUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockTrackerPayload>
          }
          aggregate: {
            args: Prisma.BlockTrackerAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBlockTracker>
          }
          groupBy: {
            args: Prisma.BlockTrackerGroupByArgs<ExtArgs>
            result: $Utils.Optional<BlockTrackerGroupByOutputType>[]
          }
          count: {
            args: Prisma.BlockTrackerCountArgs<ExtArgs>
            result: $Utils.Optional<BlockTrackerCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    userBridgeStats?: UserBridgeStatsOmit
    blockTracker?: BlockTrackerOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */



  /**
   * Models
   */

  /**
   * Model UserBridgeStats
   */

  export type AggregateUserBridgeStats = {
    _count: UserBridgeStatsCountAggregateOutputType | null
    _avg: UserBridgeStatsAvgAggregateOutputType | null
    _sum: UserBridgeStatsSumAggregateOutputType | null
    _min: UserBridgeStatsMinAggregateOutputType | null
    _max: UserBridgeStatsMaxAggregateOutputType | null
  }

  export type UserBridgeStatsAvgAggregateOutputType = {
    id: number | null
    sourceChainId: number | null
    destinationChainId: number | null
    lastNonce: number | null
    lastProcessedNonce: number | null
  }

  export type UserBridgeStatsSumAggregateOutputType = {
    id: number | null
    sourceChainId: number | null
    destinationChainId: number | null
    lastNonce: number | null
    lastProcessedNonce: number | null
  }

  export type UserBridgeStatsMinAggregateOutputType = {
    id: number | null
    userAddress: string | null
    totalBridged: string | null
    lastToken: string | null
    sourceChainId: number | null
    destinationChainId: number | null
    lastNonce: number | null
    lastTxHash: string | null
    lastUpdated: Date | null
    lastProcessedNonce: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserBridgeStatsMaxAggregateOutputType = {
    id: number | null
    userAddress: string | null
    totalBridged: string | null
    lastToken: string | null
    sourceChainId: number | null
    destinationChainId: number | null
    lastNonce: number | null
    lastTxHash: string | null
    lastUpdated: Date | null
    lastProcessedNonce: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserBridgeStatsCountAggregateOutputType = {
    id: number
    userAddress: number
    totalBridged: number
    lastToken: number
    sourceChainId: number
    destinationChainId: number
    lastNonce: number
    lastTxHash: number
    lastUpdated: number
    lastProcessedNonce: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserBridgeStatsAvgAggregateInputType = {
    id?: true
    sourceChainId?: true
    destinationChainId?: true
    lastNonce?: true
    lastProcessedNonce?: true
  }

  export type UserBridgeStatsSumAggregateInputType = {
    id?: true
    sourceChainId?: true
    destinationChainId?: true
    lastNonce?: true
    lastProcessedNonce?: true
  }

  export type UserBridgeStatsMinAggregateInputType = {
    id?: true
    userAddress?: true
    totalBridged?: true
    lastToken?: true
    sourceChainId?: true
    destinationChainId?: true
    lastNonce?: true
    lastTxHash?: true
    lastUpdated?: true
    lastProcessedNonce?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserBridgeStatsMaxAggregateInputType = {
    id?: true
    userAddress?: true
    totalBridged?: true
    lastToken?: true
    sourceChainId?: true
    destinationChainId?: true
    lastNonce?: true
    lastTxHash?: true
    lastUpdated?: true
    lastProcessedNonce?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserBridgeStatsCountAggregateInputType = {
    id?: true
    userAddress?: true
    totalBridged?: true
    lastToken?: true
    sourceChainId?: true
    destinationChainId?: true
    lastNonce?: true
    lastTxHash?: true
    lastUpdated?: true
    lastProcessedNonce?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserBridgeStatsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserBridgeStats to aggregate.
     */
    where?: UserBridgeStatsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserBridgeStats to fetch.
     */
    orderBy?: UserBridgeStatsOrderByWithRelationInput | UserBridgeStatsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserBridgeStatsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserBridgeStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserBridgeStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned UserBridgeStats
    **/
    _count?: true | UserBridgeStatsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserBridgeStatsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserBridgeStatsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserBridgeStatsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserBridgeStatsMaxAggregateInputType
  }

  export type GetUserBridgeStatsAggregateType<T extends UserBridgeStatsAggregateArgs> = {
        [P in keyof T & keyof AggregateUserBridgeStats]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUserBridgeStats[P]>
      : GetScalarType<T[P], AggregateUserBridgeStats[P]>
  }




  export type UserBridgeStatsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserBridgeStatsWhereInput
    orderBy?: UserBridgeStatsOrderByWithAggregationInput | UserBridgeStatsOrderByWithAggregationInput[]
    by: UserBridgeStatsScalarFieldEnum[] | UserBridgeStatsScalarFieldEnum
    having?: UserBridgeStatsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserBridgeStatsCountAggregateInputType | true
    _avg?: UserBridgeStatsAvgAggregateInputType
    _sum?: UserBridgeStatsSumAggregateInputType
    _min?: UserBridgeStatsMinAggregateInputType
    _max?: UserBridgeStatsMaxAggregateInputType
  }

  export type UserBridgeStatsGroupByOutputType = {
    id: number
    userAddress: string
    totalBridged: string
    lastToken: string | null
    sourceChainId: number | null
    destinationChainId: number | null
    lastNonce: number | null
    lastTxHash: string | null
    lastUpdated: Date
    lastProcessedNonce: number
    createdAt: Date
    updatedAt: Date
    _count: UserBridgeStatsCountAggregateOutputType | null
    _avg: UserBridgeStatsAvgAggregateOutputType | null
    _sum: UserBridgeStatsSumAggregateOutputType | null
    _min: UserBridgeStatsMinAggregateOutputType | null
    _max: UserBridgeStatsMaxAggregateOutputType | null
  }

  type GetUserBridgeStatsGroupByPayload<T extends UserBridgeStatsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserBridgeStatsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserBridgeStatsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserBridgeStatsGroupByOutputType[P]>
            : GetScalarType<T[P], UserBridgeStatsGroupByOutputType[P]>
        }
      >
    >


  export type UserBridgeStatsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userAddress?: boolean
    totalBridged?: boolean
    lastToken?: boolean
    sourceChainId?: boolean
    destinationChainId?: boolean
    lastNonce?: boolean
    lastTxHash?: boolean
    lastUpdated?: boolean
    lastProcessedNonce?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["userBridgeStats"]>

  export type UserBridgeStatsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userAddress?: boolean
    totalBridged?: boolean
    lastToken?: boolean
    sourceChainId?: boolean
    destinationChainId?: boolean
    lastNonce?: boolean
    lastTxHash?: boolean
    lastUpdated?: boolean
    lastProcessedNonce?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["userBridgeStats"]>

  export type UserBridgeStatsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userAddress?: boolean
    totalBridged?: boolean
    lastToken?: boolean
    sourceChainId?: boolean
    destinationChainId?: boolean
    lastNonce?: boolean
    lastTxHash?: boolean
    lastUpdated?: boolean
    lastProcessedNonce?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["userBridgeStats"]>

  export type UserBridgeStatsSelectScalar = {
    id?: boolean
    userAddress?: boolean
    totalBridged?: boolean
    lastToken?: boolean
    sourceChainId?: boolean
    destinationChainId?: boolean
    lastNonce?: boolean
    lastTxHash?: boolean
    lastUpdated?: boolean
    lastProcessedNonce?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserBridgeStatsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userAddress" | "totalBridged" | "lastToken" | "sourceChainId" | "destinationChainId" | "lastNonce" | "lastTxHash" | "lastUpdated" | "lastProcessedNonce" | "createdAt" | "updatedAt", ExtArgs["result"]["userBridgeStats"]>

  export type $UserBridgeStatsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "UserBridgeStats"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userAddress: string
      totalBridged: string
      lastToken: string | null
      sourceChainId: number | null
      destinationChainId: number | null
      lastNonce: number | null
      lastTxHash: string | null
      lastUpdated: Date
      lastProcessedNonce: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["userBridgeStats"]>
    composites: {}
  }

  type UserBridgeStatsGetPayload<S extends boolean | null | undefined | UserBridgeStatsDefaultArgs> = $Result.GetResult<Prisma.$UserBridgeStatsPayload, S>

  type UserBridgeStatsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserBridgeStatsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserBridgeStatsCountAggregateInputType | true
    }

  export interface UserBridgeStatsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['UserBridgeStats'], meta: { name: 'UserBridgeStats' } }
    /**
     * Find zero or one UserBridgeStats that matches the filter.
     * @param {UserBridgeStatsFindUniqueArgs} args - Arguments to find a UserBridgeStats
     * @example
     * // Get one UserBridgeStats
     * const userBridgeStats = await prisma.userBridgeStats.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserBridgeStatsFindUniqueArgs>(args: SelectSubset<T, UserBridgeStatsFindUniqueArgs<ExtArgs>>): Prisma__UserBridgeStatsClient<$Result.GetResult<Prisma.$UserBridgeStatsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one UserBridgeStats that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserBridgeStatsFindUniqueOrThrowArgs} args - Arguments to find a UserBridgeStats
     * @example
     * // Get one UserBridgeStats
     * const userBridgeStats = await prisma.userBridgeStats.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserBridgeStatsFindUniqueOrThrowArgs>(args: SelectSubset<T, UserBridgeStatsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserBridgeStatsClient<$Result.GetResult<Prisma.$UserBridgeStatsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UserBridgeStats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserBridgeStatsFindFirstArgs} args - Arguments to find a UserBridgeStats
     * @example
     * // Get one UserBridgeStats
     * const userBridgeStats = await prisma.userBridgeStats.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserBridgeStatsFindFirstArgs>(args?: SelectSubset<T, UserBridgeStatsFindFirstArgs<ExtArgs>>): Prisma__UserBridgeStatsClient<$Result.GetResult<Prisma.$UserBridgeStatsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UserBridgeStats that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserBridgeStatsFindFirstOrThrowArgs} args - Arguments to find a UserBridgeStats
     * @example
     * // Get one UserBridgeStats
     * const userBridgeStats = await prisma.userBridgeStats.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserBridgeStatsFindFirstOrThrowArgs>(args?: SelectSubset<T, UserBridgeStatsFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserBridgeStatsClient<$Result.GetResult<Prisma.$UserBridgeStatsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more UserBridgeStats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserBridgeStatsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all UserBridgeStats
     * const userBridgeStats = await prisma.userBridgeStats.findMany()
     * 
     * // Get first 10 UserBridgeStats
     * const userBridgeStats = await prisma.userBridgeStats.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userBridgeStatsWithIdOnly = await prisma.userBridgeStats.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserBridgeStatsFindManyArgs>(args?: SelectSubset<T, UserBridgeStatsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserBridgeStatsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a UserBridgeStats.
     * @param {UserBridgeStatsCreateArgs} args - Arguments to create a UserBridgeStats.
     * @example
     * // Create one UserBridgeStats
     * const UserBridgeStats = await prisma.userBridgeStats.create({
     *   data: {
     *     // ... data to create a UserBridgeStats
     *   }
     * })
     * 
     */
    create<T extends UserBridgeStatsCreateArgs>(args: SelectSubset<T, UserBridgeStatsCreateArgs<ExtArgs>>): Prisma__UserBridgeStatsClient<$Result.GetResult<Prisma.$UserBridgeStatsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many UserBridgeStats.
     * @param {UserBridgeStatsCreateManyArgs} args - Arguments to create many UserBridgeStats.
     * @example
     * // Create many UserBridgeStats
     * const userBridgeStats = await prisma.userBridgeStats.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserBridgeStatsCreateManyArgs>(args?: SelectSubset<T, UserBridgeStatsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many UserBridgeStats and returns the data saved in the database.
     * @param {UserBridgeStatsCreateManyAndReturnArgs} args - Arguments to create many UserBridgeStats.
     * @example
     * // Create many UserBridgeStats
     * const userBridgeStats = await prisma.userBridgeStats.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many UserBridgeStats and only return the `id`
     * const userBridgeStatsWithIdOnly = await prisma.userBridgeStats.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserBridgeStatsCreateManyAndReturnArgs>(args?: SelectSubset<T, UserBridgeStatsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserBridgeStatsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a UserBridgeStats.
     * @param {UserBridgeStatsDeleteArgs} args - Arguments to delete one UserBridgeStats.
     * @example
     * // Delete one UserBridgeStats
     * const UserBridgeStats = await prisma.userBridgeStats.delete({
     *   where: {
     *     // ... filter to delete one UserBridgeStats
     *   }
     * })
     * 
     */
    delete<T extends UserBridgeStatsDeleteArgs>(args: SelectSubset<T, UserBridgeStatsDeleteArgs<ExtArgs>>): Prisma__UserBridgeStatsClient<$Result.GetResult<Prisma.$UserBridgeStatsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one UserBridgeStats.
     * @param {UserBridgeStatsUpdateArgs} args - Arguments to update one UserBridgeStats.
     * @example
     * // Update one UserBridgeStats
     * const userBridgeStats = await prisma.userBridgeStats.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserBridgeStatsUpdateArgs>(args: SelectSubset<T, UserBridgeStatsUpdateArgs<ExtArgs>>): Prisma__UserBridgeStatsClient<$Result.GetResult<Prisma.$UserBridgeStatsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more UserBridgeStats.
     * @param {UserBridgeStatsDeleteManyArgs} args - Arguments to filter UserBridgeStats to delete.
     * @example
     * // Delete a few UserBridgeStats
     * const { count } = await prisma.userBridgeStats.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserBridgeStatsDeleteManyArgs>(args?: SelectSubset<T, UserBridgeStatsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UserBridgeStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserBridgeStatsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many UserBridgeStats
     * const userBridgeStats = await prisma.userBridgeStats.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserBridgeStatsUpdateManyArgs>(args: SelectSubset<T, UserBridgeStatsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UserBridgeStats and returns the data updated in the database.
     * @param {UserBridgeStatsUpdateManyAndReturnArgs} args - Arguments to update many UserBridgeStats.
     * @example
     * // Update many UserBridgeStats
     * const userBridgeStats = await prisma.userBridgeStats.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more UserBridgeStats and only return the `id`
     * const userBridgeStatsWithIdOnly = await prisma.userBridgeStats.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserBridgeStatsUpdateManyAndReturnArgs>(args: SelectSubset<T, UserBridgeStatsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserBridgeStatsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one UserBridgeStats.
     * @param {UserBridgeStatsUpsertArgs} args - Arguments to update or create a UserBridgeStats.
     * @example
     * // Update or create a UserBridgeStats
     * const userBridgeStats = await prisma.userBridgeStats.upsert({
     *   create: {
     *     // ... data to create a UserBridgeStats
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the UserBridgeStats we want to update
     *   }
     * })
     */
    upsert<T extends UserBridgeStatsUpsertArgs>(args: SelectSubset<T, UserBridgeStatsUpsertArgs<ExtArgs>>): Prisma__UserBridgeStatsClient<$Result.GetResult<Prisma.$UserBridgeStatsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of UserBridgeStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserBridgeStatsCountArgs} args - Arguments to filter UserBridgeStats to count.
     * @example
     * // Count the number of UserBridgeStats
     * const count = await prisma.userBridgeStats.count({
     *   where: {
     *     // ... the filter for the UserBridgeStats we want to count
     *   }
     * })
    **/
    count<T extends UserBridgeStatsCountArgs>(
      args?: Subset<T, UserBridgeStatsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserBridgeStatsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a UserBridgeStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserBridgeStatsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserBridgeStatsAggregateArgs>(args: Subset<T, UserBridgeStatsAggregateArgs>): Prisma.PrismaPromise<GetUserBridgeStatsAggregateType<T>>

    /**
     * Group by UserBridgeStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserBridgeStatsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserBridgeStatsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserBridgeStatsGroupByArgs['orderBy'] }
        : { orderBy?: UserBridgeStatsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserBridgeStatsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserBridgeStatsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the UserBridgeStats model
   */
  readonly fields: UserBridgeStatsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for UserBridgeStats.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserBridgeStatsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the UserBridgeStats model
   */
  interface UserBridgeStatsFieldRefs {
    readonly id: FieldRef<"UserBridgeStats", 'Int'>
    readonly userAddress: FieldRef<"UserBridgeStats", 'String'>
    readonly totalBridged: FieldRef<"UserBridgeStats", 'String'>
    readonly lastToken: FieldRef<"UserBridgeStats", 'String'>
    readonly sourceChainId: FieldRef<"UserBridgeStats", 'Int'>
    readonly destinationChainId: FieldRef<"UserBridgeStats", 'Int'>
    readonly lastNonce: FieldRef<"UserBridgeStats", 'Int'>
    readonly lastTxHash: FieldRef<"UserBridgeStats", 'String'>
    readonly lastUpdated: FieldRef<"UserBridgeStats", 'DateTime'>
    readonly lastProcessedNonce: FieldRef<"UserBridgeStats", 'Int'>
    readonly createdAt: FieldRef<"UserBridgeStats", 'DateTime'>
    readonly updatedAt: FieldRef<"UserBridgeStats", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * UserBridgeStats findUnique
   */
  export type UserBridgeStatsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserBridgeStats
     */
    select?: UserBridgeStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserBridgeStats
     */
    omit?: UserBridgeStatsOmit<ExtArgs> | null
    /**
     * Filter, which UserBridgeStats to fetch.
     */
    where: UserBridgeStatsWhereUniqueInput
  }

  /**
   * UserBridgeStats findUniqueOrThrow
   */
  export type UserBridgeStatsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserBridgeStats
     */
    select?: UserBridgeStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserBridgeStats
     */
    omit?: UserBridgeStatsOmit<ExtArgs> | null
    /**
     * Filter, which UserBridgeStats to fetch.
     */
    where: UserBridgeStatsWhereUniqueInput
  }

  /**
   * UserBridgeStats findFirst
   */
  export type UserBridgeStatsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserBridgeStats
     */
    select?: UserBridgeStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserBridgeStats
     */
    omit?: UserBridgeStatsOmit<ExtArgs> | null
    /**
     * Filter, which UserBridgeStats to fetch.
     */
    where?: UserBridgeStatsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserBridgeStats to fetch.
     */
    orderBy?: UserBridgeStatsOrderByWithRelationInput | UserBridgeStatsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserBridgeStats.
     */
    cursor?: UserBridgeStatsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserBridgeStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserBridgeStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserBridgeStats.
     */
    distinct?: UserBridgeStatsScalarFieldEnum | UserBridgeStatsScalarFieldEnum[]
  }

  /**
   * UserBridgeStats findFirstOrThrow
   */
  export type UserBridgeStatsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserBridgeStats
     */
    select?: UserBridgeStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserBridgeStats
     */
    omit?: UserBridgeStatsOmit<ExtArgs> | null
    /**
     * Filter, which UserBridgeStats to fetch.
     */
    where?: UserBridgeStatsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserBridgeStats to fetch.
     */
    orderBy?: UserBridgeStatsOrderByWithRelationInput | UserBridgeStatsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserBridgeStats.
     */
    cursor?: UserBridgeStatsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserBridgeStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserBridgeStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserBridgeStats.
     */
    distinct?: UserBridgeStatsScalarFieldEnum | UserBridgeStatsScalarFieldEnum[]
  }

  /**
   * UserBridgeStats findMany
   */
  export type UserBridgeStatsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserBridgeStats
     */
    select?: UserBridgeStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserBridgeStats
     */
    omit?: UserBridgeStatsOmit<ExtArgs> | null
    /**
     * Filter, which UserBridgeStats to fetch.
     */
    where?: UserBridgeStatsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserBridgeStats to fetch.
     */
    orderBy?: UserBridgeStatsOrderByWithRelationInput | UserBridgeStatsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing UserBridgeStats.
     */
    cursor?: UserBridgeStatsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserBridgeStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserBridgeStats.
     */
    skip?: number
    distinct?: UserBridgeStatsScalarFieldEnum | UserBridgeStatsScalarFieldEnum[]
  }

  /**
   * UserBridgeStats create
   */
  export type UserBridgeStatsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserBridgeStats
     */
    select?: UserBridgeStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserBridgeStats
     */
    omit?: UserBridgeStatsOmit<ExtArgs> | null
    /**
     * The data needed to create a UserBridgeStats.
     */
    data: XOR<UserBridgeStatsCreateInput, UserBridgeStatsUncheckedCreateInput>
  }

  /**
   * UserBridgeStats createMany
   */
  export type UserBridgeStatsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many UserBridgeStats.
     */
    data: UserBridgeStatsCreateManyInput | UserBridgeStatsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UserBridgeStats createManyAndReturn
   */
  export type UserBridgeStatsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserBridgeStats
     */
    select?: UserBridgeStatsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UserBridgeStats
     */
    omit?: UserBridgeStatsOmit<ExtArgs> | null
    /**
     * The data used to create many UserBridgeStats.
     */
    data: UserBridgeStatsCreateManyInput | UserBridgeStatsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UserBridgeStats update
   */
  export type UserBridgeStatsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserBridgeStats
     */
    select?: UserBridgeStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserBridgeStats
     */
    omit?: UserBridgeStatsOmit<ExtArgs> | null
    /**
     * The data needed to update a UserBridgeStats.
     */
    data: XOR<UserBridgeStatsUpdateInput, UserBridgeStatsUncheckedUpdateInput>
    /**
     * Choose, which UserBridgeStats to update.
     */
    where: UserBridgeStatsWhereUniqueInput
  }

  /**
   * UserBridgeStats updateMany
   */
  export type UserBridgeStatsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update UserBridgeStats.
     */
    data: XOR<UserBridgeStatsUpdateManyMutationInput, UserBridgeStatsUncheckedUpdateManyInput>
    /**
     * Filter which UserBridgeStats to update
     */
    where?: UserBridgeStatsWhereInput
    /**
     * Limit how many UserBridgeStats to update.
     */
    limit?: number
  }

  /**
   * UserBridgeStats updateManyAndReturn
   */
  export type UserBridgeStatsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserBridgeStats
     */
    select?: UserBridgeStatsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UserBridgeStats
     */
    omit?: UserBridgeStatsOmit<ExtArgs> | null
    /**
     * The data used to update UserBridgeStats.
     */
    data: XOR<UserBridgeStatsUpdateManyMutationInput, UserBridgeStatsUncheckedUpdateManyInput>
    /**
     * Filter which UserBridgeStats to update
     */
    where?: UserBridgeStatsWhereInput
    /**
     * Limit how many UserBridgeStats to update.
     */
    limit?: number
  }

  /**
   * UserBridgeStats upsert
   */
  export type UserBridgeStatsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserBridgeStats
     */
    select?: UserBridgeStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserBridgeStats
     */
    omit?: UserBridgeStatsOmit<ExtArgs> | null
    /**
     * The filter to search for the UserBridgeStats to update in case it exists.
     */
    where: UserBridgeStatsWhereUniqueInput
    /**
     * In case the UserBridgeStats found by the `where` argument doesn't exist, create a new UserBridgeStats with this data.
     */
    create: XOR<UserBridgeStatsCreateInput, UserBridgeStatsUncheckedCreateInput>
    /**
     * In case the UserBridgeStats was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserBridgeStatsUpdateInput, UserBridgeStatsUncheckedUpdateInput>
  }

  /**
   * UserBridgeStats delete
   */
  export type UserBridgeStatsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserBridgeStats
     */
    select?: UserBridgeStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserBridgeStats
     */
    omit?: UserBridgeStatsOmit<ExtArgs> | null
    /**
     * Filter which UserBridgeStats to delete.
     */
    where: UserBridgeStatsWhereUniqueInput
  }

  /**
   * UserBridgeStats deleteMany
   */
  export type UserBridgeStatsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserBridgeStats to delete
     */
    where?: UserBridgeStatsWhereInput
    /**
     * Limit how many UserBridgeStats to delete.
     */
    limit?: number
  }

  /**
   * UserBridgeStats without action
   */
  export type UserBridgeStatsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserBridgeStats
     */
    select?: UserBridgeStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserBridgeStats
     */
    omit?: UserBridgeStatsOmit<ExtArgs> | null
  }


  /**
   * Model BlockTracker
   */

  export type AggregateBlockTracker = {
    _count: BlockTrackerCountAggregateOutputType | null
    _avg: BlockTrackerAvgAggregateOutputType | null
    _sum: BlockTrackerSumAggregateOutputType | null
    _min: BlockTrackerMinAggregateOutputType | null
    _max: BlockTrackerMaxAggregateOutputType | null
  }

  export type BlockTrackerAvgAggregateOutputType = {
    id: number | null
    lastBlock: number | null
  }

  export type BlockTrackerSumAggregateOutputType = {
    id: number | null
    lastBlock: number | null
  }

  export type BlockTrackerMinAggregateOutputType = {
    id: number | null
    chainKey: string | null
    lastBlock: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BlockTrackerMaxAggregateOutputType = {
    id: number | null
    chainKey: string | null
    lastBlock: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BlockTrackerCountAggregateOutputType = {
    id: number
    chainKey: number
    lastBlock: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type BlockTrackerAvgAggregateInputType = {
    id?: true
    lastBlock?: true
  }

  export type BlockTrackerSumAggregateInputType = {
    id?: true
    lastBlock?: true
  }

  export type BlockTrackerMinAggregateInputType = {
    id?: true
    chainKey?: true
    lastBlock?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BlockTrackerMaxAggregateInputType = {
    id?: true
    chainKey?: true
    lastBlock?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BlockTrackerCountAggregateInputType = {
    id?: true
    chainKey?: true
    lastBlock?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type BlockTrackerAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BlockTracker to aggregate.
     */
    where?: BlockTrackerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BlockTrackers to fetch.
     */
    orderBy?: BlockTrackerOrderByWithRelationInput | BlockTrackerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BlockTrackerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BlockTrackers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BlockTrackers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BlockTrackers
    **/
    _count?: true | BlockTrackerCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BlockTrackerAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BlockTrackerSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BlockTrackerMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BlockTrackerMaxAggregateInputType
  }

  export type GetBlockTrackerAggregateType<T extends BlockTrackerAggregateArgs> = {
        [P in keyof T & keyof AggregateBlockTracker]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBlockTracker[P]>
      : GetScalarType<T[P], AggregateBlockTracker[P]>
  }




  export type BlockTrackerGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BlockTrackerWhereInput
    orderBy?: BlockTrackerOrderByWithAggregationInput | BlockTrackerOrderByWithAggregationInput[]
    by: BlockTrackerScalarFieldEnum[] | BlockTrackerScalarFieldEnum
    having?: BlockTrackerScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BlockTrackerCountAggregateInputType | true
    _avg?: BlockTrackerAvgAggregateInputType
    _sum?: BlockTrackerSumAggregateInputType
    _min?: BlockTrackerMinAggregateInputType
    _max?: BlockTrackerMaxAggregateInputType
  }

  export type BlockTrackerGroupByOutputType = {
    id: number
    chainKey: string
    lastBlock: number
    createdAt: Date
    updatedAt: Date
    _count: BlockTrackerCountAggregateOutputType | null
    _avg: BlockTrackerAvgAggregateOutputType | null
    _sum: BlockTrackerSumAggregateOutputType | null
    _min: BlockTrackerMinAggregateOutputType | null
    _max: BlockTrackerMaxAggregateOutputType | null
  }

  type GetBlockTrackerGroupByPayload<T extends BlockTrackerGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BlockTrackerGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BlockTrackerGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BlockTrackerGroupByOutputType[P]>
            : GetScalarType<T[P], BlockTrackerGroupByOutputType[P]>
        }
      >
    >


  export type BlockTrackerSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    chainKey?: boolean
    lastBlock?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["blockTracker"]>

  export type BlockTrackerSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    chainKey?: boolean
    lastBlock?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["blockTracker"]>

  export type BlockTrackerSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    chainKey?: boolean
    lastBlock?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["blockTracker"]>

  export type BlockTrackerSelectScalar = {
    id?: boolean
    chainKey?: boolean
    lastBlock?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type BlockTrackerOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "chainKey" | "lastBlock" | "createdAt" | "updatedAt", ExtArgs["result"]["blockTracker"]>

  export type $BlockTrackerPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BlockTracker"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      chainKey: string
      lastBlock: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["blockTracker"]>
    composites: {}
  }

  type BlockTrackerGetPayload<S extends boolean | null | undefined | BlockTrackerDefaultArgs> = $Result.GetResult<Prisma.$BlockTrackerPayload, S>

  type BlockTrackerCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BlockTrackerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BlockTrackerCountAggregateInputType | true
    }

  export interface BlockTrackerDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BlockTracker'], meta: { name: 'BlockTracker' } }
    /**
     * Find zero or one BlockTracker that matches the filter.
     * @param {BlockTrackerFindUniqueArgs} args - Arguments to find a BlockTracker
     * @example
     * // Get one BlockTracker
     * const blockTracker = await prisma.blockTracker.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BlockTrackerFindUniqueArgs>(args: SelectSubset<T, BlockTrackerFindUniqueArgs<ExtArgs>>): Prisma__BlockTrackerClient<$Result.GetResult<Prisma.$BlockTrackerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BlockTracker that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BlockTrackerFindUniqueOrThrowArgs} args - Arguments to find a BlockTracker
     * @example
     * // Get one BlockTracker
     * const blockTracker = await prisma.blockTracker.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BlockTrackerFindUniqueOrThrowArgs>(args: SelectSubset<T, BlockTrackerFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BlockTrackerClient<$Result.GetResult<Prisma.$BlockTrackerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BlockTracker that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlockTrackerFindFirstArgs} args - Arguments to find a BlockTracker
     * @example
     * // Get one BlockTracker
     * const blockTracker = await prisma.blockTracker.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BlockTrackerFindFirstArgs>(args?: SelectSubset<T, BlockTrackerFindFirstArgs<ExtArgs>>): Prisma__BlockTrackerClient<$Result.GetResult<Prisma.$BlockTrackerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BlockTracker that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlockTrackerFindFirstOrThrowArgs} args - Arguments to find a BlockTracker
     * @example
     * // Get one BlockTracker
     * const blockTracker = await prisma.blockTracker.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BlockTrackerFindFirstOrThrowArgs>(args?: SelectSubset<T, BlockTrackerFindFirstOrThrowArgs<ExtArgs>>): Prisma__BlockTrackerClient<$Result.GetResult<Prisma.$BlockTrackerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BlockTrackers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlockTrackerFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BlockTrackers
     * const blockTrackers = await prisma.blockTracker.findMany()
     * 
     * // Get first 10 BlockTrackers
     * const blockTrackers = await prisma.blockTracker.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const blockTrackerWithIdOnly = await prisma.blockTracker.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BlockTrackerFindManyArgs>(args?: SelectSubset<T, BlockTrackerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BlockTrackerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BlockTracker.
     * @param {BlockTrackerCreateArgs} args - Arguments to create a BlockTracker.
     * @example
     * // Create one BlockTracker
     * const BlockTracker = await prisma.blockTracker.create({
     *   data: {
     *     // ... data to create a BlockTracker
     *   }
     * })
     * 
     */
    create<T extends BlockTrackerCreateArgs>(args: SelectSubset<T, BlockTrackerCreateArgs<ExtArgs>>): Prisma__BlockTrackerClient<$Result.GetResult<Prisma.$BlockTrackerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BlockTrackers.
     * @param {BlockTrackerCreateManyArgs} args - Arguments to create many BlockTrackers.
     * @example
     * // Create many BlockTrackers
     * const blockTracker = await prisma.blockTracker.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BlockTrackerCreateManyArgs>(args?: SelectSubset<T, BlockTrackerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BlockTrackers and returns the data saved in the database.
     * @param {BlockTrackerCreateManyAndReturnArgs} args - Arguments to create many BlockTrackers.
     * @example
     * // Create many BlockTrackers
     * const blockTracker = await prisma.blockTracker.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BlockTrackers and only return the `id`
     * const blockTrackerWithIdOnly = await prisma.blockTracker.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BlockTrackerCreateManyAndReturnArgs>(args?: SelectSubset<T, BlockTrackerCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BlockTrackerPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BlockTracker.
     * @param {BlockTrackerDeleteArgs} args - Arguments to delete one BlockTracker.
     * @example
     * // Delete one BlockTracker
     * const BlockTracker = await prisma.blockTracker.delete({
     *   where: {
     *     // ... filter to delete one BlockTracker
     *   }
     * })
     * 
     */
    delete<T extends BlockTrackerDeleteArgs>(args: SelectSubset<T, BlockTrackerDeleteArgs<ExtArgs>>): Prisma__BlockTrackerClient<$Result.GetResult<Prisma.$BlockTrackerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BlockTracker.
     * @param {BlockTrackerUpdateArgs} args - Arguments to update one BlockTracker.
     * @example
     * // Update one BlockTracker
     * const blockTracker = await prisma.blockTracker.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BlockTrackerUpdateArgs>(args: SelectSubset<T, BlockTrackerUpdateArgs<ExtArgs>>): Prisma__BlockTrackerClient<$Result.GetResult<Prisma.$BlockTrackerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BlockTrackers.
     * @param {BlockTrackerDeleteManyArgs} args - Arguments to filter BlockTrackers to delete.
     * @example
     * // Delete a few BlockTrackers
     * const { count } = await prisma.blockTracker.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BlockTrackerDeleteManyArgs>(args?: SelectSubset<T, BlockTrackerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BlockTrackers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlockTrackerUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BlockTrackers
     * const blockTracker = await prisma.blockTracker.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BlockTrackerUpdateManyArgs>(args: SelectSubset<T, BlockTrackerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BlockTrackers and returns the data updated in the database.
     * @param {BlockTrackerUpdateManyAndReturnArgs} args - Arguments to update many BlockTrackers.
     * @example
     * // Update many BlockTrackers
     * const blockTracker = await prisma.blockTracker.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BlockTrackers and only return the `id`
     * const blockTrackerWithIdOnly = await prisma.blockTracker.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BlockTrackerUpdateManyAndReturnArgs>(args: SelectSubset<T, BlockTrackerUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BlockTrackerPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BlockTracker.
     * @param {BlockTrackerUpsertArgs} args - Arguments to update or create a BlockTracker.
     * @example
     * // Update or create a BlockTracker
     * const blockTracker = await prisma.blockTracker.upsert({
     *   create: {
     *     // ... data to create a BlockTracker
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BlockTracker we want to update
     *   }
     * })
     */
    upsert<T extends BlockTrackerUpsertArgs>(args: SelectSubset<T, BlockTrackerUpsertArgs<ExtArgs>>): Prisma__BlockTrackerClient<$Result.GetResult<Prisma.$BlockTrackerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BlockTrackers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlockTrackerCountArgs} args - Arguments to filter BlockTrackers to count.
     * @example
     * // Count the number of BlockTrackers
     * const count = await prisma.blockTracker.count({
     *   where: {
     *     // ... the filter for the BlockTrackers we want to count
     *   }
     * })
    **/
    count<T extends BlockTrackerCountArgs>(
      args?: Subset<T, BlockTrackerCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BlockTrackerCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BlockTracker.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlockTrackerAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BlockTrackerAggregateArgs>(args: Subset<T, BlockTrackerAggregateArgs>): Prisma.PrismaPromise<GetBlockTrackerAggregateType<T>>

    /**
     * Group by BlockTracker.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlockTrackerGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BlockTrackerGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BlockTrackerGroupByArgs['orderBy'] }
        : { orderBy?: BlockTrackerGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BlockTrackerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBlockTrackerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BlockTracker model
   */
  readonly fields: BlockTrackerFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BlockTracker.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BlockTrackerClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the BlockTracker model
   */
  interface BlockTrackerFieldRefs {
    readonly id: FieldRef<"BlockTracker", 'Int'>
    readonly chainKey: FieldRef<"BlockTracker", 'String'>
    readonly lastBlock: FieldRef<"BlockTracker", 'Int'>
    readonly createdAt: FieldRef<"BlockTracker", 'DateTime'>
    readonly updatedAt: FieldRef<"BlockTracker", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * BlockTracker findUnique
   */
  export type BlockTrackerFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlockTracker
     */
    select?: BlockTrackerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BlockTracker
     */
    omit?: BlockTrackerOmit<ExtArgs> | null
    /**
     * Filter, which BlockTracker to fetch.
     */
    where: BlockTrackerWhereUniqueInput
  }

  /**
   * BlockTracker findUniqueOrThrow
   */
  export type BlockTrackerFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlockTracker
     */
    select?: BlockTrackerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BlockTracker
     */
    omit?: BlockTrackerOmit<ExtArgs> | null
    /**
     * Filter, which BlockTracker to fetch.
     */
    where: BlockTrackerWhereUniqueInput
  }

  /**
   * BlockTracker findFirst
   */
  export type BlockTrackerFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlockTracker
     */
    select?: BlockTrackerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BlockTracker
     */
    omit?: BlockTrackerOmit<ExtArgs> | null
    /**
     * Filter, which BlockTracker to fetch.
     */
    where?: BlockTrackerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BlockTrackers to fetch.
     */
    orderBy?: BlockTrackerOrderByWithRelationInput | BlockTrackerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BlockTrackers.
     */
    cursor?: BlockTrackerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BlockTrackers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BlockTrackers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BlockTrackers.
     */
    distinct?: BlockTrackerScalarFieldEnum | BlockTrackerScalarFieldEnum[]
  }

  /**
   * BlockTracker findFirstOrThrow
   */
  export type BlockTrackerFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlockTracker
     */
    select?: BlockTrackerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BlockTracker
     */
    omit?: BlockTrackerOmit<ExtArgs> | null
    /**
     * Filter, which BlockTracker to fetch.
     */
    where?: BlockTrackerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BlockTrackers to fetch.
     */
    orderBy?: BlockTrackerOrderByWithRelationInput | BlockTrackerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BlockTrackers.
     */
    cursor?: BlockTrackerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BlockTrackers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BlockTrackers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BlockTrackers.
     */
    distinct?: BlockTrackerScalarFieldEnum | BlockTrackerScalarFieldEnum[]
  }

  /**
   * BlockTracker findMany
   */
  export type BlockTrackerFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlockTracker
     */
    select?: BlockTrackerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BlockTracker
     */
    omit?: BlockTrackerOmit<ExtArgs> | null
    /**
     * Filter, which BlockTrackers to fetch.
     */
    where?: BlockTrackerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BlockTrackers to fetch.
     */
    orderBy?: BlockTrackerOrderByWithRelationInput | BlockTrackerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BlockTrackers.
     */
    cursor?: BlockTrackerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BlockTrackers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BlockTrackers.
     */
    skip?: number
    distinct?: BlockTrackerScalarFieldEnum | BlockTrackerScalarFieldEnum[]
  }

  /**
   * BlockTracker create
   */
  export type BlockTrackerCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlockTracker
     */
    select?: BlockTrackerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BlockTracker
     */
    omit?: BlockTrackerOmit<ExtArgs> | null
    /**
     * The data needed to create a BlockTracker.
     */
    data: XOR<BlockTrackerCreateInput, BlockTrackerUncheckedCreateInput>
  }

  /**
   * BlockTracker createMany
   */
  export type BlockTrackerCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BlockTrackers.
     */
    data: BlockTrackerCreateManyInput | BlockTrackerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BlockTracker createManyAndReturn
   */
  export type BlockTrackerCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlockTracker
     */
    select?: BlockTrackerSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BlockTracker
     */
    omit?: BlockTrackerOmit<ExtArgs> | null
    /**
     * The data used to create many BlockTrackers.
     */
    data: BlockTrackerCreateManyInput | BlockTrackerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BlockTracker update
   */
  export type BlockTrackerUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlockTracker
     */
    select?: BlockTrackerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BlockTracker
     */
    omit?: BlockTrackerOmit<ExtArgs> | null
    /**
     * The data needed to update a BlockTracker.
     */
    data: XOR<BlockTrackerUpdateInput, BlockTrackerUncheckedUpdateInput>
    /**
     * Choose, which BlockTracker to update.
     */
    where: BlockTrackerWhereUniqueInput
  }

  /**
   * BlockTracker updateMany
   */
  export type BlockTrackerUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BlockTrackers.
     */
    data: XOR<BlockTrackerUpdateManyMutationInput, BlockTrackerUncheckedUpdateManyInput>
    /**
     * Filter which BlockTrackers to update
     */
    where?: BlockTrackerWhereInput
    /**
     * Limit how many BlockTrackers to update.
     */
    limit?: number
  }

  /**
   * BlockTracker updateManyAndReturn
   */
  export type BlockTrackerUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlockTracker
     */
    select?: BlockTrackerSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BlockTracker
     */
    omit?: BlockTrackerOmit<ExtArgs> | null
    /**
     * The data used to update BlockTrackers.
     */
    data: XOR<BlockTrackerUpdateManyMutationInput, BlockTrackerUncheckedUpdateManyInput>
    /**
     * Filter which BlockTrackers to update
     */
    where?: BlockTrackerWhereInput
    /**
     * Limit how many BlockTrackers to update.
     */
    limit?: number
  }

  /**
   * BlockTracker upsert
   */
  export type BlockTrackerUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlockTracker
     */
    select?: BlockTrackerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BlockTracker
     */
    omit?: BlockTrackerOmit<ExtArgs> | null
    /**
     * The filter to search for the BlockTracker to update in case it exists.
     */
    where: BlockTrackerWhereUniqueInput
    /**
     * In case the BlockTracker found by the `where` argument doesn't exist, create a new BlockTracker with this data.
     */
    create: XOR<BlockTrackerCreateInput, BlockTrackerUncheckedCreateInput>
    /**
     * In case the BlockTracker was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BlockTrackerUpdateInput, BlockTrackerUncheckedUpdateInput>
  }

  /**
   * BlockTracker delete
   */
  export type BlockTrackerDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlockTracker
     */
    select?: BlockTrackerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BlockTracker
     */
    omit?: BlockTrackerOmit<ExtArgs> | null
    /**
     * Filter which BlockTracker to delete.
     */
    where: BlockTrackerWhereUniqueInput
  }

  /**
   * BlockTracker deleteMany
   */
  export type BlockTrackerDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BlockTrackers to delete
     */
    where?: BlockTrackerWhereInput
    /**
     * Limit how many BlockTrackers to delete.
     */
    limit?: number
  }

  /**
   * BlockTracker without action
   */
  export type BlockTrackerDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlockTracker
     */
    select?: BlockTrackerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BlockTracker
     */
    omit?: BlockTrackerOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserBridgeStatsScalarFieldEnum: {
    id: 'id',
    userAddress: 'userAddress',
    totalBridged: 'totalBridged',
    lastToken: 'lastToken',
    sourceChainId: 'sourceChainId',
    destinationChainId: 'destinationChainId',
    lastNonce: 'lastNonce',
    lastTxHash: 'lastTxHash',
    lastUpdated: 'lastUpdated',
    lastProcessedNonce: 'lastProcessedNonce',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserBridgeStatsScalarFieldEnum = (typeof UserBridgeStatsScalarFieldEnum)[keyof typeof UserBridgeStatsScalarFieldEnum]


  export const BlockTrackerScalarFieldEnum: {
    id: 'id',
    chainKey: 'chainKey',
    lastBlock: 'lastBlock',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type BlockTrackerScalarFieldEnum = (typeof BlockTrackerScalarFieldEnum)[keyof typeof BlockTrackerScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserBridgeStatsWhereInput = {
    AND?: UserBridgeStatsWhereInput | UserBridgeStatsWhereInput[]
    OR?: UserBridgeStatsWhereInput[]
    NOT?: UserBridgeStatsWhereInput | UserBridgeStatsWhereInput[]
    id?: IntFilter<"UserBridgeStats"> | number
    userAddress?: StringFilter<"UserBridgeStats"> | string
    totalBridged?: StringFilter<"UserBridgeStats"> | string
    lastToken?: StringNullableFilter<"UserBridgeStats"> | string | null
    sourceChainId?: IntNullableFilter<"UserBridgeStats"> | number | null
    destinationChainId?: IntNullableFilter<"UserBridgeStats"> | number | null
    lastNonce?: IntNullableFilter<"UserBridgeStats"> | number | null
    lastTxHash?: StringNullableFilter<"UserBridgeStats"> | string | null
    lastUpdated?: DateTimeFilter<"UserBridgeStats"> | Date | string
    lastProcessedNonce?: IntFilter<"UserBridgeStats"> | number
    createdAt?: DateTimeFilter<"UserBridgeStats"> | Date | string
    updatedAt?: DateTimeFilter<"UserBridgeStats"> | Date | string
  }

  export type UserBridgeStatsOrderByWithRelationInput = {
    id?: SortOrder
    userAddress?: SortOrder
    totalBridged?: SortOrder
    lastToken?: SortOrderInput | SortOrder
    sourceChainId?: SortOrderInput | SortOrder
    destinationChainId?: SortOrderInput | SortOrder
    lastNonce?: SortOrderInput | SortOrder
    lastTxHash?: SortOrderInput | SortOrder
    lastUpdated?: SortOrder
    lastProcessedNonce?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserBridgeStatsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    userAddress?: string
    AND?: UserBridgeStatsWhereInput | UserBridgeStatsWhereInput[]
    OR?: UserBridgeStatsWhereInput[]
    NOT?: UserBridgeStatsWhereInput | UserBridgeStatsWhereInput[]
    totalBridged?: StringFilter<"UserBridgeStats"> | string
    lastToken?: StringNullableFilter<"UserBridgeStats"> | string | null
    sourceChainId?: IntNullableFilter<"UserBridgeStats"> | number | null
    destinationChainId?: IntNullableFilter<"UserBridgeStats"> | number | null
    lastNonce?: IntNullableFilter<"UserBridgeStats"> | number | null
    lastTxHash?: StringNullableFilter<"UserBridgeStats"> | string | null
    lastUpdated?: DateTimeFilter<"UserBridgeStats"> | Date | string
    lastProcessedNonce?: IntFilter<"UserBridgeStats"> | number
    createdAt?: DateTimeFilter<"UserBridgeStats"> | Date | string
    updatedAt?: DateTimeFilter<"UserBridgeStats"> | Date | string
  }, "id" | "userAddress">

  export type UserBridgeStatsOrderByWithAggregationInput = {
    id?: SortOrder
    userAddress?: SortOrder
    totalBridged?: SortOrder
    lastToken?: SortOrderInput | SortOrder
    sourceChainId?: SortOrderInput | SortOrder
    destinationChainId?: SortOrderInput | SortOrder
    lastNonce?: SortOrderInput | SortOrder
    lastTxHash?: SortOrderInput | SortOrder
    lastUpdated?: SortOrder
    lastProcessedNonce?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserBridgeStatsCountOrderByAggregateInput
    _avg?: UserBridgeStatsAvgOrderByAggregateInput
    _max?: UserBridgeStatsMaxOrderByAggregateInput
    _min?: UserBridgeStatsMinOrderByAggregateInput
    _sum?: UserBridgeStatsSumOrderByAggregateInput
  }

  export type UserBridgeStatsScalarWhereWithAggregatesInput = {
    AND?: UserBridgeStatsScalarWhereWithAggregatesInput | UserBridgeStatsScalarWhereWithAggregatesInput[]
    OR?: UserBridgeStatsScalarWhereWithAggregatesInput[]
    NOT?: UserBridgeStatsScalarWhereWithAggregatesInput | UserBridgeStatsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"UserBridgeStats"> | number
    userAddress?: StringWithAggregatesFilter<"UserBridgeStats"> | string
    totalBridged?: StringWithAggregatesFilter<"UserBridgeStats"> | string
    lastToken?: StringNullableWithAggregatesFilter<"UserBridgeStats"> | string | null
    sourceChainId?: IntNullableWithAggregatesFilter<"UserBridgeStats"> | number | null
    destinationChainId?: IntNullableWithAggregatesFilter<"UserBridgeStats"> | number | null
    lastNonce?: IntNullableWithAggregatesFilter<"UserBridgeStats"> | number | null
    lastTxHash?: StringNullableWithAggregatesFilter<"UserBridgeStats"> | string | null
    lastUpdated?: DateTimeWithAggregatesFilter<"UserBridgeStats"> | Date | string
    lastProcessedNonce?: IntWithAggregatesFilter<"UserBridgeStats"> | number
    createdAt?: DateTimeWithAggregatesFilter<"UserBridgeStats"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"UserBridgeStats"> | Date | string
  }

  export type BlockTrackerWhereInput = {
    AND?: BlockTrackerWhereInput | BlockTrackerWhereInput[]
    OR?: BlockTrackerWhereInput[]
    NOT?: BlockTrackerWhereInput | BlockTrackerWhereInput[]
    id?: IntFilter<"BlockTracker"> | number
    chainKey?: StringFilter<"BlockTracker"> | string
    lastBlock?: IntFilter<"BlockTracker"> | number
    createdAt?: DateTimeFilter<"BlockTracker"> | Date | string
    updatedAt?: DateTimeFilter<"BlockTracker"> | Date | string
  }

  export type BlockTrackerOrderByWithRelationInput = {
    id?: SortOrder
    chainKey?: SortOrder
    lastBlock?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BlockTrackerWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    chainKey?: string
    AND?: BlockTrackerWhereInput | BlockTrackerWhereInput[]
    OR?: BlockTrackerWhereInput[]
    NOT?: BlockTrackerWhereInput | BlockTrackerWhereInput[]
    lastBlock?: IntFilter<"BlockTracker"> | number
    createdAt?: DateTimeFilter<"BlockTracker"> | Date | string
    updatedAt?: DateTimeFilter<"BlockTracker"> | Date | string
  }, "id" | "chainKey">

  export type BlockTrackerOrderByWithAggregationInput = {
    id?: SortOrder
    chainKey?: SortOrder
    lastBlock?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: BlockTrackerCountOrderByAggregateInput
    _avg?: BlockTrackerAvgOrderByAggregateInput
    _max?: BlockTrackerMaxOrderByAggregateInput
    _min?: BlockTrackerMinOrderByAggregateInput
    _sum?: BlockTrackerSumOrderByAggregateInput
  }

  export type BlockTrackerScalarWhereWithAggregatesInput = {
    AND?: BlockTrackerScalarWhereWithAggregatesInput | BlockTrackerScalarWhereWithAggregatesInput[]
    OR?: BlockTrackerScalarWhereWithAggregatesInput[]
    NOT?: BlockTrackerScalarWhereWithAggregatesInput | BlockTrackerScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"BlockTracker"> | number
    chainKey?: StringWithAggregatesFilter<"BlockTracker"> | string
    lastBlock?: IntWithAggregatesFilter<"BlockTracker"> | number
    createdAt?: DateTimeWithAggregatesFilter<"BlockTracker"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"BlockTracker"> | Date | string
  }

  export type UserBridgeStatsCreateInput = {
    userAddress: string
    totalBridged?: string
    lastToken?: string | null
    sourceChainId?: number | null
    destinationChainId?: number | null
    lastNonce?: number | null
    lastTxHash?: string | null
    lastUpdated?: Date | string
    lastProcessedNonce?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserBridgeStatsUncheckedCreateInput = {
    id?: number
    userAddress: string
    totalBridged?: string
    lastToken?: string | null
    sourceChainId?: number | null
    destinationChainId?: number | null
    lastNonce?: number | null
    lastTxHash?: string | null
    lastUpdated?: Date | string
    lastProcessedNonce?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserBridgeStatsUpdateInput = {
    userAddress?: StringFieldUpdateOperationsInput | string
    totalBridged?: StringFieldUpdateOperationsInput | string
    lastToken?: NullableStringFieldUpdateOperationsInput | string | null
    sourceChainId?: NullableIntFieldUpdateOperationsInput | number | null
    destinationChainId?: NullableIntFieldUpdateOperationsInput | number | null
    lastNonce?: NullableIntFieldUpdateOperationsInput | number | null
    lastTxHash?: NullableStringFieldUpdateOperationsInput | string | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    lastProcessedNonce?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserBridgeStatsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userAddress?: StringFieldUpdateOperationsInput | string
    totalBridged?: StringFieldUpdateOperationsInput | string
    lastToken?: NullableStringFieldUpdateOperationsInput | string | null
    sourceChainId?: NullableIntFieldUpdateOperationsInput | number | null
    destinationChainId?: NullableIntFieldUpdateOperationsInput | number | null
    lastNonce?: NullableIntFieldUpdateOperationsInput | number | null
    lastTxHash?: NullableStringFieldUpdateOperationsInput | string | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    lastProcessedNonce?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserBridgeStatsCreateManyInput = {
    id?: number
    userAddress: string
    totalBridged?: string
    lastToken?: string | null
    sourceChainId?: number | null
    destinationChainId?: number | null
    lastNonce?: number | null
    lastTxHash?: string | null
    lastUpdated?: Date | string
    lastProcessedNonce?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserBridgeStatsUpdateManyMutationInput = {
    userAddress?: StringFieldUpdateOperationsInput | string
    totalBridged?: StringFieldUpdateOperationsInput | string
    lastToken?: NullableStringFieldUpdateOperationsInput | string | null
    sourceChainId?: NullableIntFieldUpdateOperationsInput | number | null
    destinationChainId?: NullableIntFieldUpdateOperationsInput | number | null
    lastNonce?: NullableIntFieldUpdateOperationsInput | number | null
    lastTxHash?: NullableStringFieldUpdateOperationsInput | string | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    lastProcessedNonce?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserBridgeStatsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userAddress?: StringFieldUpdateOperationsInput | string
    totalBridged?: StringFieldUpdateOperationsInput | string
    lastToken?: NullableStringFieldUpdateOperationsInput | string | null
    sourceChainId?: NullableIntFieldUpdateOperationsInput | number | null
    destinationChainId?: NullableIntFieldUpdateOperationsInput | number | null
    lastNonce?: NullableIntFieldUpdateOperationsInput | number | null
    lastTxHash?: NullableStringFieldUpdateOperationsInput | string | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    lastProcessedNonce?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BlockTrackerCreateInput = {
    chainKey: string
    lastBlock: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BlockTrackerUncheckedCreateInput = {
    id?: number
    chainKey: string
    lastBlock: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BlockTrackerUpdateInput = {
    chainKey?: StringFieldUpdateOperationsInput | string
    lastBlock?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BlockTrackerUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    chainKey?: StringFieldUpdateOperationsInput | string
    lastBlock?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BlockTrackerCreateManyInput = {
    id?: number
    chainKey: string
    lastBlock: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BlockTrackerUpdateManyMutationInput = {
    chainKey?: StringFieldUpdateOperationsInput | string
    lastBlock?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BlockTrackerUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    chainKey?: StringFieldUpdateOperationsInput | string
    lastBlock?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type UserBridgeStatsCountOrderByAggregateInput = {
    id?: SortOrder
    userAddress?: SortOrder
    totalBridged?: SortOrder
    lastToken?: SortOrder
    sourceChainId?: SortOrder
    destinationChainId?: SortOrder
    lastNonce?: SortOrder
    lastTxHash?: SortOrder
    lastUpdated?: SortOrder
    lastProcessedNonce?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserBridgeStatsAvgOrderByAggregateInput = {
    id?: SortOrder
    sourceChainId?: SortOrder
    destinationChainId?: SortOrder
    lastNonce?: SortOrder
    lastProcessedNonce?: SortOrder
  }

  export type UserBridgeStatsMaxOrderByAggregateInput = {
    id?: SortOrder
    userAddress?: SortOrder
    totalBridged?: SortOrder
    lastToken?: SortOrder
    sourceChainId?: SortOrder
    destinationChainId?: SortOrder
    lastNonce?: SortOrder
    lastTxHash?: SortOrder
    lastUpdated?: SortOrder
    lastProcessedNonce?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserBridgeStatsMinOrderByAggregateInput = {
    id?: SortOrder
    userAddress?: SortOrder
    totalBridged?: SortOrder
    lastToken?: SortOrder
    sourceChainId?: SortOrder
    destinationChainId?: SortOrder
    lastNonce?: SortOrder
    lastTxHash?: SortOrder
    lastUpdated?: SortOrder
    lastProcessedNonce?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserBridgeStatsSumOrderByAggregateInput = {
    id?: SortOrder
    sourceChainId?: SortOrder
    destinationChainId?: SortOrder
    lastNonce?: SortOrder
    lastProcessedNonce?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type BlockTrackerCountOrderByAggregateInput = {
    id?: SortOrder
    chainKey?: SortOrder
    lastBlock?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BlockTrackerAvgOrderByAggregateInput = {
    id?: SortOrder
    lastBlock?: SortOrder
  }

  export type BlockTrackerMaxOrderByAggregateInput = {
    id?: SortOrder
    chainKey?: SortOrder
    lastBlock?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BlockTrackerMinOrderByAggregateInput = {
    id?: SortOrder
    chainKey?: SortOrder
    lastBlock?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BlockTrackerSumOrderByAggregateInput = {
    id?: SortOrder
    lastBlock?: SortOrder
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}