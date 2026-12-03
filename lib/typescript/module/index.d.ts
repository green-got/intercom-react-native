import type { MetaData, HelpCenterCollectionItem, HelpCenterCollectionContent, HelpCenterArticleSearchResult } from './types';
import type { UserAttributes } from './NativeIntercomSpec';
export type { Company, CustomAttributes, MetaData, HelpCenterArticle, HelpCenterSection, HelpCenterCollectionItem, HelpCenterCollectionContent, HelpCenterArticleSearchResult, } from './types';
export type { UserAttributes } from './NativeIntercomSpec';
export declare enum Visibility {
    GONE = "GONE",
    VISIBLE = "VISIBLE"
}
type VisibilityType = keyof typeof Visibility;
export declare enum LogLevel {
    ASSERT = "ASSERT",
    DEBUG = "DEBUG",
    DISABLED = "DISABLED",
    ERROR = "ERROR",
    INFO = "INFO",
    VERBOSE = "VERBOSE",
    WARN = "WARN"
}
type LogLevelType = keyof typeof LogLevel;
export declare enum ThemeMode {
    LIGHT = "LIGHT",
    DARK = "DARK",
    SYSTEM = "SYSTEM"
}
type ThemeModeType = keyof typeof ThemeMode;
export declare const IntercomEvents: {
    IntercomUnreadCountDidChange: any;
    IntercomWindowDidHide: any;
    IntercomWindowDidShow: any;
    IntercomHelpCenterWindowDidShow: any;
    IntercomHelpCenterWindowDidHide: any;
};
export declare enum Space {
    home = "HOME",
    helpCenter = "HELP_CENTER",
    messages = "MESSAGES",
    tickets = "TICKETS"
}
export type IntercomType = {
    /**
     * Initialize Intercom SDK with API key and App ID.
     * This allows manual initialization from React Native instead of requiring native code setup.
     *
     * For platform-specific API keys, use Platform.select:
     * ```typescript
     * import { Platform } from 'react-native';
     *
     * const apiKey = Platform.select({
     *   ios: 'ios_sdk-abc123',
     *   android: 'android_sdk-xyz789',
     * });
     *
     * await Intercom.initialize(apiKey, 'your_app_id');
     * ```
     *
     * @param apiKey Your Intercom API key
     * @param appId Your Intercom App ID
     * @return {Promise<boolean>} A promise that resolves to true if initialization succeeds
     */
    initialize: (apiKey: string, appId: string) => Promise<boolean>;
    /**
     * Point the SDK at another Intercom workspace at runtime.
     * Logs the current user out, clears the SDK's cached data, and connects to the
     * workspace of `appId`. Log a user in again afterwards.
     *
     * The choice is saved on the device: native initialization at the next launch
     * uses this workspace instead of the one passed to `initialize`, so the SDK
     * never talks to one workspace with a user that belongs to another.
     *
     * Calling it with the workspace already in use does nothing and keeps the user
     * logged in. If the SDK is not initialized yet, it initializes it.
     *
     * @param apiKey The platform's API key of the target workspace
     * @param appId The App ID of the target workspace
     * @return {Promise<boolean>} Resolves to true when the workspace changed, false when it was already in use
     */
    changeWorkspace: (apiKey: string, appId: string) => Promise<boolean>;
    /**
     * Login a unidentified user.
     * This is a user that doesn't have any identifiable information such as a `userId` or `email`.
     * @return {Promise<boolean>} A promise to the token.
     */
    loginUnidentifiedUser: () => Promise<boolean>;
    /**
     * Login a user with identifiable information.
     * Valid identifiers are `userId` and `email` which must be set in the {@link UserAttributes} object.
     * @param params The {@link UserAttributes} object that contains the user's `email` or `userId`.
     */
    loginUserWithUserAttributes: (params: UserAttributes) => Promise<boolean>;
    /**
     * Log a user out of their Intercom session.
     * This will dismiss any Intercom UI and clear Intercom's local cache.
     */
    logout(): Promise<boolean>;
    /**
     * Set `hash` string if you are using Identity Verification for your Intercom workspace.
     * @note This should be called before any user login takes place.
     *
     * Identity Verification helps to make sure that conversations between you and your users are kept private, and that one
     * user can't impersonate another. If Identity Verification is enabled for your app, Intercom for iOS will sign all requests
     * going to the Intercom servers with tokens. It requires your mobile application to have its own server which authenticates the app's users,
     * and which can store a secret.
     *
     * @see More information on Identity Verification can be found {@link https://developers.intercom.com/installing-intercom/docs/react-native-identity-verification here}
     * @param hash A HMAC digest of the user ID or email.
     */
    setUserHash(hash: string): Promise<boolean>;
    /**
     * Update a user in Intercom with data specified in {@link UserAttributes}.
     * Full details of the data data attributes that can be stored on a user can be found in {@link UserAttributes}.
     *
     * @param userAttributes The {@link UserAttributes} object with the user data.
     */
    updateUser(userAttributes: UserAttributes): Promise<boolean>;
    /**
     * Determines if there is currently a user logged in.
     */
    isUserLoggedIn(): Promise<boolean>;
    /**
     * Gets a logged in user's attributes
     *
     * @return {Promise<UserAttributes>} A promise to the user's attributes with `email`and/or `userId` populated..
     */
    fetchLoggedInUserAttributes: () => Promise<UserAttributes>;
    /**
     * Log an event with a given name and metaData.
     * You can log events in Intercom based on user actions in your app.
     *
     * @param eventName The name of the event.
     * @param metaData Metadata Objects support a few simple types that Intercom can present on your behalf,
     * see the @{https://developers.intercom.com/intercom-api-reference/reference/event-model Intercom API docs}
     */
    logEvent(eventName: string, metaData?: MetaData): Promise<boolean>;
    /**
     * Present Intercom as a modal overlay in your app.
     * The `Home` space is displayed by default.
     */
    present(): Promise<boolean>;
    /**
     * Present an Intercom `space` as a modal overlay in your app
     * @see {@link Space} for a list of valid spaces.
     *
     * @param space The Intercom space to be presented.
     */
    presentSpace(space: Space): Promise<boolean>;
    /**
     * Present Intercom content.
     *
     * An {@link IntercomContent} object.
     */
    presentContent(content: Content): Promise<boolean>;
    /**
     * Present the message composer.
     *
     * @param initialMessage An optional message that is used to pre-populate the composer with some text.
     */
    presentMessageComposer(initialMessage?: string): Promise<boolean>;
    /**
     * Fetch all Help Center collections.
     *
     * @return {Promise<Array<HelpCenterCollectionItem>>} An array of {@link HelpCenterCollectionItem} objects.
     */
    fetchHelpCenterCollections: () => Promise<Array<HelpCenterCollectionItem>>;
    /**
     * Fetch the contents of a Help Center collection.
     *
     * @param id The ID of the Help Center collection.
     *
     * @return {Promise<HelpCenterCollectionContent>} A {@link HelpCenterCollectionContent} object.
     */
    fetchHelpCenterCollection: (id: string) => Promise<HelpCenterCollectionContent>;
    /**
     * Search the Help Center.
     *
     * @param term The search term.
     *
     * @return {Promise<HelpCenterArticleSearchResult>} An array of {@link HelpCenterArticleSearchResult} objects.
     */
    searchHelpCenter: (term: string) => Promise<Array<HelpCenterArticleSearchResult>>;
    /**
     * Fetch the current number of unread conversations for the logged in User.
     * @return {Promise<number>} the number of unread conversations.
     */
    getUnreadConversationCount(): Promise<number>;
    /**
     * Hide all Intercom windows that are currently displayed.
     * This will hide the Messenger, Help Center, Articles, and in-product messages (eg. Mobile Carousels, chats, and posts).
     */
    hideIntercom(): Promise<boolean>;
    /**
     * Set a fixed bottom padding for in app messages and the Intercom Launcher.
     * @param bottomPadding The size of the bottom padding in points.
     */
    setBottomPadding(bottomPadding: number): Promise<boolean>;
    /**
     * Show or hide the Intercom InApp Messages in your app.
     * @note All InApp Messages are visible by default.
     *
     * @param visibility A boolean indicating if the InApps should be visible.
     */
    setInAppMessageVisibility(visibility: VisibilityType): Promise<boolean>;
    /**
     * Suppress the given proactive content types (carousels and/or surveys).
     * @note All proactive content is visible by default. Pass an empty array to unsuppress all types.
     *
     * @param types The proactive content types to suppress.
     */
    suppressProactiveContent(types: ProactiveContentType[]): Promise<boolean>;
    /**
     * Show or hide the Intercom Launcher in your app.
     * @note The Launcher is hidden by default.
     *
     * @param visibility A boolean indicating if the Intercom Launcher should be visible.
     */
    setLauncherVisibility(visibility: VisibilityType): Promise<boolean>;
    /**
     * Change the Status Bar's style or visibility while an Intercom notification is on
     * screen.
     * Call this method so that Intercom's window can reflect your app's status bar accordingly.
     */
    setNeedsStatusBarAppearanceUpdate(): Promise<boolean>;
    /**
     * Send a device token to Intercom to enable push notifications to be sent to the User.
     * @param token The device token to send to the server.
     */
    sendTokenToIntercom(token: string): Promise<boolean>;
    /**
     * Enable logging for Intercom.
     * @param logLevel The logging level to set.
     *
     * @note iOS will ignore the logging level and by default shows `DEBUG` logging.
     */
    setLogLevel(logLevel: LogLevelType): Promise<boolean>;
    /**
     * Sets the theme mode for the Intercom SDK.
     *
     * This allows you to override the server-provided theme setting for the current session only.
     * The theme mode controls whether the SDK displays in light mode, dark mode, or follows the system theme.
     * The theme selection will be reset when the app restarts.
     *
     * @param themeMode The theme mode to set (LIGHT, DARK, or SYSTEM).
     */
    setThemeMode(themeMode: ThemeModeType): Promise<boolean>;
    /**
     * Set which Messenger style to show, instead of the one whose App ID matches your package name or bundle ID.
     * @note Call this when your app launches. Unknown style IDs are ignored.
     *
     * @param styleId The ID of the Messenger style to show. Pass null or an empty string to clear it.
     */
    setMessengerStyleId(styleId: string | null): Promise<boolean>;
    /**
     Sets a JWT token for the user, necessary for using the Messenger
     when Messenger Security is enforced. This is an improvement to Identity Verification.
  
     Secure your Messenger to make sure that bad actors can't impersonate your users,
     see their conversation history or make unauthorised updates to data.
  
     This should be called before any user login takes place.
  
     Parameters:
     - jwt: A JWT token signed with your app's secret key.
     */
    setUserJwt(jwt: string): Promise<boolean>;
    /**
     * Registers a provider Intercom calls when it needs a fresh user JWT, because the current one is
     * about to expire or Intercom rejected a request because it has expired. Requests that hit an
     * expired JWT are retried once with the new token instead of failing.
     *
     * The provider is only called while the app is in the foreground, and never more than once at a time.
     * Resolve with a fresh JWT, or with `null` if you can't supply one. Intercom waits up to 10 seconds.
     * Calling `setUserJwt` while a request is pending also completes it.
     *
     * @param provider A function that resolves to a fresh JWT, or `null`.
     */
    setUserJwtProvider(provider: () => Promise<string | null>): Promise<boolean>;
    /**
     * Removes the provider registered with `setUserJwtProvider`. Requests rejected for an expired JWT
     * then fail until a new JWT is set with `setUserJwt`.
     */
    removeUserJwtProvider(): Promise<boolean>;
    /**
     * Provide Intercom with your auth tokens which can be used for functionality
     * such as Custom Actions with Data Connectors. You can provide multiple tokens at once. To create tokens:
     * 1. Go to Settings > Integrations > Authentication in your Intercom workspace
     * 2. Create a new token with "User" type
     * 3. Configure the token prefix and header as needed
     * Learn more: https://www.intercom.com/help/en/articles/6615543-setting-up-data-connectors-authentication
     *
     * This should be called after any user login takes place.
     *
     * @param authTokens An object containing auth token names and values (e.g., { security_token: "jwt_here" })
     * @return {Promise<boolean>} A promise that resolves to true on success.
     */
    setAuthTokens(authTokens: {
        [key: string]: string;
    }): Promise<boolean>;
    /**
     * [Android Only] Bootstrap event listeners for Android. Call this before setting up your own NativeEventEmitter
     *
     * @returns cleanup function for Android
     */
    bootstrapEventListeners: () => () => void;
};
declare const Intercom: IntercomType;
export default Intercom;
export declare enum ProactiveContentType {
    Carousel = "CAROUSEL",
    Survey = "SURVEY"
}
export declare enum ContentType {
    Article = "ARTICLE",
    Carousel = "CAROUSEL",
    Survey = "SURVEY",
    HelpCenterCollections = "HELP_CENTER_COLLECTIONS",
    Conversation = "CONVERSATION"
}
export interface Content {
    type: ContentType;
}
export interface Article extends Content {
    id: string;
}
interface Carousel extends Content {
    id: string;
}
interface Survey extends Content {
    id: string;
}
interface HelpCenterCollections extends Content {
    ids: string[];
}
interface Conversation extends Content {
    id: string;
}
export type IntercomContentType = {
    /**
     * Create
     */
    articleWithArticleId: (articleId: string) => Article;
    carouselWithCarouselId: (carouselId: string) => Carousel;
    surveyWithSurveyId: (surveyId: string) => Survey;
    helpCenterCollectionsWithIds: (collectionIds: string[]) => HelpCenterCollections;
    conversationWithConversationId: (conversationId: string) => Conversation;
};
export declare const IntercomContent: IntercomContentType;
//# sourceMappingURL=index.d.ts.map