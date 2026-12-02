import selfImprovement from "@eve/self-improvement";

export default selfImprovement({
  instance: "repro",
  project: {
    teamId: "team_repro",
    projectId: "prj_repro",
    productionUrl: "https://example.com",
  },
  repository: { owner: "example", name: "repro", branch: "main" },
  owner: { authenticator: "oidc", principalId: "repro" },
  models: { analyst: "openai/gpt-5", maintainer: "openai/gpt-5" },
});
