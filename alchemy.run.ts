import * as Cloudflare from "@alchemy.run/cloudflare";
import * as Alchemy from "alchemy";
import * as Secrets from "alchemy/Secrets";
import { Stack } from "alchemy/Stack";
import { passphraseEncryption } from "alchemy/State/PassphraseEncryption";
import * as Config from "effect/Config";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";

const workerName = "fakerspotter";
const productionStage = "production";
const domain = "fakerspotter.dennise.me";

/**
 * Derives every resource name from `workerName`: the app Worker is `fakerspotter-app`. Every stage other than
 * production appends its own name, so `fakerspotter-app` becomes `fakerspotter-app-staging`. Names only allow
 * lowercase letters, digits, and hyphens, so `dev_dennise` becomes `dev-dennise`.
 */
const names = Effect.gen(function* () {
  const { stage } = yield* Stack;
  const suffix = stage === productionStage ? "" : `-${stage.toLowerCase().replace(/[^a-z0-9-]+/g, "-")}`;
  return (resource?: string) => `${workerName}${resource ? `-${resource}` : ""}${suffix}`;
});

/**
 * Production keeps its Worker: a plan that would replace or delete it fails before anything is applied. Other stages
 * stay destroyable. See decision 0004.
 */
const protectProduction = Alchemy.RemovalPolicy.protect(Effect.map(Stack, ({ stage }) => stage === productionStage));

export const App = Cloudflare.Website.Vite(
  "App",
  Effect.gen(function* () {
    const { stage } = yield* Stack;
    const name = yield* names;
    const production = stage === productionStage;
    return {
      name: name("app"),
      main: "./src/server.ts",
      // The date turns on `nodejs_compat`, which TanStack Start needs, so the app sets no flags.
      compatibility: { date: "2026-10-01" },
      // Production is served only on its custom domain; other stages use their workers.dev URL.
      domain: production ? domain : undefined,
      workersDev: !production,
      dev: { port: 3000 },
      observability: {
        enabled: true,
        logs: { enabled: true, invocationLogs: true },
        traces: { enabled: true },
        issues: { enabled: true },
      },
    };
  }),
);

export default Alchemy.Stack(
  "FakerSpotter",
  {
    providers: Cloudflare.providers(),
    // The app has no secrets, so the stack reads only the process environment: the Cloudflare credentials and
    // `ALCHEMY_PASSWORD`.
    secrets: Secrets.ProcessEnv(),
    // `alchemy dev` keeps its state on this machine; deployed stages share one store in Cloudflare, a Durable
    // Object Worker named after the app, with secrets in state encrypted by `ALCHEMY_PASSWORD`.
    state:
      process.env.ALCHEMY_DEV === "true"
        ? Alchemy.localState()
        : Cloudflare.state({ workerName: `${workerName}-state` }).pipe(
            Layer.provide(Layer.orDie(passphraseEncryption({ passphrase: Config.Redacted("ALCHEMY_PASSWORD") }))),
          ),
  },
  Effect.gen(function* () {
    const { stage } = yield* Stack;
    const app = yield* App.pipe(protectProduction);

    // Vinext's cache, which nothing reads anymore. Production still protects it, so removing this declaration now would
    // fail the plan. Deploying it once without protection lifts that; then delete this block. See decision 0005.
    if (stage === productionStage) yield* Cloudflare.KV.Namespace("AppIsrCache");

    return { url: app.url };
  }),
);
