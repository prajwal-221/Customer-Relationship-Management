export const uiConfig = {
  baseURL: process.env.BASE_URL_UI || 'http://localhost:3000',
  defaultTimeout: parseInt(process.env.TEST_TIMEOUT || '120000', 10),
  navigationTimeout: parseInt(process.env.NAVIGATION_TIMEOUT || '60000', 10),
  actionTimeout: parseInt(process.env.ACTION_TIMEOUT || '30000', 10),
  expectTimeout: parseInt(process.env.EXPECT_TIMEOUT || '20000', 10),
  viewport: {
    width: parseInt(process.env.VIEWPORT_WIDTH || '1920', 10),
    height: parseInt(process.env.VIEWPORT_HEIGHT || '1080', 10),
  },
};

export const getUiBaseUrl = (): string => uiConfig.baseURL;
