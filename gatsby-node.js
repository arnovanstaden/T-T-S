// CSS modules are imported in different orders on different pages, which makes
// mini-css-extract-plugin warn about "Conflicting order". Every stylesheet is
// scoped (CSS modules) or global and loaded once, so the order doesn't matter.
exports.onCreateWebpackConfig = ({ stage, getConfig, actions }) => {
  if (stage === `build-javascript` || stage === `develop`) {
    const config = getConfig()
    const miniCssExtractPlugin = config.plugins.find(
      plugin => plugin.constructor.name === `MiniCssExtractPlugin`
    )
    if (miniCssExtractPlugin) {
      miniCssExtractPlugin.options.ignoreOrder = true
    }
    actions.replaceWebpackConfig(config)
  }
}
