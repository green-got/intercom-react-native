package com.intercom.reactnative;

import android.app.Application;
import android.content.Context;
import android.content.SharedPreferences;

import io.intercom.android.sdk.Intercom;
import io.intercom.android.sdk.api.ReactNativeHeaderInterceptor;

final class IntercomWorkspace {
  private static final String PREFS_NAME = "intercom_react_native_workspace";
  private static final String KEY_API_KEY = "api_key";
  private static final String KEY_APP_ID = "app_id";
  private static final String API_KEY_PREFIX = "android_sdk-";
  private static final int API_KEY_MIN_LENGTH = 52;

  private static String currentApiKey;
  private static String currentAppId;

  private IntercomWorkspace() {
  }

  static synchronized void initialize(Application application, String apiKey, String appId) {
    if (isInitialized()) {
      Intercom.initialize(application, apiKey, appId);
      return;
    }
    SharedPreferences prefs = prefs(application);
    String savedApiKey = prefs.getString(KEY_API_KEY, null);
    String savedAppId = prefs.getString(KEY_APP_ID, null);
    if (savedApiKey != null && savedAppId != null) {
      apiKey = savedApiKey;
      appId = savedAppId;
    }
    if (start(application, apiKey, appId)) {
      currentApiKey = apiKey;
      currentAppId = appId;
    }
  }

  static synchronized boolean change(Application application, String apiKey, String appId) {
    if (apiKey == null || appId == null || appId.trim().isEmpty()
      || apiKey.length() < API_KEY_MIN_LENGTH || !apiKey.startsWith(API_KEY_PREFIX)) {
      throw new IllegalArgumentException("Invalid Intercom workspace credentials");
    }
    if (apiKey.equals(currentApiKey) && appId.equals(currentAppId)) {
      return false;
    }
    currentApiKey = null;
    currentAppId = null;
    if (isInitialized()) {
      Intercom.client().changeWorkspace(apiKey, appId);
    } else if (!start(application, apiKey, appId)) {
      throw new IllegalStateException("Could not initialize the Intercom workspace");
    }
    boolean saved = prefs(application).edit()
      .putString(KEY_API_KEY, apiKey)
      .putString(KEY_APP_ID, appId)
      .commit();
    if (!saved) {
      throw new IllegalStateException("Could not save the Intercom workspace");
    }
    currentApiKey = apiKey;
    currentAppId = appId;
    return true;
  }

  private static boolean start(Application application, String apiKey, String appId) {
    ReactNativeHeaderInterceptor.setReactNativeVersion(application.getApplicationContext(), BuildConfig.INTERCOM_VERSION_NAME);
    Intercom.initialize(application, apiKey, appId);
    return isInitialized();
  }

  private static boolean isInitialized() {
    try {
      Intercom.client();
      return true;
    } catch (IllegalStateException notInitialized) {
      return false;
    }
  }

  private static SharedPreferences prefs(Context context) {
    return context.getApplicationContext().getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
  }
}
