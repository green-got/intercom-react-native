"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.updateAppDelegateLocationPermission = updateAppDelegateLocationPermission;
exports.withIosLocationPermission = void 0;
var _configPlugins = require("@expo/config-plugins");
var _generateCode = require("@expo/config-plugins/build/utils/generateCode");
var _codeMod = require("@expo/config-plugins/build/ios/codeMod");
const PROVIDER_TAG = 'Intercom location permission provider';
const SWIFT_PROVIDER = `import CoreLocation
import Intercom

final class IntercomLocationPermissionProvider: NSObject, ICMLocationPermissionProvider, CLLocationManagerDelegate {
  private let locationManager = CLLocationManager()

  var authorizationStatusDidChange: ((ICMLocationAuthorizationStatus) -> Void)?

  override init() {
    super.init()
    locationManager.delegate = self
  }

  func currentAuthorizationStatus() -> ICMLocationAuthorizationStatus {
    ICMLocationAuthorizationStatus(rawValue: Int(locationManager.authorizationStatus.rawValue)) ?? .notDetermined
  }

  func requestWhenInUsePermission() {
    locationManager.requestWhenInUseAuthorization()
  }

  func requestAlwaysPermission() {
    locationManager.requestAlwaysAuthorization()
  }

  func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
    authorizationStatusDidChange?(currentAuthorizationStatus())
  }
}
`;
const OBJC_PROVIDER = `#import <CoreLocation/CoreLocation.h>
#import <Intercom/Intercom.h>

@interface IntercomLocationPermissionProvider : NSObject <ICMLocationPermissionProvider, CLLocationManagerDelegate>
@end

@implementation IntercomLocationPermissionProvider {
  CLLocationManager *_locationManager;
}

@synthesize authorizationStatusDidChange = _authorizationStatusDidChange;

- (instancetype)init {
  if ((self = [super init])) {
    _locationManager = [CLLocationManager new];
    _locationManager.delegate = self;
  }
  return self;
}

- (ICMLocationAuthorizationStatus)currentAuthorizationStatus {
  return (ICMLocationAuthorizationStatus)_locationManager.authorizationStatus;
}

- (void)requestWhenInUsePermission {
  [_locationManager requestWhenInUseAuthorization];
}

- (void)requestAlwaysPermission {
  [_locationManager requestAlwaysAuthorization];
}

- (void)locationManagerDidChangeAuthorization:(CLLocationManager *)manager {
  if (self.authorizationStatusDidChange) {
    self.authorizationStatusDidChange([self currentAuthorizationStatus]);
  }
}

@end
`;
const SWIFT_REGISTRATION = 'Intercom.setLocationPermissionProvider(IntercomLocationPermissionProvider())';
const OBJC_REGISTRATION = '[Intercom setLocationPermissionProvider:[IntercomLocationPermissionProvider new]];';
function updateAppDelegateLocationPermission(contents, language, enabled) {
  const isSwift = language === 'swift';
  const registration = isSwift ? SWIFT_REGISTRATION : OBJC_REGISTRATION;
  if (!enabled) {
    return (0, _generateCode.removeContents)({
      src: contents,
      tag: PROVIDER_TAG
    }).contents.split('\n').filter(line => !line.includes(registration)).join('\n');
  }
  const src = (0, _generateCode.mergeContents)({
    src: contents,
    newSrc: isSwift ? SWIFT_PROVIDER : OBJC_PROVIDER,
    tag: PROVIDER_TAG,
    comment: '//',
    anchor: isSwift ? /^(@UIApplicationMain|@main)\b/m : /^@implementation AppDelegate\b/m,
    offset: 0
  }).contents;
  if (src.includes(registration)) {
    return src;
  }
  return isSwift ? (0, _codeMod.insertContentsInsideSwiftFunctionBlock)(src, 'application(_:didFinishLaunchingWithOptions:)', registration, {
    position: 'tailBeforeLastReturn'
  }) : (0, _codeMod.insertContentsInsideObjcFunctionBlock)(src, 'application didFinishLaunchingWithOptions:', registration, {
    position: 'tailBeforeLastReturn'
  });
}
const withIosLocationPermission = (_config, props) => (0, _configPlugins.withAppDelegate)(_config, config => {
  config.modResults.contents = updateAppDelegateLocationPermission(config.modResults.contents, config.modResults.language, props.iosLocationPermission === true);
  return config;
});
exports.withIosLocationPermission = withIosLocationPermission;
//# sourceMappingURL=withIosLocationPermission.js.map