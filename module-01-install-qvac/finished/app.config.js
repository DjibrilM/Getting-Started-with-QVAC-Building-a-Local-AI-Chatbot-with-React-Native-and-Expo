import createJiti from "jiti";
const jiti = createJiti(__filename);


const qvacModule = jiti("@qvac/sdk/expo-plugin");
const withQvacSdk = qvacModule.withQvacSDK || qvacModule.default;

module.exports = ({ config }) => {
    config.plugins = [
        [
            "expo-build-properties",
            {
                "android": { "minSdkVersion": 29 }
            }
        ],
        withQvacSdk,
        "expo-router",
        [
            "expo-splash-screen",
            {
                "backgroundColor": "#208AEF",
                "image": "./assets/images/splash-icon.png",
                "imageWidth": 76
            }
        ],
    ]

    return config;
}


