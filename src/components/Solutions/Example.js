import React from 'react';
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { graphql, useStaticQuery } from "gatsby";
import { useMediaQuery } from "react-responsive";

// Styles, Images
import * as styles from "./example.module.scss";


const Example = () => {
    const data = useStaticQuery(graphql`
        query {
        exampleImage: file(relativePath: { eq: "pages/solutions/example.jpg" }) {
            childImageSharp {
                gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, quality: 100)
            }
            }
        exampleImageMobile: file(relativePath: { eq: "pages/solutions/example-mobile.png" }) {
            childImageSharp {
                gatsbyImageData(layout: FULL_WIDTH, placeholder: BLURRED, quality: 100)
            }
            }
        }
        `
    );

    const ExampleImage = () => {
        const isTablet = useMediaQuery({ query: '(max-width: 768px)' })
        const isMobile = useMediaQuery({ query: '(max-width: 576px)' })

        if (isTablet) {
            return (
                <GatsbyImage
                    image={getImage(data.exampleImageMobile)}
                    style={{
                        height: isMobile ? "100%" : "75%",
                        width: isMobile ? "100%" : "75%",
                    }} objectFit="contain" />
            )
        } else {
            return (
                <GatsbyImage
                    image={getImage(data.exampleImage)}
                    style={{
                        height: "90%",
                        width: "90%",
                    }} objectFit="contain" />
            )

        }


    }

    return (
        <div className={styles.example}>
            <ExampleImage />
        </div>
    )
}

export default Example
