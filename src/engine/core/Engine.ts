import { ENGINE_CONFIG } from "./Config";

export class Engine {
  static start() {
    console.log(
      `%cAUREXIS Engine ${ENGINE_CONFIG.version} Started`,
      "color:#6EE7FF;font-weight:bold;font-size:14px;"
    );

    if (ENGINE_CONFIG.debug) {
      console.log("Debug Mode Enabled");
    }
  }
}