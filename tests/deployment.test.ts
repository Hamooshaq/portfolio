import test from "node:test";
import assert from "node:assert/strict";
import { deploymentTarget } from "../lib/cms/deployment";

test("hosting preview wins over conflicting production flag", () => {
  assert.equal(deploymentTarget({VERCEL_ENV:"preview",PORTFOLIO_DEPLOYMENT_TARGET:"production"}), "preview");
  for (const CONTEXT of ["deploy-preview", "branch-deploy", "preview-server"]) {
    assert.equal(deploymentTarget({CONTEXT,PORTFOLIO_DEPLOYMENT_TARGET:"production"}), "preview");
  }
});

test("Netlify production is opt-in, while approved explicit production is portable", () => {
  assert.equal(deploymentTarget({CONTEXT:"production"}), "preview");
  assert.equal(deploymentTarget({CONTEXT:"production", PORTFOLIO_DEPLOYMENT_TARGET:"production"}), "production");
  assert.equal(deploymentTarget({PORTFOLIO_DEPLOYMENT_TARGET:"production"}), "production");
  assert.equal(deploymentTarget({VERCEL_ENV:"production"}), "production");
});

test("explicit preview and isolated local QA remain distinct", () => {
  assert.equal(deploymentTarget({PORTFOLIO_DEPLOYMENT_TARGET:"preview"}), "preview");
  assert.equal(deploymentTarget({NODE_ENV:"development",PORTFOLIO_LOCAL_TEST:"1",PORTFOLIO_DEPLOYMENT_TARGET:"preview"}), "local");
  assert.equal(deploymentTarget({NODE_ENV:"production",PORTFOLIO_LOCAL_TEST:"1",PORTFOLIO_DEPLOYMENT_TARGET:"preview"}), "preview");
  assert.equal(deploymentTarget({}), "local");
});
