(() => {
  const { metro, commands } = vendetta;
  const TokenModule = metro.findByProps("getToken");
  const { clipboard } = metro.common;

  let unreg;

  return {
    onLoad() {
      unreg = commands.registerCommand({
        name: "token",
        displayName: "token",
        description: "Copy token vao clipboard",
        displayDescription: "Copy token vao clipboard",
        options: [],
        applicationId: "-1",
        inputType: 1,
        type: 1,
        execute() {
          const token = TokenModule?.getToken?.();
          if (token) clipboard.setString(token);
        }
      });
    },
    onUnload() {
      if (unreg) unreg();
    }
  };
})();
