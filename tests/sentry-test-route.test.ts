import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { GET } from "../app/api/sentry-test/route";

const asked = (authorization?: string) =>
  new Request("https://uat-nourishclub.jamienisbet.com/api/sentry-test", {
    headers: authorization ? { authorization } : {},
  });

const set = (secret: string, target: string) => {
  process.env.SENTRY_TEST_SECRET = secret;
  process.env.VERCEL_TARGET_ENV = target;
};

afterEach(() => {
  delete process.env.SENTRY_TEST_SECRET;
  delete process.env.VERCEL_TARGET_ENV;
});

describe("GET /api/sentry-test", () => {
  it("answers 404 without the secret", () => {
    set("s3cret", "uat");
    assert.equal(GET(asked()).status, 404);
    assert.equal(GET(asked("wrong")).status, 404);
  });

  it("answers 404 in production, even with the secret", () => {
    set("s3cret", "production");
    assert.equal(GET(asked("s3cret")).status, 404);
  });

  it("answers 404 when no secret is set", () => {
    set("", "uat");
    assert.equal(GET(asked("")).status, 404);
  });

  it("raises with the secret outside production", () => {
    set("s3cret", "uat");
    assert.throws(() => GET(asked("s3cret")), /Sentry test error/);
  });
});
