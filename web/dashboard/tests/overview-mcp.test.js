import test from "node:test";
import assert from "node:assert/strict";
import {
  mcpOverviewVisible,
  mcpOverviewRatioText,
  mcpOverviewSummaryClass,
  mcpOverviewSummaryText,
} from "../src/pages/overview/mcpOverviewLogic.js";

test("MCP overview counts only enabled servers, including when disabled status is stale", () => {
  const servers = [
    { enabled: true, status: "connected" },
    { enabled: false, status: "disabled" },
    { enabled: false, status: "connected" },
    { enabled: false, status: "degraded" },
  ];
  assert.equal(mcpOverviewRatioText(servers), "1/1");
  assert.equal(mcpOverviewSummaryText(servers), "All enabled MCP servers connected");
  assert.equal(mcpOverviewSummaryClass(servers), "is-healthy");
});

test("MCP overview retains enabled unhealthy and connecting servers in the denominator", () => {
  const servers = [
    { enabled: true, status: "connected" },
    { enabled: true, status: "degraded" },
    { enabled: true, status: "connecting" },
    { enabled: false, status: "disabled" },
  ];
  assert.equal(mcpOverviewRatioText(servers), "1/3");
  assert.equal(mcpOverviewSummaryClass(servers), "is-degraded");
});

test("MCP overview hides the card when there are no enabled servers", () => {
  const servers = [{ enabled: false, status: "disabled" }];
  assert.equal(mcpOverviewVisible(true, servers), false);
  assert.equal(mcpOverviewRatioText(servers), "0/0");
});

test("MCP overview handles the unavailable and empty states and legacy missing enabled flag", () => {
  const servers = [{ status: "connected" }];
  assert.equal(mcpOverviewVisible(false, servers), false);
  assert.equal(mcpOverviewVisible(true, []), false);
  assert.equal(mcpOverviewVisible(true, servers), true);
  assert.equal(mcpOverviewRatioText(servers), "1/1");
});
