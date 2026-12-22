module.exports = {
  trailingSlash: `always`,
  plugins: [
    {
      // gatsby-plugin-sass still uses Sass's legacy JS API; silence its notice
      resolve: `gatsby-plugin-sass`,
      options: {
        sassOptions: {
          silenceDeprecations: [`legacy-js-api`],
        },
      },
    },
    `gatsby-plugin-react-helmet`,
    `gatsby-plugin-image`,
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    `gatsby-transformer-json`,
    `gatsby-plugin-sitemap`,
    {
      resolve: `gatsby-plugin-layout`,
      options: {
        component: require.resolve(`${__dirname}/src/layout/index.js`),
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: "Together Through Skills",
        short_name: "TTS",
        start_url: "/",
        background_color: "#151618",
        theme_color: "#151618",
        display: "standalone",
        icon: "src/assets/images/logos/favicon.png",
        crossOrigin: `use-credentials`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/assets/images/`
      }
    }
  ],
  siteMetadata: {
    title: "Together Through Skills",
    author: "Webdacity",
    siteUrl: `https://www.t-t-s.co.za`,
  },
}
