import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { sentryEnvironment, sentryOptions } from "../lib/sentry";

describe("sentryEnvironment", () => {
  it("reads the Vercel target first, then the Vercel environment", () => {
    assert.equal(sentryEnvironment({ VERCEL_TARGET_ENV: "uat", VERCEL_ENV: "preview" }), "uat");
    assert.equal(sentryEnvironment({ VERCEL_ENV: "production" }), "production");
    assert.equal(sentryEnvironment({ VERCEL_ENV: "preview" }), "preview");
    assert.equal(sentryEnvironment({}), undefined);
  });
});

describe("sentryOptions", () => {
  it("sends no personal data and no traces", () => {
    const options = sentryOptions();
    assert.equal(options.tracesSampleRate, 0);
    assert.equal(options.dataCollection.userInfo, false);
    assert.equal(options.dataCollection.cookies, false);
    assert.equal(options.dataCollection.httpHeaders, false);
    assert.deepEqual(options.dataCollection.httpBodies, []);
  });
});
