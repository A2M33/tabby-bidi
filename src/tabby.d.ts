// The parts of Tabby's plugin API this plugin uses. Tabby provides these
// modules at runtime; the published typings pin an old xterm.js, so declare
// only what is needed here.

declare module "tabby-core" {
  export abstract class ConfigProvider {
    defaults: any;
  }
  export class ConfigService {
    store: any;
  }
}

declare module "tabby-terminal" {
  import type { Observable, Subscription } from "rxjs";

  export class BaseTerminalTabComponent<P> {
    frontend?: unknown;
    get frontendReady$(): Observable<void>;
    profile: P;
  }

  export abstract class TerminalDecorator {
    attach(terminal: BaseTerminalTabComponent<any>): void;
    detach(terminal: BaseTerminalTabComponent<any>): void;
    protected subscribeUntilDetached(terminal: BaseTerminalTabComponent<any>, subscription?: Subscription): void;
  }
}
