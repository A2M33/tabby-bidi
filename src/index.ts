import { Inject, Injectable, NgModule } from "@angular/core";
import { ConfigProvider, ConfigService } from "tabby-core";
import { TerminalDecorator, type BaseTerminalTabComponent } from "tabby-terminal";
import { BidiAddon } from "xterm-addon-bidi";
import { DEFAULTS, readConfig } from "./config";

@Injectable()
export class BidiConfigProvider extends ConfigProvider {
  defaults = { bidi: { ...DEFAULTS } };
}

/** Loads BidiAddon into the xterm.js instance of every terminal tab. */
@Injectable()
export class BidiDecorator extends TerminalDecorator {
  private loaded = new WeakSet<object>();

  constructor(@Inject(ConfigService) private config: ConfigService) {
    super();
  }

  attach(tab: BaseTerminalTabComponent<any>): void {
    this.load(tab);
    // A tab can get a new frontend (and a new xterm.js instance) when it reconnects.
    this.subscribeUntilDetached(tab, tab.frontendReady$?.subscribe(() => this.load(tab)));
  }

  private load(tab: BaseTerminalTabComponent<any>): void {
    const xterm = (tab.frontend as { xterm?: { loadAddon(addon: unknown): void } } | undefined)?.xterm;
    if (!xterm || this.loaded.has(xterm)) return;
    const options = readConfig(this.config.store);
    if (!options.enabled) return;
    try {
      xterm.loadAddon(new BidiAddon({ direction: options.direction, reorder: options.reorder }));
      this.loaded.add(xterm);
    } catch (error) {
      console.warn("tabby-bidi: could not load xterm-addon-bidi", error);
    }
  }
}

@NgModule({
  providers: [
    { provide: ConfigProvider, useClass: BidiConfigProvider, multi: true },
    { provide: TerminalDecorator, useClass: BidiDecorator, multi: true },
  ],
})
export default class BidiModule {}
