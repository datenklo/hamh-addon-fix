#!/usr/bin/env node

// src/cli.ts
import "./bootstrap.js";

// src/polyfills.ts
var JSON_SPECIAL_KEY_TYPE = "__object__";
var JSON_SPECIAL_KEY_VALUE = "__value__";
BigInt.prototype.toJSON = function() {
  return `{"${JSON_SPECIAL_KEY_TYPE}":"BigInt","${JSON_SPECIAL_KEY_VALUE}":"${this.toString()}"}`;
};

// src/cli.ts
import * as path4 from "node:path";
import * as url from "node:url";
import yargs from "yargs";
import { hideBin } from "yargs/helpers";

// src/commands/start/start-command.ts
import "@matter/nodejs";

// src/commands/start/start-handler.ts
import * as ws from "ws";

// src/api/web-api.ts
import express3 from "express";
import basicAuth from "express-basic-auth";
import AccessControl from "express-ip-access-control";
import nocache from "nocache";

// src/core/ioc/service.ts
var Service = class {
  constructor(serviceName) {
    this.serviceName = serviceName;
  }
  construction = new Promise((resolve) => {
    setImmediate(() => {
      const init = this.initialize?.bind(this) ?? (async () => {
      });
      init().then(resolve);
    });
  });
};

// src/api/access-log.ts
function accessLogger(logger) {
  return (req, res, next) => {
    res.on("finish", () => {
      logger.debug(
        `${req.method} ${decodeURI(req.originalUrl)} ${res.statusCode} ${res.statusMessage} from ${req.socket.remoteAddress}`
      );
    });
    next();
  };
}

// ../common/dist/bridge-data.js
var BridgeStatus;
(function(BridgeStatus2) {
  BridgeStatus2["Starting"] = "starting";
  BridgeStatus2["Running"] = "running";
  BridgeStatus2["Stopped"] = "stopped";
  BridgeStatus2["Failed"] = "failed";
})(BridgeStatus || (BridgeStatus = {}));

// ../common/dist/clusters/door-lock.js
var DoorLockStatus;
(function(DoorLockStatus2) {
  DoorLockStatus2[DoorLockStatus2["locked"] = 1] = "locked";
  DoorLockStatus2[DoorLockStatus2["unlocked"] = 2] = "unlocked";
})(DoorLockStatus || (DoorLockStatus = {}));

// ../common/dist/clusters/fan-control.js
var FanControlFanMode;
(function(FanControlFanMode2) {
  FanControlFanMode2[FanControlFanMode2["Off"] = 0] = "Off";
  FanControlFanMode2[FanControlFanMode2["Low"] = 1] = "Low";
  FanControlFanMode2[FanControlFanMode2["Medium"] = 2] = "Medium";
  FanControlFanMode2[FanControlFanMode2["High"] = 3] = "High";
  FanControlFanMode2[FanControlFanMode2["On"] = 4] = "On";
  FanControlFanMode2[FanControlFanMode2["Auto"] = 5] = "Auto";
  FanControlFanMode2[FanControlFanMode2["Smart"] = 6] = "Smart";
})(FanControlFanMode || (FanControlFanMode = {}));
var FanControlAirflowDirection;
(function(FanControlAirflowDirection2) {
  FanControlAirflowDirection2[FanControlAirflowDirection2["Forward"] = 0] = "Forward";
  FanControlAirflowDirection2[FanControlAirflowDirection2["Reverse"] = 1] = "Reverse";
})(FanControlAirflowDirection || (FanControlAirflowDirection = {}));
var FanControlFanModeSequence;
(function(FanControlFanModeSequence2) {
  FanControlFanModeSequence2[FanControlFanModeSequence2["OffLowMedHigh"] = 0] = "OffLowMedHigh";
  FanControlFanModeSequence2[FanControlFanModeSequence2["OffLowHigh"] = 1] = "OffLowHigh";
  FanControlFanModeSequence2[FanControlFanModeSequence2["OffLowMedHighAuto"] = 2] = "OffLowMedHighAuto";
  FanControlFanModeSequence2[FanControlFanModeSequence2["OffLowHighAuto"] = 3] = "OffLowHighAuto";
  FanControlFanModeSequence2[FanControlFanModeSequence2["OffHighAuto"] = 4] = "OffHighAuto";
  FanControlFanModeSequence2[FanControlFanModeSequence2["OffHigh"] = 5] = "OffHigh";
})(FanControlFanModeSequence || (FanControlFanModeSequence = {}));

// ../common/dist/clusters/rvc-operational-state.js
var RvcOperationalState;
(function(RvcOperationalState4) {
  RvcOperationalState4[RvcOperationalState4["Stopped"] = 0] = "Stopped";
  RvcOperationalState4[RvcOperationalState4["Running"] = 1] = "Running";
  RvcOperationalState4[RvcOperationalState4["Paused"] = 2] = "Paused";
  RvcOperationalState4[RvcOperationalState4["Error"] = 3] = "Error";
  RvcOperationalState4[RvcOperationalState4["SeekingCharger"] = 64] = "SeekingCharger";
  RvcOperationalState4[RvcOperationalState4["Charging"] = 65] = "Charging";
  RvcOperationalState4[RvcOperationalState4["Docked"] = 66] = "Docked";
})(RvcOperationalState || (RvcOperationalState = {}));

// ../common/dist/clusters/thermostat.js
var ThermostatSystemMode;
(function(ThermostatSystemMode2) {
  ThermostatSystemMode2[ThermostatSystemMode2["Off"] = 0] = "Off";
  ThermostatSystemMode2[ThermostatSystemMode2["Auto"] = 1] = "Auto";
  ThermostatSystemMode2[ThermostatSystemMode2["Cool"] = 3] = "Cool";
  ThermostatSystemMode2[ThermostatSystemMode2["Heat"] = 4] = "Heat";
  ThermostatSystemMode2[ThermostatSystemMode2["EmergencyHeat"] = 5] = "EmergencyHeat";
  ThermostatSystemMode2[ThermostatSystemMode2["Precooling"] = 6] = "Precooling";
  ThermostatSystemMode2[ThermostatSystemMode2["FanOnly"] = 7] = "FanOnly";
  ThermostatSystemMode2[ThermostatSystemMode2["Dry"] = 8] = "Dry";
  ThermostatSystemMode2[ThermostatSystemMode2["Sleep"] = 9] = "Sleep";
})(ThermostatSystemMode || (ThermostatSystemMode = {}));

// ../common/dist/clusters/index.js
var ClusterId;
(function(ClusterId2) {
  ClusterId2["homeAssistantEntity"] = "homeAssistantEntity";
  ClusterId2["identify"] = "identify";
  ClusterId2["groups"] = "groups";
  ClusterId2["scenesManagement"] = "scenesManagement";
  ClusterId2["bridgedDeviceBasicInformation"] = "bridgedDeviceBasicInformation";
  ClusterId2["booleanState"] = "booleanState";
  ClusterId2["colorControl"] = "colorControl";
  ClusterId2["doorLock"] = "doorLock";
  ClusterId2["levelControl"] = "levelControl";
  ClusterId2["fanControl"] = "fanControl";
  ClusterId2["illuminanceMeasurement"] = "illuminanceMeasurement";
  ClusterId2["occupancySensing"] = "occupancySensing";
  ClusterId2["onOff"] = "onOff";
  ClusterId2["relativeHumidityMeasurement"] = "relativeHumidityMeasurement";
  ClusterId2["temperatureMeasurement"] = "temperatureMeasurement";
  ClusterId2["thermostat"] = "thermostat";
  ClusterId2["windowCovering"] = "windowCovering";
  ClusterId2["mediaInput"] = "mediaInput";
  ClusterId2["rvcRunMode"] = "rvcRunMode";
  ClusterId2["rvcOperationalState"] = "rvcOperationalState";
})(ClusterId || (ClusterId = {}));

// ../common/dist/domains/binary-sensor.js
var BinarySensorDeviceClass;
(function(BinarySensorDeviceClass2) {
  BinarySensorDeviceClass2["Battery"] = "battery";
  BinarySensorDeviceClass2["BatteryCharging"] = "battery_charging";
  BinarySensorDeviceClass2["CarbonMonoxide"] = "carbon_monoxide";
  BinarySensorDeviceClass2["Cold"] = "cold";
  BinarySensorDeviceClass2["Connectivity"] = "connectivity";
  BinarySensorDeviceClass2["Door"] = "door";
  BinarySensorDeviceClass2["GarageDoor"] = "garage_door";
  BinarySensorDeviceClass2["Gas"] = "gas";
  BinarySensorDeviceClass2["Heat"] = "heat";
  BinarySensorDeviceClass2["Light"] = "light";
  BinarySensorDeviceClass2["Lock"] = "lock";
  BinarySensorDeviceClass2["Moisture"] = "moisture";
  BinarySensorDeviceClass2["Motion"] = "motion";
  BinarySensorDeviceClass2["Moving"] = "moving";
  BinarySensorDeviceClass2["Occupancy"] = "occupancy";
  BinarySensorDeviceClass2["Opening"] = "opening";
  BinarySensorDeviceClass2["Plug"] = "plug";
  BinarySensorDeviceClass2["Power"] = "power";
  BinarySensorDeviceClass2["Presence"] = "presence";
  BinarySensorDeviceClass2["Problem"] = "problem";
  BinarySensorDeviceClass2["Running"] = "running";
  BinarySensorDeviceClass2["Safety"] = "safety";
  BinarySensorDeviceClass2["Smoke"] = "smoke";
  BinarySensorDeviceClass2["Sound"] = "sound";
  BinarySensorDeviceClass2["Tamper"] = "tamper";
  BinarySensorDeviceClass2["Update"] = "update";
  BinarySensorDeviceClass2["Vibration"] = "vibration";
  BinarySensorDeviceClass2["Window"] = "window";
})(BinarySensorDeviceClass || (BinarySensorDeviceClass = {}));

// ../common/dist/domains/climate.js
var ClimateHvacMode;
(function(ClimateHvacMode2) {
  ClimateHvacMode2["off"] = "off";
  ClimateHvacMode2["heat"] = "heat";
  ClimateHvacMode2["cool"] = "cool";
  ClimateHvacMode2["heat_cool"] = "heat_cool";
  ClimateHvacMode2["auto"] = "auto";
  ClimateHvacMode2["dry"] = "dry";
  ClimateHvacMode2["fan_only"] = "fan_only";
})(ClimateHvacMode || (ClimateHvacMode = {}));
var ClimateHvacAction;
(function(ClimateHvacAction2) {
  ClimateHvacAction2["off"] = "off";
  ClimateHvacAction2["preheating"] = "preheating";
  ClimateHvacAction2["heating"] = "heating";
  ClimateHvacAction2["cooling"] = "cooling";
  ClimateHvacAction2["drying"] = "drying";
  ClimateHvacAction2["fan"] = "fan";
  ClimateHvacAction2["idle"] = "idle";
  ClimateHvacAction2["defrosting"] = "defrosting";
})(ClimateHvacAction || (ClimateHvacAction = {}));
var ClimateDeviceFeature;
(function(ClimateDeviceFeature2) {
  ClimateDeviceFeature2[ClimateDeviceFeature2["TARGET_TEMPERATURE"] = 1] = "TARGET_TEMPERATURE";
  ClimateDeviceFeature2[ClimateDeviceFeature2["TARGET_TEMPERATURE_RANGE"] = 2] = "TARGET_TEMPERATURE_RANGE";
  ClimateDeviceFeature2[ClimateDeviceFeature2["TARGET_HUMIDITY"] = 4] = "TARGET_HUMIDITY";
  ClimateDeviceFeature2[ClimateDeviceFeature2["FAN_MODE"] = 8] = "FAN_MODE";
  ClimateDeviceFeature2[ClimateDeviceFeature2["PRESET_MODE"] = 16] = "PRESET_MODE";
  ClimateDeviceFeature2[ClimateDeviceFeature2["SWING_MODE"] = 32] = "SWING_MODE";
  ClimateDeviceFeature2[ClimateDeviceFeature2["AUX_HEAT"] = 64] = "AUX_HEAT";
  ClimateDeviceFeature2[ClimateDeviceFeature2["TURN_OFF"] = 128] = "TURN_OFF";
  ClimateDeviceFeature2[ClimateDeviceFeature2["TURN_ON"] = 256] = "TURN_ON";
  ClimateDeviceFeature2[ClimateDeviceFeature2["SWING_HORIZONTAL_MODE"] = 512] = "SWING_HORIZONTAL_MODE";
})(ClimateDeviceFeature || (ClimateDeviceFeature = {}));

// ../common/dist/domains/cover.js
var CoverDeviceState;
(function(CoverDeviceState2) {
  CoverDeviceState2["closed"] = "closed";
  CoverDeviceState2["open"] = "open";
  CoverDeviceState2["closing"] = "closing";
  CoverDeviceState2["opening"] = "opening";
})(CoverDeviceState || (CoverDeviceState = {}));
var CoverSupportedFeatures = {
  support_open: 1,
  support_close: 2,
  support_set_position: 4,
  support_stop: 8,
  support_open_tilt: 16,
  support_close_tilt: 32,
  support_stop_tilt: 64,
  support_set_tilt_position: 128
};

// ../common/dist/domains/fan.js
var FanDeviceDirection;
(function(FanDeviceDirection2) {
  FanDeviceDirection2["FORWARD"] = "forward";
  FanDeviceDirection2["REVERSE"] = "reverse";
})(FanDeviceDirection || (FanDeviceDirection = {}));
var FanDeviceFeature;
(function(FanDeviceFeature2) {
  FanDeviceFeature2[FanDeviceFeature2["SET_SPEED"] = 1] = "SET_SPEED";
  FanDeviceFeature2[FanDeviceFeature2["OSCILLATE"] = 2] = "OSCILLATE";
  FanDeviceFeature2[FanDeviceFeature2["DIRECTION"] = 4] = "DIRECTION";
  FanDeviceFeature2[FanDeviceFeature2["PRESET_MODE"] = 8] = "PRESET_MODE";
  FanDeviceFeature2[FanDeviceFeature2["TURN_OFF"] = 16] = "TURN_OFF";
  FanDeviceFeature2[FanDeviceFeature2["TURN_ON"] = 32] = "TURN_ON";
})(FanDeviceFeature || (FanDeviceFeature = {}));

// ../common/dist/domains/light.js
var LightDeviceColorMode;
(function(LightDeviceColorMode2) {
  LightDeviceColorMode2["UNKNOWN"] = "unknown";
  LightDeviceColorMode2["ONOFF"] = "onoff";
  LightDeviceColorMode2["BRIGHTNESS"] = "brightness";
  LightDeviceColorMode2["COLOR_TEMP"] = "color_temp";
  LightDeviceColorMode2["HS"] = "hs";
  LightDeviceColorMode2["XY"] = "xy";
  LightDeviceColorMode2["RGB"] = "rgb";
  LightDeviceColorMode2["RGBW"] = "rgbw";
  LightDeviceColorMode2["RGBWW"] = "rgbww";
  LightDeviceColorMode2["WHITE"] = "white";
})(LightDeviceColorMode || (LightDeviceColorMode = {}));

// ../common/dist/domains/media-player.js
var MediaPlayerDeviceClass;
(function(MediaPlayerDeviceClass2) {
  MediaPlayerDeviceClass2["Tv"] = "tv";
  MediaPlayerDeviceClass2["Speaker"] = "speaker";
  MediaPlayerDeviceClass2["Receiver"] = "receiver";
})(MediaPlayerDeviceClass || (MediaPlayerDeviceClass = {}));
var MediaPlayerDeviceFeature;
(function(MediaPlayerDeviceFeature2) {
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["PAUSE"] = 1] = "PAUSE";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["SEEK"] = 2] = "SEEK";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["VOLUME_SET"] = 4] = "VOLUME_SET";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["VOLUME_MUTE"] = 8] = "VOLUME_MUTE";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["PREVIOUS_TRACK"] = 16] = "PREVIOUS_TRACK";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["NEXT_TRACK"] = 32] = "NEXT_TRACK";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["TURN_ON"] = 128] = "TURN_ON";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["TURN_OFF"] = 256] = "TURN_OFF";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["PLAY_MEDIA"] = 512] = "PLAY_MEDIA";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["VOLUME_STEP"] = 1024] = "VOLUME_STEP";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["SELECT_SOURCE"] = 2048] = "SELECT_SOURCE";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["STOP"] = 4096] = "STOP";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["CLEAR_PLAYLIST"] = 8192] = "CLEAR_PLAYLIST";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["PLAY"] = 16384] = "PLAY";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["SHUFFLE_SET"] = 32768] = "SHUFFLE_SET";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["SELECT_SOUND_MODE"] = 65536] = "SELECT_SOUND_MODE";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["BROWSE_MEDIA"] = 131072] = "BROWSE_MEDIA";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["REPEAT_SET"] = 262144] = "REPEAT_SET";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["GROUPING"] = 524288] = "GROUPING";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["MEDIA_ANNOUNCE"] = 1048576] = "MEDIA_ANNOUNCE";
  MediaPlayerDeviceFeature2[MediaPlayerDeviceFeature2["MEDIA_ENQUEUE"] = 2097152] = "MEDIA_ENQUEUE";
})(MediaPlayerDeviceFeature || (MediaPlayerDeviceFeature = {}));

// ../common/dist/domains/sensor.js
var SensorDeviceClass;
(function(SensorDeviceClass2) {
  SensorDeviceClass2["None"] = "None";
  SensorDeviceClass2["apparent_power"] = "apparent_power";
  SensorDeviceClass2["aqi"] = "aqi";
  SensorDeviceClass2["atmospheric_pressure"] = "atmospheric_pressure";
  SensorDeviceClass2["battery"] = "battery";
  SensorDeviceClass2["carbon_dioxide"] = "carbon_dioxide";
  SensorDeviceClass2["carbon_monoxide"] = "carbon_monoxide";
  SensorDeviceClass2["current"] = "current";
  SensorDeviceClass2["data_rate"] = "data_rate";
  SensorDeviceClass2["data_size"] = "data_size";
  SensorDeviceClass2["date"] = "date";
  SensorDeviceClass2["distance"] = "distance";
  SensorDeviceClass2["duration"] = "duration";
  SensorDeviceClass2["energy"] = "energy";
  SensorDeviceClass2["energy_storage"] = "energy_storage";
  SensorDeviceClass2["enum"] = "enum";
  SensorDeviceClass2["frequency"] = "frequency";
  SensorDeviceClass2["gas"] = "gas";
  SensorDeviceClass2["humidity"] = "humidity";
  SensorDeviceClass2["illuminance"] = "illuminance";
  SensorDeviceClass2["irradiance"] = "irradiance";
  SensorDeviceClass2["moisture"] = "moisture";
  SensorDeviceClass2["monetary"] = "monetary";
  SensorDeviceClass2["nitrogen_dioxide"] = "nitrogen_dioxide";
  SensorDeviceClass2["nitrogen_monoxide"] = "nitrogen_monoxide";
  SensorDeviceClass2["nitrous_oxide"] = "nitrous_oxide";
  SensorDeviceClass2["ozone"] = "ozone";
  SensorDeviceClass2["ph"] = "ph";
  SensorDeviceClass2["pm1"] = "pm1";
  SensorDeviceClass2["pm25"] = "pm25";
  SensorDeviceClass2["pm10"] = "pm10";
  SensorDeviceClass2["power_factor"] = "power_factor";
  SensorDeviceClass2["power"] = "power";
  SensorDeviceClass2["precipitation"] = "precipitation";
  SensorDeviceClass2["precipitation_intensity"] = "precipitation_intensity";
  SensorDeviceClass2["pressure"] = "pressure";
  SensorDeviceClass2["reactive_power"] = "reactive_power";
  SensorDeviceClass2["signal_strength"] = "signal_strength";
  SensorDeviceClass2["sound_pressure"] = "sound_pressure";
  SensorDeviceClass2["speed"] = "speed";
  SensorDeviceClass2["sulphur_dioxide"] = "sulphur_dioxide";
  SensorDeviceClass2["temperature"] = "temperature";
  SensorDeviceClass2["timestamp"] = "timestamp";
  SensorDeviceClass2["volatile_organic_compounds"] = "volatile_organic_compounds";
  SensorDeviceClass2["volatile_organic_compounds_parts"] = "volatile_organic_compounds_parts";
  SensorDeviceClass2["voltage"] = "voltage";
  SensorDeviceClass2["volume"] = "volume";
  SensorDeviceClass2["volume_flow_rate"] = "volume_flow_rate";
  SensorDeviceClass2["volume_storage"] = "volume_storage";
  SensorDeviceClass2["water"] = "water";
  SensorDeviceClass2["weight"] = "weight";
  SensorDeviceClass2["wind_speed"] = "wind_speed";
})(SensorDeviceClass || (SensorDeviceClass = {}));

// ../common/dist/domains/vacuum.js
var VacuumState;
(function(VacuumState2) {
  VacuumState2["cleaning"] = "cleaning";
  VacuumState2["docked"] = "docked";
  VacuumState2["returning"] = "returning";
  VacuumState2["error"] = "error";
  VacuumState2["idle"] = "idle";
  VacuumState2["paused"] = "paused";
})(VacuumState || (VacuumState = {}));
var VacuumDeviceFeature;
(function(VacuumDeviceFeature2) {
  VacuumDeviceFeature2[VacuumDeviceFeature2["TURN_ON"] = 1] = "TURN_ON";
  VacuumDeviceFeature2[VacuumDeviceFeature2["TURN_OFF"] = 2] = "TURN_OFF";
  VacuumDeviceFeature2[VacuumDeviceFeature2["PAUSE"] = 4] = "PAUSE";
  VacuumDeviceFeature2[VacuumDeviceFeature2["STOP"] = 8] = "STOP";
  VacuumDeviceFeature2[VacuumDeviceFeature2["RETURN_HOME"] = 16] = "RETURN_HOME";
  VacuumDeviceFeature2[VacuumDeviceFeature2["FAN_SPEED"] = 32] = "FAN_SPEED";
  VacuumDeviceFeature2[VacuumDeviceFeature2["BATTERY"] = 64] = "BATTERY";
  VacuumDeviceFeature2[VacuumDeviceFeature2["STATUS"] = 128] = "STATUS";
  VacuumDeviceFeature2[VacuumDeviceFeature2["SEND_COMMAND"] = 256] = "SEND_COMMAND";
  VacuumDeviceFeature2[VacuumDeviceFeature2["LOCATE"] = 512] = "LOCATE";
  VacuumDeviceFeature2[VacuumDeviceFeature2["CLEAN_SPOT"] = 1024] = "CLEAN_SPOT";
  VacuumDeviceFeature2[VacuumDeviceFeature2["MAP"] = 2048] = "MAP";
  VacuumDeviceFeature2[VacuumDeviceFeature2["STATE"] = 4096] = "STATE";
  VacuumDeviceFeature2[VacuumDeviceFeature2["START"] = 8192] = "START";
})(VacuumDeviceFeature || (VacuumDeviceFeature = {}));
var VacuumFanSpeed;
(function(VacuumFanSpeed2) {
  VacuumFanSpeed2["off"] = "off";
  VacuumFanSpeed2["low"] = "low";
  VacuumFanSpeed2["medium"] = "medium";
  VacuumFanSpeed2["high"] = "high";
  VacuumFanSpeed2["turbo"] = "turbo";
  VacuumFanSpeed2["auto"] = "auto";
  VacuumFanSpeed2["max"] = "max";
})(VacuumFanSpeed || (VacuumFanSpeed = {}));

// ../common/dist/home-assistant-domain.js
var HomeAssistantDomain;
(function(HomeAssistantDomain2) {
  HomeAssistantDomain2["automation"] = "automation";
  HomeAssistantDomain2["button"] = "button";
  HomeAssistantDomain2["binary_sensor"] = "binary_sensor";
  HomeAssistantDomain2["climate"] = "climate";
  HomeAssistantDomain2["cover"] = "cover";
  HomeAssistantDomain2["fan"] = "fan";
  HomeAssistantDomain2["humidifier"] = "humidifier";
  HomeAssistantDomain2["input_boolean"] = "input_boolean";
  HomeAssistantDomain2["input_button"] = "input_button";
  HomeAssistantDomain2["light"] = "light";
  HomeAssistantDomain2["lock"] = "lock";
  HomeAssistantDomain2["media_player"] = "media_player";
  HomeAssistantDomain2["scene"] = "scene";
  HomeAssistantDomain2["script"] = "script";
  HomeAssistantDomain2["sensor"] = "sensor";
  HomeAssistantDomain2["switch"] = "switch";
  HomeAssistantDomain2["vacuum"] = "vacuum";
})(HomeAssistantDomain || (HomeAssistantDomain = {}));

// ../common/dist/home-assistant-filter.js
var HomeAssistantMatcherType;
(function(HomeAssistantMatcherType2) {
  HomeAssistantMatcherType2["Pattern"] = "pattern";
  HomeAssistantMatcherType2["Domain"] = "domain";
  HomeAssistantMatcherType2["Platform"] = "platform";
  HomeAssistantMatcherType2["Label"] = "label";
  HomeAssistantMatcherType2["Area"] = "area";
  HomeAssistantMatcherType2["EntityCategory"] = "entity_category";
})(HomeAssistantMatcherType || (HomeAssistantMatcherType = {}));

// ../common/dist/schemas/bridge-config-schema.js
var homeAssistantMatcherSchema = {
  type: "object",
  default: { type: "", value: "" },
  properties: {
    type: {
      title: "Type",
      type: "string",
      enum: Object.values(HomeAssistantMatcherType)
    },
    value: {
      title: "Value",
      type: "string",
      minLength: 1
    }
  },
  required: ["type", "value"],
  additionalProperties: false
};
var homeAssistantFilterSchema = {
  title: "Include or exclude entities",
  type: "object",
  properties: {
    include: {
      title: "Include",
      type: "array",
      items: homeAssistantMatcherSchema
    },
    exclude: {
      title: "Exclude",
      type: "array",
      items: homeAssistantMatcherSchema
    }
  },
  required: ["include", "exclude"],
  additionalProperties: false
};
var featureFlagSchema = {
  title: "Feature Flags",
  type: "object",
  properties: {
    coverDoNotInvertPercentage: {
      title: "Do not invert Percentages for Covers",
      description: "Do not invert the percentage of covers to match Home Assistant (not Matter compliant)",
      type: "boolean",
      default: false
    },
    includeHiddenEntities: {
      title: "Include Hidden Entities",
      description: "Include entities that are marked as hidden in Home Assistant",
      type: "boolean",
      default: false
    }
  },
  additionalProperties: false
};
var bridgeConfigSchema = {
  type: "object",
  title: "Bridge Config",
  properties: {
    name: {
      title: "Name",
      type: "string",
      minLength: 1,
      maxLength: 32
    },
    port: {
      title: "Port",
      type: "number",
      minimum: 1
    },
    countryCode: {
      title: "Country Code",
      type: "string",
      description: "An ISO 3166-1 alpha-2 code to represent the country in which the Node is located. Only needed if the commissioning fails due to missing country code.",
      minLength: 2,
      maxLength: 3
    },
    filter: homeAssistantFilterSchema,
    featureFlags: featureFlagSchema
  },
  required: ["name", "port", "filter"],
  additionalProperties: false
};

// ../common/dist/schemas/create-bridge-request-schema.js
var createBridgeRequestSchema = bridgeConfigSchema;

// ../common/dist/schemas/update-bridge-request-schema.js
var updateBridgeRequestSchema = {
  ...bridgeConfigSchema,
  properties: {
    ...bridgeConfigSchema.properties,
    id: {
      type: "string"
    }
  },
  required: [...bridgeConfigSchema?.required ?? [], "id"]
};

// ../common/dist/utils/color-converter.js
import Color from "color";
var ColorConverter = class _ColorConverter {
  /**
   * Create a color object from `hs_color` value
   * @param hue Hue, Values between 0 and 360
   * @param saturation Saturation, Values between 0 and 100
   * @return Color
   */
  static fromHomeAssistantHS(hue, saturation) {
    return Color.hsv(hue, saturation, 100);
  }
  /**
   * Create a color object from `hue` and `saturation` values set via Matter
   * @param hue Hue, Values between 0 and 255
   * @param saturation Saturation, Values between 0 and 255
   * @return Color
   */
  static fromMatterHS(hue, saturation) {
    return Color.hsv(Math.round(hue / 254 * 360), Math.round(saturation / 254 * 100), 100);
  }
  /**
   * Create a color object from `x` and `y` values set via Matter.
   * This function was inspired by color utils of Home Assistant Core (`homeassistant.util.color.color_xy_brightness_to_RGB`).
   * @param x X, Values between 0 and 1
   * @param y Y, Values between 0 and 1
   * @return Color
   */
  static fromXY(x, y) {
    function toXYZ(x2, y2) {
      const Y = 1;
      const X = Y / y2 * x2;
      const Z = Y / y2 * (1 - x2 - y2);
      return [X, Y, Z];
    }
    function toRGB_D65(X, Y, Z) {
      const r2 = X * 1.656492 - Y * 0.354851 - Z * 0.255038;
      const g2 = -X * 0.707196 + Y * 1.655397 + Z * 0.036152;
      const b2 = X * 0.051713 - Y * 0.121364 + Z * 1.01153;
      return [r2, g2, b2];
    }
    function applyReverseGammaCorrection(x2) {
      if (x2 <= 31308e-7) {
        return 12.92 * x2;
      }
      return (1 + 0.055) * x2 ** (1 / 2.4) - 0.055;
    }
    const XYZ = toXYZ(x, y);
    let rgb = toRGB_D65(...XYZ).map(applyReverseGammaCorrection).map((v) => Math.max(v, 0));
    const maxValue = Math.max(...rgb);
    if (maxValue > 1) {
      rgb = rgb.map((v) => v / maxValue);
    }
    const [r, g, b] = rgb.map((v) => Math.round(v * 255));
    return _ColorConverter.fromRGB(r, g, b);
  }
  /**
   * Create a color object from `rgb_color` value
   * @param r Red, 0-255
   * @param g Green, 0-255
   * @param b Blue, 0-255
   * @return Color
   */
  static fromRGB(r, g, b) {
    return Color.rgb(r, g, b);
  }
  /**
   * Create a color object from `rgbw_color` value
   * @param r Red, 0-255
   * @param g Green, 0-255
   * @param b Blue, 0-255
   * @param w White, 0-255
   * @return Color
   */
  static fromRGBW(r, g, b, w) {
    return _ColorConverter.fromRGB(Math.min(255, r + w), Math.min(255, g + w), Math.min(255, b + w));
  }
  /**
   * Create a color object from `rgbww_color` value
   * @param r Red, 0-255
   * @param g Green, 0-255
   * @param b Blue, 0-255
   * @param cw Cold White, 0-255
   * @param ww Warm White, 0-255
   * @returns
   */
  static fromRGBWW(r, g, b, cw, ww) {
    return _ColorConverter.fromRGBW(r, g, b, (cw + ww) / 2);
  }
  /**
   * Extract Hue and Saturation compatible with Home Assistant
   * @param color The Color
   * @return [hue, saturation]
   */
  static toHomeAssistantHS(color) {
    const [h, s] = color.hsv().array();
    return [h, s];
  }
  /**
   * Extract Hue and Saturation compatible with Matter
   * @param color The Color
   * @return [hue, saturation]
   */
  static toMatterHS(color) {
    const [h, s] = color.hsv().array();
    return [Math.round(h / 360 * 254), Math.round(s / 100 * 254)];
  }
  /**
   * Convert Color Tempareture from Mireds to Kelvin
   * @param temperatureMireds Temperature in Mireds
   * @return Temperature in Kelvin
   */
  static temperatureMiredsToKelvin(temperatureMireds) {
    return 1e6 / temperatureMireds;
  }
  /**
   * Convert Color Tempareture from Kelvin to Mireds
   * @param temperatureKelvin Temperature in Kelvin
   * @param rounding Whether to floor or to ceil after conversion
   * @param boundaries Min and Max Boundaries to apply
   * @return Temperature in Mireds
   */
  static temperatureKelvinToMireds(temperatureKelvin, boundaries = [0, 65279]) {
    const result = 1e6 / temperatureKelvin;
    const [min, max] = boundaries;
    return Math.min(Math.max(result, min), max);
  }
};

// src/api/matter-api.ts
import { Ajv } from "ajv";
import express from "express";

// src/utils/json/endpoint-to-json.ts
function endpointToJson(endpoint, parentId) {
  const globalId = [parentId, endpoint.id].filter((i) => !!i).join(".");
  return {
    id: {
      global: globalId,
      local: endpoint.id
    },
    type: {
      name: endpoint.type.name,
      id: `0x${endpoint.type.deviceType.toString(16).padStart(4, "0")}`
    },
    endpoint: endpoint.number,
    state: endpoint.state,
    parts: endpoint.parts.map((p) => endpointToJson(p, globalId))
  };
}

// src/api/matter-api.ts
var ajv = new Ajv();
function matterApi(bridgeService) {
  const router = express.Router();
  router.get("/", (_, res) => {
    res.status(200).json({});
  });
  router.get("/bridges", async (_, res) => {
    res.status(200).json(bridgeService.bridges.map((b) => b.data));
  });
  router.post("/bridges", async (req, res) => {
    const body = req.body;
    const isValid = ajv.validate(createBridgeRequestSchema, body);
    if (!isValid) {
      res.status(400).json(ajv.errors);
    } else {
      const bridge = await bridgeService.create(body);
      res.status(200).json(bridge.data);
    }
  });
  router.get("/bridges/:bridgeId", async (req, res) => {
    const bridgeId = req.params.bridgeId;
    const bridge = bridgeService.get(bridgeId);
    if (bridge) {
      res.status(200).json(bridge.data);
    } else {
      res.status(404).send("Not Found");
    }
  });
  router.put("/bridges/:bridgeId", async (req, res) => {
    const bridgeId = req.params.bridgeId;
    const body = req.body;
    const isValid = ajv.validate(updateBridgeRequestSchema, body);
    if (!isValid) {
      res.status(400).json(ajv.errors);
    } else if (bridgeId !== body.id) {
      res.status(400).send("Path variable `bridgeId` does not match `body.id`");
    } else {
      const bridge = await bridgeService.update(body);
      if (!bridge) {
        res.status(404).send("Not Found");
      } else {
        res.status(200).json(bridge.data);
      }
    }
  });
  router.delete("/bridges/:bridgeId", async (req, res) => {
    const bridgeId = req.params.bridgeId;
    await bridgeService.delete(bridgeId);
    res.status(204).send();
  });
  router.get("/bridges/:bridgeId/actions/factory-reset", async (req, res) => {
    const bridgeId = req.params.bridgeId;
    const bridge = bridgeService.bridges.find((b) => b.id === bridgeId);
    if (bridge) {
      await bridge.factoryReset();
      await bridge.start();
      res.status(200).json(bridge.data);
    } else {
      res.status(404).send("Not Found");
    }
  });
  router.get("/bridges/:bridgeId/devices", async (req, res) => {
    const bridgeId = req.params.bridgeId;
    const bridge = bridgeService.bridges.find((b) => b.id === bridgeId);
    if (bridge) {
      res.status(200).json(endpointToJson(bridge.server));
    } else {
      res.status(404).send("Not Found");
    }
  });
  return router;
}

// src/api/proxy-support.ts
import path from "node:path";
var ingressPath = "x-ingress-path";
var forwardedPrefix = "x-forwarded-prefix";
function supportIngress(req, _, next) {
  if (!(ingressPath in req.headers)) {
    return next();
  }
  const prefix = req.header(ingressPath);
  if (!prefix) {
    return next();
  }
  const baseUrl = buildPath(prefix, req.baseUrl);
  req.baseUrl = baseUrl;
  req.originalUrl = buildPath(baseUrl, req.url);
  req.url = buildPath(req.url);
  next();
}
function supportProxyLocation(req, res, next) {
  if (!(forwardedPrefix in req.headers)) {
    return next();
  }
  const prefix = req.header(forwardedPrefix);
  if (!prefix) {
    return next();
  }
  if (req.baseUrl && (req.baseUrl === prefix || req.baseUrl.endsWith(prefix))) {
    return next();
  }
  let baseUrl = buildPath(prefix, req.baseUrl);
  if (baseUrl.endsWith("/")) {
    baseUrl = baseUrl.slice(0, -1);
  }
  if (!req.url.startsWith(`${baseUrl}/`)) {
    res.status(400).contentType("text/plain").send(`URL ${req.url} does not match base url ${baseUrl}`);
    return;
  }
  req.baseUrl = baseUrl;
  req.originalUrl = req.url;
  req.url = req.url.slice(baseUrl.length);
  next();
}
function buildPath(...paths) {
  let result = path.posix.join(...paths);
  if (!result.startsWith("/")) {
    result = `/${result}`;
  }
  return result;
}

// src/api/web-ui.ts
import fs from "node:fs";
import path2 from "node:path";
import express2 from "express";
function webUi(dist) {
  const router = express2.Router();
  if (dist) {
    const index = replaceBase(dist);
    router.get("/", index);
    router.get("/index.html", index);
    router.use(express2.static(dist));
    router.get(/.*/, index);
  }
  return router;
}
function replaceBase(dist) {
  return (req, res) => {
    let baseUrl = req.baseUrl;
    if (!baseUrl.endsWith("/")) {
      baseUrl += "/";
    }
    const content = fs.readFileSync(path2.join(dist, "index.html"), "utf8").replace(
      /<!-- BASE -->[\s\S]*<!-- \/BASE -->/,
      `<base href='${baseUrl}' />`
    );
    res.status(200).contentType("text/html").send(content);
  };
}

// src/api/web-api.ts
var WebApi = class extends Service {
  constructor(logger, bridgeService, props) {
    super("WebApi");
    this.bridgeService = bridgeService;
    this.props = props;
    this.log = logger.get(this);
    this.accessLogger = accessLogger(this.log.createChild("Access Log"));
  }
  log;
  accessLogger;
  app;
  server;
  async initialize() {
    const api = express3.Router();
    api.use(express3.json()).use(nocache()).use("/matter", matterApi(this.bridgeService));
    const middlewares = [
      this.accessLogger,
      supportIngress,
      supportProxyLocation
    ];
    if (this.props.auth) {
      middlewares.push(
        basicAuth({
          users: { [this.props.auth.username]: this.props.auth.password },
          challenge: true,
          realm: "Home Assistant Matter Hub"
        })
      );
      this.log.info("Basic authentication enabled");
    }
    if (this.props.whitelist && this.props.whitelist.length > 0) {
      middlewares.push(
        AccessControl({
          log: (clientIp, access) => {
            this.log.silly(
              `Client ${clientIp} was ${access ? "granted" : "denied"}`
            );
          },
          mode: "allow",
          allows: this.props.whitelist
        })
      );
    }
    this.app = express3().use(...middlewares).use("/api", api).use(webUi(this.props.webUiDist));
  }
  async dispose() {
    await new Promise((resolve, reject) => {
      this.server?.close((error) => {
        if (error) {
          reject(error);
        } else {
          resolve();
        }
      });
    });
  }
  async start() {
    if (this.server) {
      return;
    }
    this.server = await new Promise((resolve) => {
      const server = this.app.listen(this.props.port, () => {
        this.log.info(
          `HTTP server (API ${this.props.webUiDist ? "& Web App" : "only"}) listening on port ${this.props.port}`
        );
        resolve(server);
      });
    });
  }
};

// src/core/app/configure-default-environment.ts
import { Environment, VariableService } from "@matter/main";

// src/core/app/logger.ts
import { LogFormat, Logger, LogLevel as MatterLogLevel } from "@matter/general";
function logLevelFromString(level) {
  const customNames = {
    SILLY: -1 /* SILLY */
  };
  if (level.toUpperCase() in customNames) {
    return customNames[level.toUpperCase()];
  }
  return MatterLogLevel(level);
}
var LoggerService = class {
  _level = MatterLogLevel.INFO;
  customLogLevelMapping = {
    [-1 /* SILLY */]: MatterLogLevel.DEBUG
  };
  constructor(options) {
    this._level = logLevelFromString(options.level ?? "info");
    Logger.level = this.customLogLevelMapping[this._level] ?? this._level;
    Logger.format = options.disableColors ? LogFormat.PLAIN : LogFormat.ANSI;
  }
  get(nameOrService) {
    let name;
    if (typeof nameOrService === "string") {
      name = nameOrService;
    } else {
      name = nameOrService.serviceName;
    }
    return new BetterLogger(name, this._level);
  }
};
var BetterLogger = class _BetterLogger extends Logger {
  constructor(name, _level) {
    super(name);
    this.name = name;
    this._level = _level;
  }
  createChild(name) {
    return new _BetterLogger(`${this.name} / ${name}`, this._level);
  }
  silly(...values4) {
    if (this._level <= -1 /* SILLY */) {
      this.debug(...["SILLY", ...values4]);
    }
  }
};

// src/core/app/mdns.ts
import { MdnsService } from "@matter/main/protocol";
function mdns(env, options) {
  new MdnsService(env, {
    ipv4: options.ipv4,
    networkInterface: options.networkInterface
  });
}

// src/core/app/storage.ts
import fs3 from "node:fs";
import os from "node:os";
import path3 from "node:path";
import { StorageService } from "@matter/main";

// src/core/app/storage/custom-storage.ts
import fs2 from "node:fs";
import { StorageBackendDisk } from "@matter/nodejs";
import { forEach } from "lodash-es";

// src/core/app/storage/legacy-custom-storage.ts
import { StorageBackendJsonFile } from "@matter/nodejs";
import { pickBy } from "lodash-es";
var LegacyCustomStorage = class extends StorageBackendJsonFile {
  constructor(log, path5) {
    super(path5);
    this.log = log;
    const parser = this;
    const serialize = parser.toJson.bind(parser);
    const deserialize = parser.fromJson.bind(parser);
    parser.fromJson = (json) => {
      if (json.trim().length === 0) {
        return {};
      }
      try {
        const object = deserialize(json);
        return this.removeClusters(object, Object.values(ClusterId));
      } catch (e) {
        this.log.error(
          `Failed to parse json file '${path5}' with content: 

${json}

`
        );
        throw e;
      }
    };
    parser.toJson = (object) => {
      const json = serialize(
        this.removeClusters(object, [ClusterId.homeAssistantEntity])
      );
      if (json.trim().length === 0) {
        throw new Error(`Tried to write empty storage to ${path5}`);
      }
      return json;
    };
  }
  removeClusters(object, clusters) {
    if (clusters.length === 0) {
      return object;
    }
    const keys3 = Object.keys(object).filter(
      (key) => key.startsWith("root.parts.") && clusters.some((cluster) => key.endsWith(`.${cluster}`))
    );
    return pickBy(object, (_, key) => !keys3.includes(key));
  }
};

// src/core/app/storage/custom-storage.ts
var CustomStorage = class extends StorageBackendDisk {
  constructor(log, path5) {
    super(path5);
    this.log = log;
    this.path = path5;
  }
  async initialize() {
    await super.initialize();
    if (fs2.existsSync(`${this.path}.json`)) {
      await this.migrateLegacyStorage();
    }
  }
  async keys(contexts) {
    const key = this.getContextBaseKey(contexts);
    const clusters = Object.values(ClusterId);
    if (key.startsWith("root.parts.aggregator.parts.") && clusters.some((cluster) => key.endsWith(cluster))) {
      return [];
    }
    return await super.keys(contexts);
  }
  async migrateLegacyStorage() {
    const path5 = this.path;
    this.log.warn(
      `Migrating legacy storage (JSON file) to new storage (directory): ${path5}`
    );
    const legacyStorage = new LegacyCustomStorage(this.log, `${path5}.json`);
    legacyStorage.initialize();
    forEach(legacyStorage.data, (values4, context) => {
      forEach(values4, (value, key) => {
        this.set([context], key, value);
      });
    });
    await legacyStorage.close();
    fs2.renameSync(`${path5}.json`, `${path5}/backup.alpha-69.json`);
  }
};

// src/core/app/storage.ts
function storage(environment, options) {
  const logger = environment.get(LoggerService).get("CustomStorage");
  const location = resolveStorageLocation(options.location);
  fs3.mkdirSync(location, { recursive: true });
  const storageService = environment.get(StorageService);
  storageService.location = location;
  storageService.factory = (ns) => new CustomStorage(logger, path3.resolve(location, ns));
}
function resolveStorageLocation(storageLocation) {
  const homedir = os.homedir();
  return storageLocation ? path3.resolve(storageLocation.replace(/^~\//, `${homedir}/`)) : path3.join(homedir, ".home-assistant-matter-hub");
}

// src/core/app/configure-default-environment.ts
function configureDefaultEnvironment(options) {
  const env = Environment.default;
  env.runtime;
  new VariableService(env);
  env.set(LoggerService, new LoggerService(options.logging));
  mdns(env, options.mdns);
  storage(env, options.storage);
  return env;
}

// src/core/app/options.ts
import { VendorId } from "@matter/main";
var Options = class {
  constructor(startOptions) {
    this.startOptions = startOptions;
  }
  get mdns() {
    return {
      ipv4: true,
      networkInterface: notEmpty(this.startOptions.mdnsNetworkInterface)
    };
  }
  get logging() {
    return {
      level: this.startOptions.logLevel,
      disableColors: this.startOptions.disableLogColors ?? false
    };
  }
  get storage() {
    return {
      location: notEmpty(this.startOptions.storageLocation)
    };
  }
  get homeAssistant() {
    return {
      url: this.startOptions.homeAssistantUrl,
      accessToken: this.startOptions.homeAssistantAccessToken,
      refreshInterval: this.startOptions.homeAssistantRefreshInterval
    };
  }
  get webApi() {
    const auth = this.startOptions.httpAuthUsername && this.startOptions.httpAuthPassword ? {
      username: this.startOptions.httpAuthUsername,
      password: this.startOptions.httpAuthPassword
    } : void 0;
    return {
      port: this.startOptions.httpPort,
      whitelist: this.startOptions.httpIpWhitelist?.map(
        (item) => item.toString()
      ),
      webUiDist: this.startOptions.webUiDist,
      auth
    };
  }
  get bridgeService() {
    return {
      basicInformation: {
        vendorId: VendorId(65521),
        vendorName: "t0bst4r",
        productId: 32768,
        productName: "MatterHub",
        productLabel: "Home Assistant Matter Hub",
        hardwareVersion: (/* @__PURE__ */ new Date()).getFullYear(),
        softwareVersion: (/* @__PURE__ */ new Date()).getFullYear()
      }
    };
  }
};
function notEmpty(val) {
  const value = val?.trim();
  if (value == null || value.length === 0) {
    return void 0;
  }
  return value;
}

// src/core/ioc/app-environment.ts
import { StorageService as StorageService2 } from "@matter/main";

// src/services/bridges/bridge-factory.ts
var BridgeFactory = class extends Service {
};

// src/services/bridges/bridge-service.ts
import crypto from "node:crypto";
var BridgeService = class extends Service {
  constructor(bridgeStorage, bridgeFactory, props) {
    super("BridgeService");
    this.bridgeStorage = bridgeStorage;
    this.bridgeFactory = bridgeFactory;
    this.props = props;
  }
  bridges = [];
  async initialize() {
    for (const data of this.bridgeStorage.bridges) {
      await this.addBridge(data);
    }
  }
  async dispose() {
    await Promise.all(this.bridges.map((bridge) => bridge.dispose()));
  }
  async startAll() {
    for (const bridge of this.bridges) {
      await bridge.start();
    }
  }
  async refreshAll() {
    for (const bridge of this.bridges) {
      await bridge.refreshDevices();
    }
  }
  get(id) {
    return this.bridges.find((bridge) => bridge.id === id);
  }
  async create(request) {
    if (this.portUsed(request.port)) {
      throw new Error(`Port already in use: ${request.port}`);
    }
    const bridge = await this.addBridge({
      ...request,
      id: crypto.randomUUID().replace(/-/g, ""),
      basicInformation: this.props.basicInformation
    });
    await this.bridgeStorage.add(bridge.data);
    await bridge.start();
    return bridge;
  }
  async update(request) {
    if (this.portUsed(request.port, [request.id])) {
      throw new Error(`Port already in use: ${request.port}`);
    }
    const bridge = this.get(request.id);
    if (!bridge) {
      return;
    }
    await bridge.update(request);
    await this.bridgeStorage.add(bridge.data);
    return bridge;
  }
  async delete(bridgeId) {
    const bridge = this.bridges.find((bridge2) => bridge2.id === bridgeId);
    if (!bridge) {
      return;
    }
    await bridge.stop();
    await bridge.delete();
    await bridge.dispose();
    this.bridges.splice(this.bridges.indexOf(bridge), 1);
    await this.bridgeStorage.remove(bridgeId);
  }
  async addBridge(bridgeData) {
    const bridge = await this.bridgeFactory.create(bridgeData);
    this.bridges.push(bridge);
    return bridge;
  }
  portUsed(port, notId) {
    return this.bridges.filter((bridge) => notId == null || !notId.includes(bridge.id)).some((bridge) => bridge.data.port === port);
  }
};

// src/services/home-assistant/home-assistant-actions.ts
import { callService } from "home-assistant-js-websocket";

// src/utils/debounce-context.ts
import debounce from "debounce";
var DebounceContext = class {
  constructor(fn) {
    this.fn = fn;
  }
  buffers = /* @__PURE__ */ new Map();
  debouncers = /* @__PURE__ */ new Map();
  get(key, wait) {
    if (!this.debouncers.has(key)) {
      this.debouncers.set(key, this.createDebouncer(key, wait));
    }
    return this.debouncers.get(key);
  }
  getBuffer(key) {
    if (!this.buffers.has(key)) {
      this.buffers.set(key, []);
    }
    return this.buffers.get(key);
  }
  createDebounceCallback(key, wait) {
    return debounce(() => {
      const buffer = this.getBuffer(key);
      if (buffer.length) {
        this.buffers.delete(key);
        this.fn(key, buffer);
      }
    }, wait);
  }
  createDebouncer(key, wait) {
    const bufferedFn = this.createDebounceCallback(key, wait);
    const debouncer = (payload) => {
      this.getBuffer(key).push(payload);
      bufferedFn();
    };
    return Object.assign(debouncer, {
      get isPending() {
        return bufferedFn.isPending;
      },
      clear: () => bufferedFn.clear(),
      flush: () => bufferedFn.flush(),
      trigger: () => bufferedFn.trigger(),
      unregister: () => {
        this.unregister(key);
      }
    });
  }
  unregisterAll() {
    const keys3 = Object.keys(this.fn);
    for (const key of keys3) {
      this.unregister(key);
    }
  }
  unregister(key) {
    const debouncer = this.debouncers.get(key);
    if (!debouncer) {
      return;
    }
    debouncer.clear();
    this.buffers.delete(key);
    this.debouncers.delete(key);
  }
};

// src/services/home-assistant/home-assistant-actions.ts
var HomeAssistantActions = class extends Service {
  constructor(logger, client) {
    super("HomeAssistantActions");
    this.client = client;
    this.log = logger.get(this);
  }
  log;
  debounceContext = new DebounceContext(
    this.processAction.bind(this)
  );
  processAction(_key, calls) {
    const entity_id = calls[0].entityId;
    const action = calls[0].action;
    const data = Object.assign({}, ...calls.map((c) => c.data));
    const [domain, actionName] = action.split(".");
    void this.callAction(domain, actionName, data, { entity_id }, false);
  }
  call(action, entityId) {
    const key = `${entityId}-${action.action}`;
    this.debounceContext.get(key, 100)({ ...action, entityId });
  }
  async callAction(domain, action, data, target, returnResponse) {
    this.log.debug(
      `Calling action '${domain}.${action}' for target ${JSON.stringify(target)} with data ${JSON.stringify(data ?? {})}`
    );
    const result = await callService(
      this.client.connection,
      domain,
      action,
      data,
      target,
      returnResponse
    );
    return result;
  }
  async dispose() {
    this.debounceContext.unregisterAll();
  }
};

// src/services/home-assistant/home-assistant-client.ts
import {
  createConnection,
  createLongLivedTokenAuth,
  ERR_CANNOT_CONNECT,
  ERR_INVALID_AUTH,
  getConfig
} from "home-assistant-js-websocket";
var HomeAssistantClient = class extends Service {
  constructor(logger, options) {
    super("HomeAssistantClient");
    this.options = options;
    this.log = logger.get(this);
  }
  static Options = /* @__PURE__ */ Symbol.for("HomeAssistantClientProps");
  _connection;
  log;
  get connection() {
    return this._connection;
  }
  async initialize() {
    this._connection = await this.createConnection(this.options);
  }
  async dispose() {
    this.connection?.close();
  }
  async createConnection(props) {
    try {
      const connection = await createConnection({
        auth: createLongLivedTokenAuth(
          props.url.replace(/\/$/, ""),
          props.accessToken
        )
      });
      await this.waitForHomeAssistantToBeUpAndRunning(connection);
      return connection;
    } catch (reason) {
      return this.handleInitializationError(reason, props);
    }
  }
  async handleInitializationError(reason, props) {
    if (reason === ERR_CANNOT_CONNECT) {
      this.log.error(
        `Unable to connect to home assistant with url: ${props.url}. Retrying in 5 seconds...`
      );
      await new Promise((resolve) => setTimeout(resolve, 5e3));
      return this.createConnection(props);
    }
    if (reason === ERR_INVALID_AUTH) {
      throw new Error(
        "Authentication failed while connecting to home assistant"
      );
    }
    throw new Error(`Unable to connect to home assistant: ${reason}`);
  }
  async waitForHomeAssistantToBeUpAndRunning(connection) {
    this.log.info(
      "Waiting for Home Assistant to be up and running - the application will be available once a connection to Home Assistant could be established."
    );
    const getState = async () => {
      const s = await getConfig(connection).then((config6) => config6.state);
      this.log.debug(
        `Got an update from Home Assistant. System state is '${s}'.`
      );
      return s;
    };
    let state;
    while (state !== "RUNNING") {
      await new Promise((resolve) => setTimeout(resolve, 5e3));
      state = await getState();
    }
    this.log.info("Home assistant reported to be up and running");
  }
};

// src/services/home-assistant/home-assistant-config.ts
import { getConfig as getConfig2 } from "home-assistant-js-websocket";
var HomeAssistantConfig = class extends Service {
  constructor(client) {
    super("HomeAssistantConfig");
    this.client = client;
  }
  config;
  get unitSystem() {
    return this.config.unit_system;
  }
  async initialize() {
    this.config = await getConfig2(this.client.connection);
  }
};

// src/services/home-assistant/home-assistant-registry.ts
import { createHash } from "node:crypto";
import { getStates } from "home-assistant-js-websocket";
import { fromPairs, keyBy, keys, uniq, values } from "lodash-es";

// src/services/home-assistant/api/get-registry.ts
async function getRegistry(connection) {
  return await connection.sendMessagePromise({
    type: "config/entity_registry/list"
  });
}
async function getDeviceRegistry(connection) {
  return connection.sendMessagePromise({
    type: "config/device_registry/list"
  });
}

// src/services/home-assistant/home-assistant-registry.ts
var HomeAssistantRegistry = class extends Service {
  constructor(client, options) {
    super("HomeAssistantRegistry");
    this.client = client;
    this.options = options;
  }
  autoRefresh;
  _devices = {};
  get devices() {
    return this._devices;
  }
  _entities = {};
  get entities() {
    return this._entities;
  }
  _states = {};
  get states() {
    return this._states;
  }
  async initialize() {
    await this.reload();
  }
  async dispose() {
    this.disableAutoRefresh();
  }
  enableAutoRefresh(onRefresh) {
    this.disableAutoRefresh();
    this.autoRefresh = setInterval(async () => {
      await this.reload();
      onRefresh();
    }, this.options.refreshInterval * 1e3);
  }
  disableAutoRefresh() {
    if (this.autoRefresh != null) {
      clearInterval(this.autoRefresh);
    }
    this.autoRefresh = void 0;
  }
  async reload() {
    const connection = this.client.connection;
    const entityRegistry = await getRegistry(connection);
    entityRegistry.forEach((e) => {
      e.device_id = e.device_id ?? mockDeviceId(e.entity_id);
    });
    const entities = keyBy(entityRegistry, "entity_id");
    const states = keyBy(
      await getStates(connection),
      "entity_id"
    );
    const entityIds = uniq(keys(entities).concat(keys(states)));
    const allEntities = keyBy(
      entityIds.map((id) => entities[id] ?? { entity_id: id, device_id: id }),
      "entity_id"
    );
    const deviceIds = values(allEntities).map(
      (e) => e.device_id ?? e.entity_id
    );
    const realDevices = keyBy(await getDeviceRegistry(connection), "id");
    const missingDeviceIds = uniq(deviceIds.filter((d) => !realDevices[d]));
    const missingDevices = fromPairs(missingDeviceIds.map((d) => [d, { id: d }]));
    this._devices = { ...missingDevices, ...realDevices };
    this._entities = entities;
    this._states = states;
  }
};
function mockDeviceId(entityId) {
  const hash2 = createHash("sha256").update(entityId).digest("hex").substring(0, 29);
  return `e__${hash2}`;
}

// src/services/storage/app-storage.ts
var AppStorage = class extends Service {
  constructor(storageService) {
    super("AppStorage");
    this.storageService = storageService;
  }
  storageManager;
  async initialize() {
    this.storageManager = await this.storageService.open("app");
  }
  async dispose() {
    await this.storageManager.close();
  }
  createContext(context) {
    return this.storageManager.createContext(context);
  }
};

// src/services/storage/migrations/bridge/v1-to-v2.ts
async function migrateBridgeV1ToV2(storage2) {
  const bridgeIds = JSON.parse(await storage2.get("ids", "[]"));
  await storage2.set("ids", bridgeIds);
  for (const bridgeId of bridgeIds) {
    const bridgeValue = await storage2.get(bridgeId);
    if (bridgeValue === void 0) {
      continue;
    }
    const bridge = JSON.parse(bridgeValue);
    bridge.compatibility = void 0;
    await storage2.set(bridgeId, bridge);
  }
  return 2;
}

// src/services/storage/migrations/bridge/v2-to-v3.ts
async function migrateBridgeV2ToV3(storage2) {
  const bridgeIdsValue = await storage2.get("ids", []);
  let bridgeIds;
  if (typeof bridgeIdsValue === "string") {
    bridgeIds = JSON.parse(bridgeIdsValue);
    await storage2.set("ids", bridgeIds);
  } else {
    bridgeIds = bridgeIdsValue;
  }
  for (const bridgeId of bridgeIds) {
    const bridgeValue = await storage2.get(bridgeId);
    if (bridgeValue === void 0) {
      continue;
    }
    let bridge;
    if (typeof bridgeValue === "string") {
      bridge = JSON.parse(bridgeValue);
    } else {
      bridge = bridgeValue;
    }
    await storage2.set(bridgeId, bridge);
  }
  return 3;
}

// src/services/storage/migrations/bridge/v3-to-v4.ts
async function migrateBridgeV3ToV4(storage2) {
  const bridgeIds = await storage2.get("ids", []);
  for (const bridgeId of bridgeIds) {
    const bridgeValue = await storage2.get(bridgeId);
    if (bridgeValue === void 0) {
      continue;
    }
    const bridge = bridgeValue;
    const featureFlags = bridge.featureFlags;
    if (featureFlags) {
      featureFlags.coverDoNotInvertPercentage = featureFlags.mimicHaCoverPercentage ?? false;
      featureFlags.coverSwapOpenClose = featureFlags.mimicHaCoverPercentage ?? false;
      featureFlags.mimicHaCoverPercentage = void 0;
      await storage2.set(bridgeId, bridgeValue);
    }
  }
  return 4;
}

// src/services/storage/migrations/bridge/v4-to-v5.ts
async function migrateBridgeV4ToV5(storage2) {
  const bridgeIds = await storage2.get("ids", []);
  for (const bridgeId of bridgeIds) {
    const bridgeValue = await storage2.get(bridgeId);
    if (bridgeValue === void 0) {
      continue;
    }
    const bridge = bridgeValue;
    const featureFlags = bridge.featureFlags;
    if (featureFlags) {
      featureFlags.coverSwapOpenClose = void 0;
      featureFlags.matterFans = void 0;
      featureFlags.matterSpeakers = void 0;
      featureFlags.useOnOffSensorAsDefaultForBinarySensors = void 0;
      await storage2.set(bridgeId, bridgeValue);
    }
  }
  return 5;
}

// src/services/storage/bridge-storage.ts
var BridgeStorage = class extends Service {
  constructor(appStorage) {
    super("BridgeStorage");
    this.appStorage = appStorage;
  }
  storage;
  _bridges = [];
  async initialize() {
    this.storage = this.appStorage.createContext("bridges");
    await this.migrate();
    const bridgeIds = await this.storage.get("ids", []);
    const bridges = await Promise.all(
      bridgeIds.map(
        async (bridgeId) => this.storage.get(bridgeId)
      )
    );
    this._bridges = bridges.filter((b) => b !== void 0).map((bridge) => bridge);
  }
  get bridges() {
    return this._bridges;
  }
  async add(bridge) {
    const idx = this._bridges.findIndex((b) => b.id === bridge.id);
    if (idx !== -1) {
      this._bridges[idx] = bridge;
    } else {
      this._bridges.push(bridge);
    }
    await this.storage.set(bridge.id, bridge);
    await this.persistIds();
  }
  async remove(bridgeId) {
    const idx = this._bridges.findIndex((b) => b.id === bridgeId);
    if (idx >= 0) {
      this._bridges.splice(idx, 1);
    }
    await this.storage.delete(bridgeId);
    await this.persistIds();
  }
  async persistIds() {
    await this.storage.set(
      "ids",
      this._bridges.map((b) => b.id)
    );
  }
  async migrate() {
    const version = await this.storage.get("version", 1);
    let migratedVersion = version;
    if (version === 1) {
      migratedVersion = await migrateBridgeV1ToV2(this.storage);
    } else if (version === 2) {
      migratedVersion = await migrateBridgeV2ToV3(this.storage);
    } else if (version === 3) {
      migratedVersion = await migrateBridgeV3ToV4(this.storage);
    } else if (version === 4) {
      migratedVersion = await migrateBridgeV4ToV5(this.storage);
    }
    if (migratedVersion !== version) {
      await this.storage.set("version", migratedVersion);
      return this.migrate();
    }
  }
};

// src/matter/endpoints/bridge-server-node.ts
import { ServerNode as ServerNode2 } from "@matter/main/node";

// src/utils/json/create-bridge-server-config.ts
import crypto2 from "node:crypto";
import { AggregatorEndpoint } from "@matter/main/endpoints";
import { ServerNode } from "@matter/main/node";
import { VendorId as VendorId2 } from "@matter/main/types";

// src/utils/trim-to-length.ts
function trimToLength(value, maxLength, suffix) {
  const stringValue = value?.toString();
  if (!stringValue?.trim().length) {
    return void 0;
  }
  if (stringValue.length <= maxLength) {
    return stringValue;
  }
  return stringValue.substring(0, maxLength - suffix.length) + suffix;
}

// src/utils/json/create-bridge-server-config.ts
function createBridgeServerConfig(data) {
  return {
    type: ServerNode.RootEndpoint,
    id: data.id,
    network: {
      port: data.port
    },
    productDescription: {
      name: data.name,
      deviceType: AggregatorEndpoint.deviceType
    },
    basicInformation: {
      uniqueId: data.id,
      nodeLabel: trimToLength(data.name, 32, "..."),
      vendorId: VendorId2(data.basicInformation.vendorId),
      vendorName: data.basicInformation.vendorName,
      productId: data.basicInformation.productId,
      productName: data.basicInformation.productName,
      productLabel: data.basicInformation.productLabel,
      serialNumber: crypto2.createHash("md5").update(`serial-${data.id}`).digest("hex").substring(0, 32),
      hardwareVersion: data.basicInformation.hardwareVersion,
      softwareVersion: data.basicInformation.softwareVersion,
      ...data.countryCode ? { location: data.countryCode } : {}
    }
  };
}

// src/matter/endpoints/bridge-server-node.ts
var BridgeServerNode = class extends ServerNode2 {
  constructor(env, bridgeData, aggregator) {
    const config6 = createBridgeServerConfig(bridgeData);
    super({
      ...config6,
      environment: env,
      parts: [...config6.parts ?? [], aggregator]
    });
  }
  async factoryReset() {
    await this.cancel();
    await this.erase();
  }
};

// src/services/bridges/bridge.ts
var Bridge = class {
  constructor(env, logger, dataProvider, endpointManager) {
    this.dataProvider = dataProvider;
    this.endpointManager = endpointManager;
    this.log = logger.get(`Bridge / ${dataProvider.id}`);
    this.server = new BridgeServerNode(
      env,
      this.dataProvider,
      this.endpointManager.root
    );
  }
  log;
  server;
  status = {
    code: BridgeStatus.Stopped,
    reason: void 0
  };
  get id() {
    return this.dataProvider.id;
  }
  get data() {
    return this.dataProvider.withMetadata(
      this.status,
      this.server,
      this.aggregator.parts.size
    );
  }
  get aggregator() {
    return this.endpointManager.root;
  }
  async initialize() {
    await this.server.construction.ready.then();
    await this.refreshDevices();
  }
  async dispose() {
    await this.stop();
  }
  async refreshDevices() {
    await this.endpointManager.refreshDevices();
  }
  async start() {
    if (this.status.code === BridgeStatus.Running) {
      return;
    }
    try {
      this.status = {
        code: BridgeStatus.Starting,
        reason: "The bridge is starting... Please wait."
      };
      await this.refreshDevices();
      this.endpointManager.startObserving();
      await this.server.start();
      this.status = { code: BridgeStatus.Running };
    } catch (e) {
      const reason = "Failed to start bridge due to error:";
      this.log.error(reason, e);
      await this.stop(BridgeStatus.Failed, `${reason}
${e?.toString()}`);
    }
  }
  async stop(code = BridgeStatus.Stopped, reason = "Manually stopped") {
    this.endpointManager.stopObserving();
    await this.server.cancel();
    this.status = { code, reason };
  }
  async update(update) {
    try {
      this.dataProvider.update(update);
      await this.refreshDevices();
    } catch (e) {
      const reason = "Failed to update bridge due to error:";
      this.log.error(reason, e);
      await this.stop(BridgeStatus.Failed, `${reason}
${e?.toString()}`);
    }
  }
  async factoryReset() {
    if (this.status.code !== BridgeStatus.Running) {
      return;
    }
    await this.server.factoryReset();
    this.status = { code: BridgeStatus.Stopped };
    await this.start();
  }
  async delete() {
    await this.server.delete();
  }
};

// src/services/bridges/bridge-data-provider.ts
import { values as values2 } from "lodash-es";
var BridgeDataProvider = class extends Service {
  data;
  constructor(initial) {
    super("BridgeDataProvider");
    this.data = Object.assign({}, initial);
  }
  /************************************************
   * BridgeData interface
   ************************************************/
  get id() {
    return this.data.id;
  }
  get basicInformation() {
    return this.data.basicInformation;
  }
  get name() {
    return this.data.name;
  }
  get port() {
    return this.data.port;
  }
  get filter() {
    return this.data.filter;
  }
  get featureFlags() {
    return this.data.featureFlags;
  }
  get countryCode() {
    return this.data.countryCode;
  }
  /************************************************
   * Functions
   ************************************************/
  update(data) {
    if (this.id !== data.id) {
      throw new Error("ID of update request does not match bridge data id.");
    }
    Object.assign(this.data, data);
  }
  /**
   * @deprecated
   */
  withMetadata(status, serverNode, deviceCount) {
    const commissioning = serverNode.state.commissioning;
    return {
      id: this.id,
      name: this.name,
      filter: this.filter,
      port: this.port,
      featureFlags: this.featureFlags,
      basicInformation: this.basicInformation,
      countryCode: this.countryCode,
      status: status.code,
      statusReason: status.reason,
      commissioning: commissioning ? {
        isCommissioned: commissioning.commissioned,
        passcode: commissioning.passcode,
        discriminator: commissioning.discriminator,
        manualPairingCode: commissioning.pairingCodes.manualPairingCode,
        qrPairingCode: commissioning.pairingCodes.qrPairingCode,
        fabrics: values2(commissioning.fabrics).map((fabric) => ({
          fabricIndex: fabric.fabricIndex,
          fabricId: Number(fabric.fabricId),
          nodeId: Number(fabric.nodeId),
          rootNodeId: Number(fabric.rootNodeId),
          rootVendorId: fabric.rootVendorId,
          label: fabric.label
        }))
      } : void 0,
      deviceCount
    };
  }
};

// src/matter/endpoints/aggregator-endpoint.ts
import { Endpoint } from "@matter/main";
import { AggregatorEndpoint as AggregatorEndpointType } from "@matter/main/endpoints";
var AggregatorEndpoint2 = class extends Endpoint {
  constructor(id) {
    super(AggregatorEndpointType, { id });
  }
};

// src/matter/endpoints/legacy/legacy-endpoint.ts
import {
  DestroyedDependencyError,
  TransactionDestroyedError
} from "@matter/general";
import debounce2 from "debounce";

// src/matter/behaviors/home-assistant-entity-behavior.ts
import { Behavior, EventEmitter } from "@matter/main";

// src/utils/async-observable.ts
import { AsyncObservable as Base } from "@matter/main";
var AsyncObservable = () => Base();

// src/matter/behaviors/home-assistant-entity-behavior.ts
var HomeAssistantEntityBehavior = class extends Behavior {
  static id = ClusterId.homeAssistantEntity;
  get entityId() {
    return this.entity.entity_id;
  }
  get entity() {
    return this.state.entity;
  }
  get onChange() {
    return this.events.entity$Changed;
  }
  get isAvailable() {
    return this.entity.state.state !== "unavailable" && this.entity.state.state !== "unknown";
  }
  callAction(action) {
    const actions = this.env.get(HomeAssistantActions);
    actions.call(action, this.entityId);
  }
};
((HomeAssistantEntityBehavior2) => {
  class State {
    entity;
  }
  HomeAssistantEntityBehavior2.State = State;
  class Events extends EventEmitter {
    entity$Changed = AsyncObservable();
  }
  HomeAssistantEntityBehavior2.Events = Events;
})(HomeAssistantEntityBehavior || (HomeAssistantEntityBehavior = {}));

// src/matter/endpoints/entity-endpoint.ts
import { Endpoint as Endpoint2 } from "@matter/main";
var EntityEndpoint = class extends Endpoint2 {
  constructor(type, entityId) {
    super(type, { id: createEndpointId(entityId) });
    this.entityId = entityId;
  }
};
function createEndpointId(entityId) {
  return entityId.replace(/\./g, "_");
}

// src/matter/endpoints/legacy/automation/index.ts
import { OnOffPlugInUnitDevice } from "@matter/main/devices";

// src/matter/behaviors/basic-information-server.ts
import crypto3 from "node:crypto";
import { VendorId as VendorId3 } from "@matter/main";
import { BridgedDeviceBasicInformationServer as Base2 } from "@matter/main/behaviors";

// src/utils/apply-patch-state.ts
function applyPatchState(state, patch) {
  return applyPatch(state, patch);
}
function applyPatch(state, patch) {
  const actualPatch = {};
  for (const key in patch) {
    if (Object.hasOwn(patch, key)) {
      const patchValue = patch[key];
      if (patchValue !== void 0) {
        const stateValue = state[key];
        if (!deepEqual(stateValue, patchValue)) {
          actualPatch[key] = patchValue;
        }
      }
    }
  }
  try {
    for (const key in actualPatch) {
      if (Object.hasOwn(actualPatch, key)) {
        state[key] = actualPatch[key];
      }
    }
  } catch (e) {
    throw new Error(
      `Failed to patch the following properties: ${JSON.stringify(actualPatch, null, 2)}`,
      { cause: e }
    );
  }
  return actualPatch;
}
function deepEqual(a, b) {
  if (a == null || b == null) {
    return a === b;
  }
  if (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b)) {
    return false;
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((vA, idx) => deepEqual(vA, b[idx]));
  }
  if (typeof a === "object" && typeof b === "object") {
    const keys3 = Object.keys({ ...a, ...b });
    return keys3.every((key) => deepEqual(a[key], b[key]));
  }
  return a === b;
}

// src/matter/behaviors/basic-information-server.ts
var BasicInformationServer = class extends Base2 {
  async initialize() {
    await super.initialize();
    const homeAssistant = await this.agent.load(HomeAssistantEntityBehavior);
    this.update(homeAssistant.entity);
    this.reactTo(homeAssistant.onChange, this.update);
  }
  update(entity) {
    const { basicInformation } = this.env.get(BridgeDataProvider);
    const device = entity.deviceRegistry;
    applyPatchState(this.state, {
      vendorId: VendorId3(basicInformation.vendorId),
      vendorName: ellipse(32, device?.manufacturer) ?? hash(32, basicInformation.vendorName),
      productName: ellipse(32, device?.model_id) ?? ellipse(32, device?.model) ?? hash(32, basicInformation.productName),
      productLabel: ellipse(64, device?.model) ?? hash(64, basicInformation.productLabel),
      hardwareVersion: basicInformation.hardwareVersion,
      softwareVersion: basicInformation.softwareVersion,
      hardwareVersionString: ellipse(64, device?.hw_version),
      softwareVersionString: ellipse(64, device?.sw_version),
      nodeLabel: ellipse(32, entity.state?.attributes?.friendly_name) ?? ellipse(32, entity.entity_id),
      reachable: entity.state?.state != null && entity.state.state !== "unavailable",
      // The device serial number is available in `device?.serial_number`, but
      // we're keeping it as the entity ID for now to avoid breaking existing
      // deployments.
      serialNumber: hash(32, entity.entity_id)
    });
  }
};
function ellipse(maxLength, value) {
  return trimToLength(value, maxLength, "...");
}
function hash(maxLength, value) {
  const hashLength = 4;
  const suffix = crypto3.createHash("md5").update(value ?? "").digest("hex").substring(0, hashLength);
  return trimToLength(value, maxLength, suffix);
}

// src/matter/behaviors/identify-server.ts
import { IdentifyServer as Base3 } from "@matter/main/behaviors";
var IdentifyServer = class extends Base3 {
};

// src/matter/behaviors/on-off-server.ts
import { OnOffServer as Base4 } from "@matter/main/behaviors";
var FeaturedBase = Base4.with("Lighting");
var OnOffServerBase = class extends FeaturedBase {
  async initialize() {
    super.initialize();
    const homeAssistant = await this.agent.load(HomeAssistantEntityBehavior);
    this.update(homeAssistant.entity);
    this.reactTo(homeAssistant.onChange, this.update);
  }
  update({ state }) {
    applyPatchState(this.state, {
      onOff: this.isOn(state)
    });
  }
  isOn(entity) {
    return this.state.config?.isOn?.(entity, this.agent) ?? (this.agent.get(HomeAssistantEntityBehavior).isAvailable && entity.state !== "off");
  }
  on() {
    const { turnOn } = this.state.config;
    if (turnOn === null) {
      setTimeout(this.callback(this.autoReset), 1e3);
      return;
    }
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    homeAssistant.callAction(
      turnOn?.(void 0, this.agent) ?? { action: "homeassistant.turn_on" }
    );
  }
  off() {
    const { turnOff } = this.state.config;
    if (turnOff === null) {
      setTimeout(this.callback(this.autoReset), 1e3);
      return;
    }
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    homeAssistant.callAction(
      turnOff?.(void 0, this.agent) ?? { action: "homeassistant.turn_off" }
    );
  }
  autoReset() {
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    this.update(homeAssistant.entity);
  }
};
((OnOffServerBase2) => {
  class State extends FeaturedBase.State {
    config;
  }
  OnOffServerBase2.State = State;
})(OnOffServerBase || (OnOffServerBase = {}));
function OnOffServer(config6 = {}) {
  return OnOffServerBase.set({ config: config6 });
}

// src/matter/endpoints/legacy/automation/index.ts
var AutomationOnOffServer = OnOffServer({
  isOn: () => false,
  turnOn: () => ({
    action: "automation.trigger"
  }),
  turnOff: null
}).with("Lighting");
var AutomationDeviceType = OnOffPlugInUnitDevice.with(
  BasicInformationServer,
  IdentifyServer,
  HomeAssistantEntityBehavior,
  AutomationOnOffServer
);
function AutomationDevice(homeAssistantEntity) {
  return AutomationDeviceType.set({ homeAssistantEntity });
}

// src/matter/endpoints/legacy/binary-sensor/contact-sensor.ts
import { ContactSensorDevice } from "@matter/main/devices";

// src/matter/behaviors/boolean-state-server.ts
import { BooleanStateServer as Base5 } from "@matter/main/behaviors/boolean-state";
var BooleanStateServerBase = class extends Base5 {
  async initialize() {
    await super.initialize();
    const homeAssistant = await this.agent.load(HomeAssistantEntityBehavior);
    this.update(homeAssistant.entity);
    this.reactTo(homeAssistant.onChange, this.update);
  }
  update(entity) {
    const newState = this.getStateValue(entity.state);
    applyPatchState(this.state, { stateValue: newState });
  }
  getStateValue(entity) {
    const inverted = this.state.config?.inverted;
    const isOn = this.agent.get(HomeAssistantEntityBehavior).isAvailable && entity.state !== "off";
    return inverted ? !isOn : isOn;
  }
};
((BooleanStateServerBase2) => {
  class State extends Base5.State {
    config;
  }
  BooleanStateServerBase2.State = State;
})(BooleanStateServerBase || (BooleanStateServerBase = {}));
function BooleanStateServer(config6) {
  return BooleanStateServerBase.set({ config: config6 });
}

// src/matter/endpoints/legacy/binary-sensor/contact-sensor.ts
var ContactSensorType = ContactSensorDevice.with(
  BasicInformationServer,
  IdentifyServer,
  HomeAssistantEntityBehavior,
  BooleanStateServer({ inverted: true })
);

// src/matter/endpoints/legacy/binary-sensor/occupancy-sensor.ts
import { OccupancySensorDevice } from "@matter/main/devices";

// src/matter/behaviors/occupancy-sensing-server.ts
import { OccupancySensingServer as Base6 } from "@matter/main/behaviors";
import { OccupancySensing } from "@matter/main/clusters";
var OccupancySensingServer = class extends Base6 {
  async initialize() {
    await super.initialize();
    const homeAssistant = await this.agent.load(HomeAssistantEntityBehavior);
    this.update(homeAssistant.entity);
    this.reactTo(homeAssistant.onChange, this.update);
  }
  update({ state }) {
    applyPatchState(this.state, {
      occupancy: { occupied: this.isOccupied(state) },
      occupancySensorType: OccupancySensing.OccupancySensorType.PhysicalContact,
      occupancySensorTypeBitmap: {
        pir: false,
        physicalContact: true,
        ultrasonic: false
      }
    });
  }
  isOccupied(state) {
    return this.agent.get(HomeAssistantEntityBehavior).isAvailable && state.state !== "off";
  }
};

// src/matter/endpoints/legacy/binary-sensor/occupancy-sensor.ts
var OccupancySensorType = OccupancySensorDevice.with(
  BasicInformationServer,
  IdentifyServer,
  HomeAssistantEntityBehavior,
  OccupancySensingServer
);

// src/matter/endpoints/legacy/binary-sensor/on-off-sensor.ts
import { OnOffSensorDevice } from "@matter/main/devices";
var OnOffSensorServer = OnOffServer({
  turnOn: null,
  turnOff: null
}).with();
var OnOffSensorType = OnOffSensorDevice.with(
  BasicInformationServer,
  IdentifyServer,
  HomeAssistantEntityBehavior,
  OnOffSensorServer
);

// src/matter/endpoints/legacy/binary-sensor/water-leak-detector.ts
import { WaterLeakDetectorDevice } from "@matter/main/devices";
var WaterLeakDetectorType = WaterLeakDetectorDevice.with(
  BasicInformationServer,
  IdentifyServer,
  HomeAssistantEntityBehavior,
  BooleanStateServer()
);

// src/matter/endpoints/legacy/binary-sensor/index.ts
var deviceClasses = {
  [BinarySensorDeviceClass.Occupancy]: OccupancySensorType,
  [BinarySensorDeviceClass.Motion]: OccupancySensorType,
  [BinarySensorDeviceClass.Moving]: OccupancySensorType,
  [BinarySensorDeviceClass.Presence]: OccupancySensorType,
  [BinarySensorDeviceClass.Door]: ContactSensorType,
  [BinarySensorDeviceClass.Window]: ContactSensorType,
  [BinarySensorDeviceClass.GarageDoor]: ContactSensorType,
  [BinarySensorDeviceClass.Lock]: ContactSensorType,
  [BinarySensorDeviceClass.Moisture]: WaterLeakDetectorType
};
function BinarySensorDevice(homeAssistantEntity) {
  const defaultDeviceType = OnOffSensorType;
  const attributes4 = homeAssistantEntity.entity.state.attributes;
  const deviceClass = attributes4.device_class;
  const type = deviceClass && deviceClasses[deviceClass] ? deviceClasses[deviceClass] : defaultDeviceType;
  return type.set({ homeAssistantEntity });
}

// src/matter/endpoints/legacy/button/index.ts
import { OnOffPlugInUnitDevice as OnOffPlugInUnitDevice2 } from "@matter/main/devices";
var ButtonOnOffServer = OnOffServer({
  turnOn: () => ({
    action: "button.press"
  }),
  turnOff: null
}).with("Lighting");
var ButtonEndpointType = OnOffPlugInUnitDevice2.with(
  BasicInformationServer,
  IdentifyServer,
  HomeAssistantEntityBehavior,
  ButtonOnOffServer
);
function ButtonDevice(homeAssistantEntity) {
  return ButtonEndpointType.set({ homeAssistantEntity });
}

// src/matter/endpoints/legacy/climate/index.ts
import { ThermostatDevice } from "@matter/main/devices";

// src/utils/errors/invalid-device-error.ts
var InvalidDeviceError = class extends Error {
  constructor(reason) {
    super(`Invalid device detected. Reason: ${reason}`);
  }
};

// src/utils/test-bit.ts
function testBit(value, bitValue) {
  return !!(value & bitValue);
}

// src/matter/behaviors/humidity-measurement-server.ts
import { RelativeHumidityMeasurementServer as Base7 } from "@matter/main/behaviors";
var HumidityMeasurementServerBase = class extends Base7 {
  async initialize() {
    super.initialize();
    const homeAssistant = await this.agent.load(HomeAssistantEntityBehavior);
    this.update(homeAssistant.entity);
    this.reactTo(homeAssistant.onChange, this.update);
  }
  update(entity) {
    const humidity = this.getHumidity(this.state.config, entity.state);
    applyPatchState(this.state, { measuredValue: humidity });
  }
  getHumidity(config6, entity) {
    const humidity = config6.getValue(entity, this.agent);
    if (humidity == null) {
      return null;
    }
    return humidity * 100;
  }
};
((HumidityMeasurementServerBase2) => {
  class State extends Base7.State {
    config;
  }
  HumidityMeasurementServerBase2.State = State;
})(HumidityMeasurementServerBase || (HumidityMeasurementServerBase = {}));
function HumidityMeasurementServer(config6) {
  return HumidityMeasurementServerBase.set({ config: config6 });
}

// src/matter/endpoints/legacy/climate/behaviors/climate-humidity-measurement-server.ts
var humidityConfig = {
  getValue(entity) {
    const attributes4 = entity.attributes;
    const humidity = attributes4.current_humidity;
    if (humidity == null || Number.isNaN(+humidity)) {
      return null;
    }
    return +humidity;
  }
};
var ClimateHumidityMeasurementServer = HumidityMeasurementServer(humidityConfig);

// src/matter/endpoints/legacy/climate/behaviors/climate-on-off-server.ts
var ClimateOnOffServer = OnOffServer({
  turnOn: () => ({ action: "climate.turn_on" }),
  turnOff: () => ({ action: "climate.turn_off" })
}).with("Lighting");

// src/matter/endpoints/legacy/climate/behaviors/climate-thermostat-server.ts
import { Thermostat as Thermostat2 } from "@matter/main/clusters";

// src/utils/converters/temperature.ts
function convertTemperatureToCelsius(value, sourceUnit) {
  switch (sourceUnit) {
    case "\xB0F":
    case "F":
      return (value - 32) * (5 / 9);
    case "\xB0K":
    case "K":
      return value - 273.15;
    default:
      return value;
  }
}
function convertTemperatureFromCelsius(celsius, targetUnit) {
  switch (targetUnit) {
    case "\xB0F":
    case "F":
      return celsius * (9 / 5) + 32;
    case "K":
    case "\xB0K":
      return celsius + 273.15;
    default:
      return celsius;
  }
}
function convertTemperature(value, sourceUnit, targetUnit) {
  let result;
  if (sourceUnit.replace("\xB0", "") === targetUnit.replace("\xB0", "")) {
    result = value;
  } else {
    const celsius = convertTemperatureToCelsius(value, sourceUnit);
    result = convertTemperatureFromCelsius(celsius, targetUnit);
  }
  return result;
}
var Temperature = class _Temperature {
  constructor(value, unit) {
    this.value = value;
    this.unit = unit;
  }
  static withUnit(value, unit) {
    if (Number.isNaN(value)) {
      return void 0;
    }
    return new _Temperature(value, unit);
  }
  static celsius(value) {
    return _Temperature.withUnit(value, "\xB0C");
  }
  celsius(matter) {
    const celsius = convertTemperature(this.value, this.unit, "\xB0C");
    if (matter) {
      return Math.round(celsius * 100);
    }
    return celsius;
  }
  static kelvin(value) {
    return _Temperature.withUnit(value, "K");
  }
  kelvin() {
    return convertTemperature(this.value, this.unit, "K");
  }
  static fahrenheit(value) {
    return _Temperature.withUnit(value, "\xB0F");
  }
  fahrenheit() {
    return convertTemperature(this.value, this.unit, "\xB0F");
  }
  toUnit(unit) {
    return convertTemperature(this.value, this.unit, unit);
  }
  plus(amount, unit) {
    const convertedAmount = convertTemperature(amount, unit, this.unit);
    return new _Temperature(this.value + convertedAmount, this.unit);
  }
  equals(other) {
    if (!other) {
      return false;
    }
    const otherValue = convertTemperature(other.value, other.unit, this.unit);
    return this.value === otherValue;
  }
};

// src/matter/behaviors/thermostat-server.ts
import { ThermostatServer as Base8 } from "@matter/main/behaviors";
import { Thermostat } from "@matter/main/clusters";

// src/utils/transaction-is-offline.ts
import { hasLocalActor } from "@matter/main/protocol";
function transactionIsOffline(context) {
  return !context || hasLocalActor(context);
}

// src/matter/behaviors/thermostat-server.ts
var SystemMode = Thermostat.SystemMode;
var RunningMode = Thermostat.ThermostatRunningMode;
var FeaturedBase2 = Base8.with("Heating", "Cooling", "AutoMode");
var ThermostatServerBase = class extends FeaturedBase2 {
  async initialize() {
    this.state.controlSequenceOfOperation = this.features.cooling && this.features.heating ? Thermostat.ControlSequenceOfOperation.CoolingAndHeating : this.features.cooling ? Thermostat.ControlSequenceOfOperation.CoolingOnly : Thermostat.ControlSequenceOfOperation.HeatingOnly;
    await super.initialize();
    const homeAssistant = await this.agent.load(HomeAssistantEntityBehavior);
    this.update(homeAssistant.entity);
    this.reactTo(this.events.systemMode$Changed, this.systemModeChanged);
    if (this.features.cooling) {
      this.reactTo(
        this.events.occupiedCoolingSetpoint$Changed,
        this.coolingSetpointChanged
      );
    }
    if (this.features.heating) {
      this.reactTo(
        this.events.occupiedHeatingSetpoint$Changed,
        this.heatingSetpointChanged
      );
    }
    this.reactTo(homeAssistant.onChange, this.update);
  }
  update(entity) {
    const config6 = this.state.config;
    const minSetpointLimit = config6.getMinTemperature(entity.state, this.agent)?.celsius(true);
    const maxSetpointLimit = config6.getMaxTemperature(entity.state, this.agent)?.celsius(true);
    const localTemperature = config6.getCurrentTemperature(entity.state, this.agent)?.celsius(true);
    const targetHeatingTemperature = config6.getTargetHeatingTemperature(entity.state, this.agent)?.celsius(true) ?? this.state.occupiedHeatingSetpoint;
    const targetCoolingTemperature = config6.getTargetHeatingTemperature(entity.state, this.agent)?.celsius(true) ?? this.state.occupiedCoolingSetpoint;
    const systemMode = this.getSystemMode(entity);
    const runningMode = config6.getRunningMode(entity.state, this.agent);
    applyPatchState(this.state, {
      localTemperature,
      systemMode,
      thermostatRunningState: this.getRunningState(systemMode, runningMode),
      ...this.features.heating ? {
        occupiedHeatingSetpoint: targetHeatingTemperature,
        minHeatSetpointLimit: minSetpointLimit,
        maxHeatSetpointLimit: maxSetpointLimit,
        absMinHeatSetpointLimit: minSetpointLimit,
        absMaxHeatSetpointLimit: maxSetpointLimit
      } : {},
      ...this.features.cooling ? {
        occupiedCoolingSetpoint: targetCoolingTemperature,
        minCoolSetpointLimit: minSetpointLimit,
        maxCoolSetpointLimit: maxSetpointLimit,
        absMinCoolSetpointLimit: minSetpointLimit,
        absMaxCoolSetpointLimit: maxSetpointLimit
      } : {},
      ...this.features.autoMode ? {
        minSetpointDeadBand: 0,
        thermostatRunningMode: runningMode
      } : {}
    });
  }
  setpointRaiseLower(request) {
    const config6 = this.state.config;
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    const state = homeAssistant.entity.state;
    let cool = config6.getTargetCoolingTemperature(state, this.agent);
    let heat = config6.getTargetHeatingTemperature(state, this.agent);
    if (!heat && !cool) {
      return;
    }
    heat = heat ?? cool;
    cool = cool ?? heat;
    const adjustedCool = request.mode !== Thermostat.SetpointRaiseLowerMode.Heat ? cool.plus(request.amount / 1e3, "\xB0C") : cool;
    const adjustedHeat = request.mode !== Thermostat.SetpointRaiseLowerMode.Cool ? heat.plus(request.amount / 1e3, "\xB0C") : heat;
    this.setTemperature(adjustedHeat, adjustedCool, request.mode);
  }
  heatingSetpointChanged(value, _oldValue, context) {
    if (transactionIsOffline(context)) {
      return;
    }
    const next = Temperature.celsius(value / 100);
    if (!next) {
      return;
    }
    this.setTemperature(
      next,
      Temperature.celsius(this.state.occupiedCoolingSetpoint / 100),
      Thermostat.SetpointRaiseLowerMode.Heat
    );
  }
  coolingSetpointChanged(value, _oldValue, context) {
    if (transactionIsOffline(context)) {
      return;
    }
    const next = Temperature.celsius(value / 100);
    if (!next) {
      return;
    }
    this.setTemperature(
      Temperature.celsius(this.state.occupiedHeatingSetpoint / 100),
      next,
      Thermostat.SetpointRaiseLowerMode.Cool
    );
  }
  setTemperature(low, high, mode) {
    const config6 = this.state.config;
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    const supportsTemperatureRange = config6.supportsTemperatureRange(
      homeAssistant.entity.state,
      this.agent
    );
    let action;
    if (supportsTemperatureRange) {
      action = config6.setTargetTemperatureRange({ low, high }, this.agent);
    } else {
      const both = mode === Thermostat.SetpointRaiseLowerMode.Heat ? low : high;
      action = config6.setTargetTemperature(both, this.agent);
    }
    homeAssistant.callAction(action);
  }
  systemModeChanged(systemMode, _oldValue, context) {
    if (transactionIsOffline(context)) {
      return;
    }
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    homeAssistant.callAction(
      this.state.config.setSystemMode(systemMode, this.agent)
    );
  }
  getSystemMode(entity) {
    let systemMode = this.state.config.getSystemMode(entity.state, this.agent);
    if (systemMode === Thermostat.SystemMode.Auto) {
      systemMode = this.features.autoMode ? SystemMode.Auto : this.features.heating ? SystemMode.Heat : this.features.cooling ? SystemMode.Cool : SystemMode.Sleep;
    }
    return systemMode;
  }
  getRunningState(systemMode, runningMode) {
    const allOff = {
      cool: false,
      fan: false,
      heat: false,
      heatStage2: false,
      coolStage2: false,
      fanStage2: false,
      fanStage3: false
    };
    const heat = { ...allOff, heat: true };
    const cool = { ...allOff, cool: true };
    const dry = { ...allOff, heat: true, fan: true };
    const fanOnly = { ...allOff, fan: true };
    switch (systemMode) {
      case SystemMode.Heat:
      case SystemMode.EmergencyHeat:
        return heat;
      case SystemMode.Cool:
      case SystemMode.Precooling:
        return cool;
      case SystemMode.Dry:
        return dry;
      case SystemMode.FanOnly:
        return fanOnly;
      case SystemMode.Off:
      case SystemMode.Sleep:
        return allOff;
      case SystemMode.Auto:
        switch (runningMode) {
          case RunningMode.Heat:
            return heat;
          case RunningMode.Cool:
            return cool;
          case RunningMode.Off:
            return allOff;
        }
    }
  }
};
((ThermostatServerBase2) => {
  class State extends FeaturedBase2.State {
    config;
  }
  ThermostatServerBase2.State = State;
})(ThermostatServerBase || (ThermostatServerBase = {}));
function ThermostatServer(config6) {
  return ThermostatServerBase.set({ config: config6 });
}

// src/matter/endpoints/legacy/climate/behaviors/climate-thermostat-server.ts
var getUnit = (agent) => agent.env.get(HomeAssistantConfig).unitSystem.temperature;
var attributes = (entity) => entity.attributes;
var getTemp = (agent, entity, attributeName) => {
  const temperature = attributes(entity)[attributeName];
  const unit = getUnit(agent);
  if (temperature != null) {
    return Temperature.withUnit(+temperature, unit);
  }
};
var systemModeToHvacMode = {
  [Thermostat2.SystemMode.Auto]: ClimateHvacMode.heat_cool,
  [Thermostat2.SystemMode.Precooling]: ClimateHvacMode.cool,
  [Thermostat2.SystemMode.Cool]: ClimateHvacMode.cool,
  [Thermostat2.SystemMode.Heat]: ClimateHvacMode.heat,
  [Thermostat2.SystemMode.EmergencyHeat]: ClimateHvacMode.heat,
  [Thermostat2.SystemMode.FanOnly]: ClimateHvacMode.fan_only,
  [Thermostat2.SystemMode.Dry]: ClimateHvacMode.dry,
  [Thermostat2.SystemMode.Sleep]: ClimateHvacMode.off,
  [Thermostat2.SystemMode.Off]: ClimateHvacMode.off
};
var hvacActionToRunningMode = {
  [ClimateHvacAction.preheating]: Thermostat2.ThermostatRunningMode.Heat,
  [ClimateHvacAction.defrosting]: Thermostat2.ThermostatRunningMode.Heat,
  [ClimateHvacAction.heating]: Thermostat2.ThermostatRunningMode.Heat,
  [ClimateHvacAction.drying]: Thermostat2.ThermostatRunningMode.Heat,
  [ClimateHvacAction.cooling]: Thermostat2.ThermostatRunningMode.Cool,
  [ClimateHvacAction.fan]: Thermostat2.ThermostatRunningMode.Off,
  [ClimateHvacAction.idle]: Thermostat2.ThermostatRunningMode.Off,
  [ClimateHvacAction.off]: Thermostat2.ThermostatRunningMode.Off
};
var hvacModeToSystemMode = {
  [ClimateHvacMode.heat]: Thermostat2.SystemMode.Heat,
  [ClimateHvacMode.cool]: Thermostat2.SystemMode.Cool,
  [ClimateHvacMode.auto]: Thermostat2.SystemMode.Auto,
  [ClimateHvacMode.heat_cool]: Thermostat2.SystemMode.Auto,
  [ClimateHvacMode.dry]: Thermostat2.SystemMode.Dry,
  [ClimateHvacMode.fan_only]: Thermostat2.SystemMode.FanOnly,
  [ClimateHvacMode.off]: Thermostat2.SystemMode.Off
};
var config = {
  supportsTemperatureRange: (entity) => testBit(
    entity.attributes.supported_features ?? 0,
    ClimateDeviceFeature.TARGET_TEMPERATURE_RANGE
  ),
  getMinTemperature: (entity, agent) => getTemp(agent, entity, "min_temp"),
  getMaxTemperature: (entity, agent) => getTemp(agent, entity, "max_temp"),
  getCurrentTemperature: (entity, agent) => getTemp(agent, entity, "current_temperature"),
  getTargetHeatingTemperature: (entity, agent) => getTemp(agent, entity, "target_temp_low") ?? getTemp(agent, entity, "target_temperature") ?? getTemp(agent, entity, "temperature"),
  getTargetCoolingTemperature: (entity, agent) => getTemp(agent, entity, "target_temp_high") ?? getTemp(agent, entity, "target_temperature") ?? getTemp(agent, entity, "temperature"),
  getSystemMode: (entity) => hvacModeToSystemMode[entity.state] ?? Thermostat2.SystemMode.Off,
  getRunningMode: (entity) => {
    const action = attributes(entity).hvac_action;
    if (!action) {
      return Thermostat2.ThermostatRunningMode.Off;
    }
    return hvacActionToRunningMode[action] ?? Thermostat2.ThermostatRunningMode.Off;
  },
  setSystemMode: (systemMode) => ({
    action: "climate.set_hvac_mode",
    data: {
      hvac_mode: systemModeToHvacMode[systemMode] ?? ClimateHvacMode.off
    }
  }),
  setTargetTemperature: (value, agent) => ({
    action: "climate.set_temperature",
    data: {
      temperature: value.toUnit(getUnit(agent))
    }
  }),
  setTargetTemperatureRange: ({ low, high }, agent) => ({
    action: "climate.set_temperature",
    data: {
      target_temp_low: low.toUnit(getUnit(agent)),
      target_temp_high: high.toUnit(getUnit(agent))
    }
  })
};
var ClimateThermostatServer = ThermostatServer(config);

// src/matter/endpoints/legacy/climate/index.ts
function thermostatFeatures(supportsCooling, supportsHeating) {
  const features = /* @__PURE__ */ new Set();
  if (supportsCooling) {
    features.add("Cooling");
  }
  if (supportsHeating) {
    features.add("Heating");
  }
  if (supportsHeating && supportsCooling) {
    features.add("AutoMode");
  }
  return features;
}
var ClimateDeviceType = (supportsCooling, supportsHeating, supportsOnOff, supportsHumidity) => {
  const features = thermostatFeatures(supportsCooling, supportsHeating);
  if (features.size === 0) {
    throw new InvalidDeviceError(
      'Climates have to support either "heating" or "cooling". Just "auto" is not enough.'
    );
  }
  const additionalClusters = [];
  if (supportsOnOff) {
    additionalClusters.push(ClimateOnOffServer);
  }
  if (supportsHumidity) {
    additionalClusters.push(ClimateHumidityMeasurementServer);
  }
  return ThermostatDevice.with(
    BasicInformationServer,
    IdentifyServer,
    HomeAssistantEntityBehavior,
    ClimateThermostatServer.with(...features),
    ...additionalClusters
  );
};
var coolingModes = [
  ClimateHvacMode.heat_cool,
  ClimateHvacMode.cool
];
var heatingModes = [
  ClimateHvacMode.heat_cool,
  ClimateHvacMode.heat
];
function ClimateDevice(homeAssistantEntity) {
  const attributes4 = homeAssistantEntity.entity.state.attributes;
  const supportedFeatures = attributes4.supported_features ?? 0;
  const supportsCooling = coolingModes.some(
    (mode) => attributes4.hvac_modes.includes(mode)
  );
  const supportsHeating = heatingModes.some(
    (mode) => attributes4.hvac_modes.includes(mode)
  );
  const supportsHumidity = testBit(
    supportedFeatures,
    ClimateDeviceFeature.TARGET_HUMIDITY
  );
  const supportsOnOff = testBit(supportedFeatures, ClimateDeviceFeature.TURN_ON) && testBit(supportedFeatures, ClimateDeviceFeature.TURN_OFF);
  return ClimateDeviceType(
    supportsCooling,
    supportsHeating,
    supportsOnOff,
    supportsHumidity
  ).set({ homeAssistantEntity });
}

// src/matter/endpoints/legacy/cover/index.ts
import { WindowCoveringDevice } from "@matter/main/devices";

// src/matter/endpoints/legacy/cover/behaviors/cover-window-covering-server.ts
import { WindowCovering as WindowCovering2 } from "@matter/main/clusters";

// src/matter/behaviors/window-covering-server.ts
import {
  WindowCoveringServer as Base9,
  MovementDirection,
  MovementType
} from "@matter/main/behaviors";
import { WindowCovering } from "@matter/main/clusters";
var FeaturedBase3 = Base9.with(
  "Lift",
  "PositionAwareLift",
  "Tilt",
  "PositionAwareTilt",
  "AbsolutePosition"
);
var WindowCoveringServerBase = class extends FeaturedBase3 {
  async initialize() {
    await super.initialize();
    const homeAssistant = await this.agent.load(HomeAssistantEntityBehavior);
    this.update(homeAssistant.entity);
    this.reactTo(homeAssistant.onChange, this.update);
  }
  update(entity) {
    const config6 = this.state.config;
    const state = entity.state;
    const movementStatus = config6.getMovementStatus(state, this.agent);
    const normalize = (value) => {
      if (value == null) {
        return value;
      }
      return Math.min(100, Math.abs(value));
    };
    const currentLift = normalize(
      config6.getCurrentLiftPosition(state, this.agent)
    );
    const currentLift100ths = currentLift != null ? currentLift * 100 : null;
    const currentTilt = normalize(
      config6.getCurrentTiltPosition(state, this.agent)
    );
    const currentTilt100ths = currentTilt != null ? currentTilt * 100 : null;
    applyPatchState(this.state, {
      type: this.features.lift && this.features.tilt ? WindowCovering.WindowCoveringType.TiltBlindLift : this.features.tilt ? WindowCovering.WindowCoveringType.TiltBlindTiltOnly : WindowCovering.WindowCoveringType.Rollershade,
      endProductType: this.features.lift && this.features.tilt ? WindowCovering.EndProductType.SheerShade : this.features.tilt ? WindowCovering.EndProductType.TiltOnlyInteriorBlind : WindowCovering.EndProductType.RollerShade,
      operationalStatus: {
        global: movementStatus,
        ...this.features.lift ? { lift: movementStatus } : {},
        ...this.features.tilt ? { tilt: movementStatus } : {}
      },
      ...this.features.absolutePosition && this.features.lift ? {
        installedOpenLimitLift: 0,
        installedClosedLimitLift: 1e4,
        currentPositionLift: currentLift100ths
      } : {},
      ...this.features.absolutePosition && this.features.tilt ? {
        installedOpenLimitTilt: 0,
        installedClosedLimitTilt: 1e4,
        currentPositionTilt: currentTilt100ths
      } : {},
      ...this.features.positionAwareLift ? {
        currentPositionLiftPercentage: currentLift,
        currentPositionLiftPercent100ths: currentLift100ths,
        targetPositionLiftPercent100ths: this.state.targetPositionLiftPercent100ths ?? currentLift100ths
      } : {},
      ...this.features.positionAwareTilt ? {
        currentPositionTiltPercentage: currentTilt,
        currentPositionTiltPercent100ths: currentTilt100ths,
        targetPositionTiltPercent100ths: this.state.targetPositionTiltPercent100ths ?? currentTilt100ths
      } : {}
    });
  }
  async handleMovement(type, _, direction, targetPercent100ths) {
    const currentLift = this.state.currentPositionLiftPercent100ths ?? 0;
    const currentTilt = this.state.currentPositionTiltPercent100ths ?? 0;
    if (type === MovementType.Lift) {
      if (targetPercent100ths != null && this.features.absolutePosition) {
        this.handleGoToLiftPosition(targetPercent100ths);
      } else if (direction === MovementDirection.Close || targetPercent100ths != null && targetPercent100ths > currentLift) {
        this.handleLiftClose();
      } else if (direction === MovementDirection.Open) {
        this.handleLiftOpen();
      }
    } else if (type === MovementType.Tilt) {
      if (targetPercent100ths != null && this.features.absolutePosition) {
        this.handleGoToTiltPosition(targetPercent100ths);
      } else if (direction === MovementDirection.Close || targetPercent100ths != null && targetPercent100ths > currentTilt) {
        this.handleTiltClose();
      } else if (direction === MovementDirection.Open) {
        this.handleTiltOpen();
      }
    }
  }
  handleStopMovement() {
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    homeAssistant.callAction(this.state.config.stopCover(void 0, this.agent));
  }
  handleLiftOpen() {
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    homeAssistant.callAction(
      this.state.config.openCoverLift(void 0, this.agent)
    );
  }
  handleLiftClose() {
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    homeAssistant.callAction(
      this.state.config.closeCoverLift(void 0, this.agent)
    );
  }
  handleGoToLiftPosition(targetPercent100ths) {
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    const config6 = this.state.config;
    const currentPosition = config6.getCurrentLiftPosition(
      homeAssistant.entity.state,
      this.agent
    );
    const targetPosition = targetPercent100ths / 100;
    if (targetPosition === currentPosition) {
      return;
    }
    homeAssistant.callAction(
      config6.setLiftPosition(targetPosition, this.agent)
    );
  }
  handleTiltOpen() {
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    homeAssistant.callAction(
      this.state.config.openCoverTilt(void 0, this.agent)
    );
  }
  handleTiltClose() {
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    homeAssistant.callAction(
      this.state.config.closeCoverTilt(void 0, this.agent)
    );
  }
  handleGoToTiltPosition(targetPercent100ths) {
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    const config6 = this.state.config;
    const currentPosition = config6.getCurrentTiltPosition(
      homeAssistant.entity.state,
      this.agent
    );
    const targetPosition = targetPercent100ths / 100;
    if (targetPosition === currentPosition) {
      return;
    }
    homeAssistant.callAction(
      config6.setTiltPosition(targetPosition, this.agent)
    );
  }
};
((WindowCoveringServerBase2) => {
  class State extends FeaturedBase3.State {
    config;
  }
  WindowCoveringServerBase2.State = State;
})(WindowCoveringServerBase || (WindowCoveringServerBase = {}));
function WindowCoveringServer(config6) {
  return WindowCoveringServerBase.set({ config: config6 });
}

// src/matter/endpoints/legacy/cover/behaviors/cover-window-covering-server.ts
var attributes2 = (entity) => entity.attributes;
var adjustPosition = (position, agent) => {
  const { featureFlags } = agent.env.get(BridgeDataProvider);
  if (position == null) {
    return null;
  }
  let percentValue = position;
  if (featureFlags?.coverDoNotInvertPercentage !== true) {
    percentValue = 100 - percentValue;
  }
  return percentValue;
};
var config2 = {
  getCurrentLiftPosition: (entity, agent) => {
    let position = attributes2(entity).current_position;
    if (position == null) {
      const coverState = entity.state;
      position = coverState === CoverDeviceState.closed ? 100 : coverState === CoverDeviceState.open ? 0 : void 0;
    }
    return position == null ? null : adjustPosition(position, agent);
  },
  getCurrentTiltPosition: (entity, agent) => {
    let position = attributes2(entity).current_tilt_position;
    if (position == null) {
      const coverState = entity.state;
      position = coverState === CoverDeviceState.closed ? 100 : coverState === CoverDeviceState.open ? 0 : void 0;
    }
    return position == null ? null : adjustPosition(position, agent);
  },
  getMovementStatus: (entity) => {
    const coverState = entity.state;
    return coverState === CoverDeviceState.opening ? WindowCovering2.MovementStatus.Opening : coverState === CoverDeviceState.closing ? WindowCovering2.MovementStatus.Closing : WindowCovering2.MovementStatus.Stopped;
  },
  stopCover: () => ({ action: "cover.stop_cover" }),
  openCoverLift: () => ({ action: "cover.open_cover" }),
  closeCoverLift: () => ({ action: "cover.close_cover" }),
  setLiftPosition: (position, agent) => ({
    action: "cover.set_cover_position",
    data: { position: adjustPosition(position, agent) }
  }),
  openCoverTilt: () => ({ action: "cover.open_cover_tilt" }),
  closeCoverTilt: () => ({ action: "cover.close_cover_tilt" }),
  setTiltPosition: (position, agent) => ({
    action: "cover.set_cover_tilt_position",
    data: { tilt_position: adjustPosition(position, agent) }
  })
};
var CoverWindowCoveringServer = WindowCoveringServer(config2);

// src/matter/endpoints/legacy/cover/index.ts
var CoverDeviceType = (supportedFeatures) => {
  const features = /* @__PURE__ */ new Set();
  if (testBit(supportedFeatures, CoverSupportedFeatures.support_open)) {
    features.add("Lift");
    features.add("PositionAwareLift");
    if (testBit(supportedFeatures, CoverSupportedFeatures.support_set_position)) {
      features.add("AbsolutePosition");
    }
  }
  if (testBit(supportedFeatures, CoverSupportedFeatures.support_open_tilt)) {
    features.add("Tilt");
    features.add("PositionAwareTilt");
    if (testBit(
      supportedFeatures,
      CoverSupportedFeatures.support_set_tilt_position
    )) {
      features.add("AbsolutePosition");
    }
  }
  return WindowCoveringDevice.with(
    BasicInformationServer,
    IdentifyServer,
    HomeAssistantEntityBehavior,
    CoverWindowCoveringServer.with(...features)
  );
};
function CoverDevice(homeAssistantEntity) {
  const attributes4 = homeAssistantEntity.entity.state.attributes;
  return CoverDeviceType(attributes4.supported_features ?? 0).set({
    homeAssistantEntity
  });
}

// src/matter/endpoints/legacy/fan/index.ts
import { FanDevice as Device } from "@matter/main/devices";

// src/matter/endpoints/legacy/fan/behaviors/fan-fan-control-server.ts
import { FanControl as FanControl4 } from "@matter/main/clusters";

// src/matter/behaviors/fan-control-server.ts
import { FanControlServer as Base10 } from "@matter/main/behaviors";
import { FanControl as FanControl3 } from "@matter/main/clusters";

// src/utils/converters/fan-mode.ts
import { FanControl } from "@matter/main/clusters";
var FanMode = class _FanMode {
  constructor(mode, sequence) {
    this.mode = mode;
    this.sequence = sequence;
  }
  static create(mode, sequence) {
    let currentMode;
    if (mode === FanControl.FanMode.On) {
      currentMode = FanControl.FanMode.High;
    } else if (mode === FanControl.FanMode.Smart) {
      currentMode = FanControl.FanMode.Auto;
    } else {
      currentMode = mode;
    }
    if (currentMode === FanControl.FanMode.Auto && !_autoSupported(sequence)) {
      currentMode = FanControl.FanMode.High;
    }
    return new _FanMode(currentMode, sequence);
  }
  static fromSpeedPercent(percentage, sequence) {
    if (percentage === 0) {
      return _FanMode.create(FanControl.FanMode.Off, sequence);
    }
    const fanModes = _fanModesForSequence(sequence);
    const modeIndex = Math.ceil(percentage / 100 * fanModes.length) - 1;
    const mode = fanModes[modeIndex];
    return _FanMode.create(mode, sequence);
  }
  speedPercent() {
    if (this.mode === FanControl.FanMode.Off) {
      return 0;
    }
    if (this.mode === FanControl.FanMode.Auto) {
      return 100;
    }
    const sequence = _fanModesForSequence(this.sequence);
    let index = sequence.indexOf(this.mode);
    if (index === -1) {
      index = 0;
    }
    const percent = (index + 1) / sequence.length;
    return percent * 100;
  }
  equals(other) {
    return this.mode === other.mode && this.sequence === other.sequence;
  }
};
function _fanModesForSequence(sequence) {
  switch (sequence) {
    case FanControl.FanModeSequence.OffLowMedHigh:
    case FanControl.FanModeSequence.OffLowMedHighAuto:
      return [
        FanControl.FanMode.Low,
        FanControl.FanMode.Medium,
        FanControl.FanMode.High
      ];
    case FanControl.FanModeSequence.OffLowHigh:
    case FanControl.FanModeSequence.OffLowHighAuto:
      return [FanControl.FanMode.Low, FanControl.FanMode.High];
    case FanControl.FanModeSequence.OffHigh:
    case FanControl.FanModeSequence.OffHighAuto:
      return [FanControl.FanMode.High];
  }
}
function _autoSupported(sequence) {
  switch (sequence) {
    case FanControl.FanModeSequence.OffLowMedHighAuto:
    case FanControl.FanModeSequence.OffLowHighAuto:
    case FanControl.FanModeSequence.OffHighAuto:
      return true;
    case FanControl.FanModeSequence.OffLowMedHigh:
    case FanControl.FanModeSequence.OffLowHigh:
    case FanControl.FanModeSequence.OffHigh:
      return false;
  }
}

// src/utils/converters/fan-speed.ts
import { FanControl as FanControl2 } from "@matter/main/clusters";
var FanSpeed = class _FanSpeed {
  constructor(currentSpeed, maxSpeed) {
    this.currentSpeed = currentSpeed;
    this.maxSpeed = maxSpeed;
  }
  step(request) {
    const direction = request.direction === FanControl2.StepDirection.Increase ? 1 : -1;
    let next = this.currentSpeed + direction;
    if (next === 0 && !request.lowestOff) {
      next += direction;
    }
    if (request.wrap) {
      if (next < 0) {
        next = this.maxSpeed;
      } else if (next > this.maxSpeed) {
        next = !request.lowestOff ? 1 : 0;
      }
    }
    if (next < 0 || next > this.maxSpeed) {
      next = this.currentSpeed;
    }
    return new _FanSpeed(next, this.maxSpeed);
  }
};

// src/matter/behaviors/fan-control-server.ts
var defaultStepSize = 10;
var FeaturedBase4 = Base10.with(
  "Step",
  "MultiSpeed",
  "AirflowDirection",
  "Auto"
);
var FanControlServerBase = class extends FeaturedBase4 {
  async initialize() {
    super.initialize();
    const homeAssistant = await this.agent.load(HomeAssistantEntityBehavior);
    this.update(homeAssistant.entity);
    this.reactTo(homeAssistant.onChange, this.update);
    this.reactTo(
      this.events.percentSetting$Changed,
      this.targetPercentSettingChanged
    );
    this.reactTo(this.events.fanMode$Changed, this.targetFanModeChanged);
    if (this.features.multiSpeed) {
      this.reactTo(
        this.events.speedSetting$Changed,
        this.targetSpeedSettingChanged
      );
    }
    if (this.features.airflowDirection) {
      this.reactTo(
        this.events.airflowDirection$Changed,
        this.targetAirflowDirectionChanged
      );
    }
  }
  update(entity) {
    const config6 = this.state.config;
    const percentage = config6.getPercentage(entity.state, this.agent) ?? 0;
    const speedMax = Math.round(
      100 / (config6.getStepSize(entity.state, this.agent) ?? defaultStepSize)
    );
    const speed = Math.ceil(speedMax * (percentage / 100));
    const fanModeSequence = this.getFanModeSequence();
    const fanMode = config6.isInAutoMode(entity.state, this.agent) ? FanMode.create(FanControl3.FanMode.Auto, fanModeSequence) : FanMode.fromSpeedPercent(percentage, fanModeSequence);
    applyPatchState(this.state, {
      percentSetting: percentage,
      percentCurrent: percentage,
      fanMode: fanMode.mode,
      fanModeSequence,
      ...this.features.multiSpeed ? {
        speedMax,
        speedSetting: speed,
        speedCurrent: speed
      } : {},
      ...this.features.airflowDirection ? {
        airflowDirection: config6.getAirflowDirection(
          entity.state,
          this.agent
        )
      } : {}
    });
  }
  step(request) {
    const fanSpeed = new FanSpeed(this.state.speedCurrent, this.state.speedMax);
    this.targetSpeedSettingChanged(fanSpeed.step(request).currentSpeed);
  }
  targetSpeedSettingChanged(speed, _oldValue, context) {
    if (transactionIsOffline(context)) {
      return;
    }
    if (speed == null) {
      return;
    }
    const percentSetting = Math.floor(speed / this.state.speedMax * 100);
    this.targetPercentSettingChanged(
      percentSetting,
      this.state.percentSetting,
      context
    );
  }
  targetFanModeChanged(fanMode, _oldValue, context) {
    if (transactionIsOffline(context)) {
      return;
    }
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    if (!homeAssistant.isAvailable) {
      return;
    }
    const targetFanMode = FanMode.create(fanMode, this.state.fanModeSequence);
    const config6 = this.state.config;
    if (targetFanMode.mode === FanControl3.FanMode.Auto) {
      homeAssistant.callAction(config6.setAutoMode(void 0, this.agent));
    } else {
      const percentage = targetFanMode.speedPercent();
      this.targetPercentSettingChanged(
        percentage,
        this.state.percentSetting,
        context
      );
    }
  }
  targetPercentSettingChanged(percentage, _oldValue, context) {
    if (transactionIsOffline(context)) {
      return;
    }
    if (percentage == null) {
      return;
    }
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    if (!homeAssistant.isAvailable) {
      return;
    }
    if (percentage === 0) {
      homeAssistant.callAction(this.state.config.turnOff(void 0, this.agent));
    } else {
      homeAssistant.callAction(
        this.state.config.turnOn(percentage, this.agent)
      );
    }
  }
  targetAirflowDirectionChanged(airflowDirection, _oldValue, context) {
    if (transactionIsOffline(context)) {
      return;
    }
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    if (!homeAssistant.isAvailable) {
      return;
    }
    const config6 = this.state.config;
    homeAssistant.callAction(
      config6.setAirflowDirection(airflowDirection, this.agent)
    );
  }
  getFanModeSequence() {
    if (this.features.multiSpeed) {
      return this.features.auto ? FanControl3.FanModeSequence.OffLowMedHighAuto : FanControl3.FanModeSequence.OffLowMedHigh;
    }
    return this.features.auto ? FanControl3.FanModeSequence.OffHighAuto : FanControl3.FanModeSequence.OffHigh;
  }
};
((FanControlServerBase2) => {
  class State extends FeaturedBase4.State {
    config;
  }
  FanControlServerBase2.State = State;
})(FanControlServerBase || (FanControlServerBase = {}));
function FanControlServer(config6) {
  return FanControlServerBase.set({ config: config6 });
}

// src/matter/endpoints/legacy/fan/behaviors/fan-fan-control-server.ts
var attributes3 = (e) => e.attributes;
var fanControlConfig = {
  getPercentage: (state) => state.state === "off" ? 0 : attributes3(state).percentage,
  getStepSize: (state) => attributes3(state).percentage_step,
  getAirflowDirection: (state) => attributes3(state).current_direction === FanDeviceDirection.FORWARD ? FanControl4.AirflowDirection.Forward : attributes3(state).current_direction === FanDeviceDirection.REVERSE ? FanControl4.AirflowDirection.Reverse : FanControl4.AirflowDirection.Forward,
  isInAutoMode: (state) => attributes3(state).preset_mode === "Auto",
  turnOff: () => ({ action: "fan.turn_off" }),
  turnOn: (percentage) => ({ action: "fan.turn_on", data: { percentage } }),
  setAutoMode: () => ({ action: "fan.turn_on", data: { preset_mode: "Auto" } }),
  setAirflowDirection: (direction) => ({
    action: "fan.set_direction",
    data: {
      direction: direction === FanControl4.AirflowDirection.Forward ? FanDeviceDirection.FORWARD : FanDeviceDirection.REVERSE
    }
  })
};
var FanFanControlServer = FanControlServer(fanControlConfig);

// src/matter/endpoints/legacy/fan/behaviors/fan-on-off-server.ts
var FanOnOffServer = OnOffServer({
  turnOn: () => ({ action: "fan.turn_on" }),
  turnOff: () => ({ action: "fan.turn_off" })
}).with("Lighting");

// src/matter/endpoints/legacy/fan/index.ts
function FanDevice(homeAssistantEntity) {
  const attributes4 = homeAssistantEntity.entity.state.attributes;
  const supportedFeatures = attributes4.supported_features ?? 0;
  const features = /* @__PURE__ */ new Set();
  if (testBit(supportedFeatures, FanDeviceFeature.SET_SPEED)) {
    features.add("MultiSpeed");
  }
  if (testBit(supportedFeatures, FanDeviceFeature.SET_SPEED)) {
    features.add("Step");
  }
  if (testBit(supportedFeatures, FanDeviceFeature.PRESET_MODE)) {
    features.add("Auto");
  }
  if (testBit(supportedFeatures, FanDeviceFeature.DIRECTION)) {
    features.add("AirflowDirection");
  }
  const device = Device.with(
    IdentifyServer,
    BasicInformationServer,
    HomeAssistantEntityBehavior,
    FanOnOffServer,
    FanFanControlServer.with(...features)
  );
  return device.set({ homeAssistantEntity });
}

// src/matter/endpoints/legacy/humidifier/index.ts
import { OnOffPlugInUnitDevice as OnOffPlugInUnitDevice3 } from "@matter/main/devices";

// src/matter/behaviors/level-control-server.ts
import { LevelControlServer as Base11 } from "@matter/main/behaviors";
var FeaturedBase5 = Base11.with("OnOff", "Lighting");
var LevelControlServerBase = class extends FeaturedBase5 {
  async initialize() {
    await super.initialize();
    const homeAssistant = await this.agent.load(HomeAssistantEntityBehavior);
    this.update(homeAssistant.entity);
    this.reactTo(homeAssistant.onChange, this.update);
  }
  update({ state }) {
    const config6 = this.state.config;
    const minLevel = 1;
    const maxLevel = 254;
    const levelRange = maxLevel - minLevel;
    const currentLevelPercent = config6.getValuePercent(state, this.agent) ?? this.state.currentLevelPercent;
    let currentLevel = currentLevelPercent != null ? currentLevelPercent * levelRange + minLevel : null;
    if (currentLevel != null) {
      currentLevel = Math.min(Math.max(minLevel, currentLevel), maxLevel);
    }
    applyPatchState(this.state, {
      minLevel,
      maxLevel,
      currentLevel,
      currentLevelPercent,
      onLevel: currentLevel ?? this.state.onLevel
    });
  }
  moveToLevelLogic(level) {
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    const config6 = this.state.config;
    const levelRange = this.maxLevel - this.minLevel;
    const levelPercent = (level - this.minLevel) / levelRange;
    const current = config6.getValuePercent(
      homeAssistant.entity.state,
      this.agent
    );
    if (levelPercent === current) {
      return;
    }
    homeAssistant.callAction(
      config6.moveToLevelPercent(levelPercent, this.agent)
    );
  }
};
((LevelControlServerBase2) => {
  class State extends FeaturedBase5.State {
    config;
    currentLevelPercent = null;
  }
  LevelControlServerBase2.State = State;
})(LevelControlServerBase || (LevelControlServerBase = {}));
function LevelControlServer(config6) {
  return LevelControlServerBase.set({
    options: { executeIfOff: true },
    config: config6
  });
}

// src/matter/endpoints/legacy/humidifier/behaviors/humidifier-level-control-server.ts
var config3 = {
  getValuePercent: (state) => {
    const { min_humidity, max_humidity, humidity } = state.attributes;
    if (humidity != null) {
      return (humidity - min_humidity) / (max_humidity - min_humidity);
    }
    return null;
  },
  moveToLevelPercent: (humidityPercent, agent) => {
    const { min_humidity, max_humidity } = agent.get(
      HomeAssistantEntityBehavior
    ).entity.state.attributes;
    const humidity = (max_humidity - min_humidity) * humidityPercent + min_humidity;
    return {
      action: "humidifier.set_humidity",
      data: { humidity }
    };
  }
};
var HumidifierLevelControlServer = LevelControlServer(config3).with("OnOff");

// src/matter/endpoints/legacy/humidifier/index.ts
var HumidifierEndpointType = OnOffPlugInUnitDevice3.with(
  BasicInformationServer,
  IdentifyServer,
  HomeAssistantEntityBehavior,
  OnOffServer().with(),
  HumidifierLevelControlServer
);
function HumidifierDevice(homeAssistantEntity) {
  return HumidifierEndpointType.set({ homeAssistantEntity });
}

// src/matter/endpoints/legacy/input-button/index.ts
import { OnOffPlugInUnitDevice as OnOffPlugInUnitDevice4 } from "@matter/main/devices";
var InputButtonOnOffServer = OnOffServer({
  isOn: () => false,
  turnOn: () => ({
    action: "input_button.press"
  }),
  turnOff: null
}).with("Lighting");
var InputButtonEndpointType = OnOffPlugInUnitDevice4.with(
  BasicInformationServer,
  IdentifyServer,
  HomeAssistantEntityBehavior,
  InputButtonOnOffServer
);
function InputButtonDevice(homeAssistantEntity) {
  return InputButtonEndpointType.set({ homeAssistantEntity });
}

// src/matter/endpoints/legacy/light/devices/color-temperature-light.ts
import { ColorTemperatureLightDevice as Device2 } from "@matter/main/devices";

// src/matter/endpoints/legacy/light/behaviors/light-color-control-server.ts
import { ColorControl as ColorControl2 } from "@matter/main/clusters";

// src/matter/behaviors/color-control-server.ts
import { ColorControlServer as Base12 } from "@matter/main/behaviors/color-control";
import { ColorControl } from "@matter/main/clusters";
var FeaturedBase6 = Base12.with("ColorTemperature", "HueSaturation");
var ColorControlServerBase = class extends FeaturedBase6 {
  async initialize() {
    super.initialize();
    const homeAssistant = await this.agent.load(HomeAssistantEntityBehavior);
    this.update(homeAssistant.entity);
    this.reactTo(homeAssistant.onChange, this.update);
  }
  update(entity) {
    const config6 = this.state.config;
    const currentKelvin = config6.getCurrentKelvin(entity.state, this.agent);
    let minKelvin = config6.getMinColorTempKelvin(entity.state, this.agent) ?? 1500;
    let maxKelvin = config6.getMaxColorTempKelvin(entity.state, this.agent) ?? 8e3;
    minKelvin = Math.min(
      minKelvin,
      maxKelvin,
      currentKelvin ?? Number.POSITIVE_INFINITY
    );
    maxKelvin = Math.max(
      minKelvin,
      maxKelvin,
      currentKelvin ?? Number.NEGATIVE_INFINITY
    );
    const color = config6.getColor(entity.state, this.agent);
    const [hue, saturation] = color ? ColorConverter.toMatterHS(color) : [0, 0];
    const minMireds = Math.floor(
      ColorConverter.temperatureKelvinToMireds(maxKelvin)
    );
    const maxMireds = Math.ceil(
      ColorConverter.temperatureKelvinToMireds(minKelvin)
    );
    const startUpMireds = ColorConverter.temperatureKelvinToMireds(
      currentKelvin ?? maxKelvin
    );
    let currentMireds;
    if (currentKelvin != null) {
      currentMireds = ColorConverter.temperatureKelvinToMireds(currentKelvin);
      currentMireds = Math.max(Math.min(currentMireds, maxMireds), minMireds);
    }
    applyPatchState(this.state, {
      colorMode: this.getColorModeFromFeatures(
        config6.getCurrentMode(entity.state, this.agent)
      ),
      ...this.features.hueSaturation ? {
        currentHue: hue,
        currentSaturation: saturation
      } : {},
      ...this.features.colorTemperature ? {
        coupleColorTempToLevelMinMireds: minMireds,
        colorTempPhysicalMinMireds: minMireds,
        colorTempPhysicalMaxMireds: maxMireds,
        startUpColorTemperatureMireds: startUpMireds,
        colorTemperatureMireds: currentMireds
      } : {}
    });
  }
  moveToColorTemperatureLogic(targetMireds) {
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    const current = homeAssistant.entity.state;
    const currentKelvin = this.state.config.getCurrentKelvin(
      current,
      this.agent
    );
    const targetKelvin = ColorConverter.temperatureMiredsToKelvin(targetMireds);
    if (currentKelvin === targetKelvin) {
      return;
    }
    const action = this.state.config.setTemperature(targetKelvin, this.agent);
    homeAssistant.callAction(action);
  }
  moveToHueLogic(targetHue) {
    this.moveToHueAndSaturationLogic(targetHue, this.state.currentSaturation);
  }
  moveToSaturationLogic(targetSaturation) {
    this.moveToHueAndSaturationLogic(this.state.currentHue, targetSaturation);
  }
  moveToHueAndSaturationLogic(targetHue, targetSaturation) {
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    const haColor = this.state.config.getColor(
      homeAssistant.entity.state,
      this.agent
    );
    const [currentHue, currentSaturation] = haColor ? ColorConverter.toMatterHS(haColor) : [];
    if (currentHue === targetHue && currentSaturation === targetSaturation) {
      return;
    }
    const color = ColorConverter.fromMatterHS(targetHue, targetSaturation);
    const action = this.state.config.setColor(color, this.agent);
    homeAssistant.callAction(action);
  }
  getColorModeFromFeatures(mode) {
    if (this.features.colorTemperature && this.features.hueSaturation) {
      return mode ?? ColorControl.ColorMode.CurrentHueAndCurrentSaturation;
    }
    if (this.features.colorTemperature) {
      return ColorControl.ColorMode.ColorTemperatureMireds;
    }
    if (this.features.hueSaturation) {
      return ColorControl.ColorMode.CurrentHueAndCurrentSaturation;
    }
    throw new Error(
      "ColorControlServer does not support either HueSaturation or ColorTemperature"
    );
  }
};
((ColorControlServerBase2) => {
  class State extends FeaturedBase6.State {
    config;
  }
  ColorControlServerBase2.State = State;
})(ColorControlServerBase || (ColorControlServerBase = {}));
function ColorControlServer(config6) {
  return ColorControlServerBase.set({
    options: { executeIfOff: true },
    config: config6
  });
}

// src/matter/endpoints/legacy/light/behaviors/light-color-control-server.ts
function getMatterColor(entity) {
  let color;
  if (entity.attributes.hs_color != null) {
    const [hue, saturation] = entity.attributes.hs_color;
    color = ColorConverter.fromHomeAssistantHS(hue, saturation);
  } else if (entity.attributes.rgbww_color != null) {
    const [r, g, b, cw, ww] = entity.attributes.rgbww_color;
    color = ColorConverter.fromRGBWW(r, g, b, cw, ww);
  } else if (entity.attributes.rgbw_color != null) {
    const [r, g, b, w] = entity.attributes.rgbw_color;
    color = ColorConverter.fromRGBW(r, g, b, w);
  } else if (entity.attributes.rgb_color != null) {
    const [r, g, b] = entity.attributes.rgb_color;
    color = ColorConverter.fromRGB(r, g, b);
  } else if (entity.attributes.xy_color != null) {
    const [x, y] = entity.attributes.xy_color;
    color = ColorConverter.fromXY(x, y);
  }
  return color;
}
var config4 = {
  getCurrentMode: (entity) => entity.attributes.color_mode === LightDeviceColorMode.COLOR_TEMP ? ColorControl2.ColorMode.ColorTemperatureMireds : ColorControl2.ColorMode.CurrentHueAndCurrentSaturation,
  getCurrentKelvin: (entity) => entity.attributes.color_temp_kelvin,
  getMinColorTempKelvin: (entity) => entity.attributes.min_color_temp_kelvin,
  getMaxColorTempKelvin: (entity) => entity.attributes.max_color_temp_kelvin,
  getColor: (entity) => getMatterColor(entity),
  setTemperature: (temperatureKelvin) => ({
    action: "light.turn_on",
    data: {
      color_temp_kelvin: temperatureKelvin
    }
  }),
  setColor: (color) => ({
    action: "light.turn_on",
    data: {
      hs_color: ColorConverter.toHomeAssistantHS(color)
    }
  })
};
var LightColorControlServer = ColorControlServer(config4);

// src/matter/endpoints/legacy/light/behaviors/light-level-control-server.ts
var config5 = {
  getValuePercent: (state) => {
    const brightness = state.attributes.brightness;
    if (brightness != null) {
      return brightness / 255;
    }
    return null;
  },
  moveToLevelPercent: (brightnessPercent) => ({
    action: "light.turn_on",
    data: {
      brightness: Math.round(brightnessPercent * 255)
    }
  })
};
var LightLevelControlServer = LevelControlServer(config5).with(
  "OnOff",
  "Lighting"
);

// src/matter/endpoints/legacy/light/behaviors/light-on-off-server.ts
var LightOnOffServer = OnOffServer({
  turnOn: () => ({
    action: "light.turn_on"
  }),
  turnOff: () => ({
    action: "light.turn_off"
  }),
  isOn: (e) => e.state === "on"
}).with("Lighting");

// src/matter/endpoints/legacy/light/devices/color-temperature-light.ts
var ColorTemperatureLightType = Device2.with(
  IdentifyServer,
  BasicInformationServer,
  HomeAssistantEntityBehavior,
  LightOnOffServer,
  LightLevelControlServer,
  LightColorControlServer.with("ColorTemperature")
);

// src/matter/endpoints/legacy/light/devices/dimmable-light.ts
import { DimmableLightDevice as Device3 } from "@matter/main/devices";
var DimmableLightType = Device3.with(
  IdentifyServer,
  BasicInformationServer,
  HomeAssistantEntityBehavior,
  LightOnOffServer,
  LightLevelControlServer
);

// src/matter/endpoints/legacy/light/devices/extended-color-light.ts
import { ExtendedColorLightDevice as Device4 } from "@matter/main/devices";
var ExtendedColorLightType = (supportsTemperature) => {
  const features = /* @__PURE__ */ new Set([
    "HueSaturation"
  ]);
  if (supportsTemperature) {
    features.add("ColorTemperature");
  }
  return Device4.with(
    IdentifyServer,
    BasicInformationServer,
    HomeAssistantEntityBehavior,
    LightOnOffServer,
    LightLevelControlServer,
    LightColorControlServer.with(...features)
  );
};

// src/matter/endpoints/legacy/light/devices/on-off-light-device.ts
import { OnOffLightDevice as Device5 } from "@matter/main/devices";
var OnOffLightType = Device5.with(
  IdentifyServer,
  BasicInformationServer,
  HomeAssistantEntityBehavior,
  LightOnOffServer
);

// src/matter/endpoints/legacy/light/index.ts
var brightnessModes = Object.values(
  LightDeviceColorMode
).filter((mode) => mode !== LightDeviceColorMode.UNKNOWN).filter((mode) => mode !== LightDeviceColorMode.ONOFF);
var colorModes = [
  LightDeviceColorMode.HS,
  LightDeviceColorMode.RGB,
  LightDeviceColorMode.XY,
  LightDeviceColorMode.RGBW,
  LightDeviceColorMode.RGBWW
];
function LightDevice(homeAssistantEntity) {
  const attributes4 = homeAssistantEntity.entity.state.attributes;
  const supportedColorModes = attributes4.supported_color_modes ?? [];
  const supportsBrightness = supportedColorModes.some(
    (mode) => brightnessModes.includes(mode)
  );
  const supportsColorControl = !!attributes4.hs_color || supportedColorModes.some((mode) => colorModes.includes(mode));
  const supportsColorTemperature = supportedColorModes.includes(
    LightDeviceColorMode.COLOR_TEMP
  );
  const deviceType = supportsColorControl ? ExtendedColorLightType(supportsColorTemperature) : supportsColorTemperature ? ColorTemperatureLightType : supportsBrightness ? DimmableLightType : OnOffLightType;
  return deviceType.set({ homeAssistantEntity });
}

// src/matter/endpoints/legacy/lock/index.ts
import { DoorLock as DoorLock2 } from "@matter/main/clusters";
import { DoorLockDevice } from "@matter/main/devices";

// src/matter/behaviors/lock-server.ts
import { DoorLockServer as Base13 } from "@matter/main/behaviors";
import { DoorLock } from "@matter/main/clusters";
var LockServerBase = class extends Base13 {
  async initialize() {
    await super.initialize();
    const homeAssistant = await this.agent.load(HomeAssistantEntityBehavior);
    this.update(homeAssistant.entity);
    this.reactTo(homeAssistant.onChange, this.update);
  }
  update(entity) {
    applyPatchState(this.state, {
      lockState: this.state.config.getLockState(entity.state, this.agent),
      lockType: DoorLock.LockType.DeadBolt,
      operatingMode: DoorLock.OperatingMode.Normal,
      actuatorEnabled: true,
      supportedOperatingModes: {
        noRemoteLockUnlock: false,
        normal: true,
        passage: false,
        privacy: false,
        vacation: false
      }
    });
  }
  lockDoor() {
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    homeAssistant.callAction(this.state.config.lock(void 0, this.agent));
  }
  unlockDoor() {
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    homeAssistant.callAction(this.state.config.unlock(void 0, this.agent));
  }
};
((LockServerBase2) => {
  class State extends Base13.State {
    config;
  }
  LockServerBase2.State = State;
})(LockServerBase || (LockServerBase = {}));
function LockServer(config6) {
  return LockServerBase.set({ config: config6 });
}

// src/matter/endpoints/legacy/lock/index.ts
var mapHAState = {
  locked: DoorLock2.LockState.Locked,
  locking: DoorLock2.LockState.Locked,
  unlocked: DoorLock2.LockState.Unlocked,
  unlocking: DoorLock2.LockState.Unlocked
};
var lockServerConfig = {
  getLockState: (entity) => mapHAState[entity.state] ?? DoorLock2.LockState.NotFullyLocked,
  lock: () => ({ action: "lock.lock" }),
  unlock: () => ({ action: "lock.unlock" })
};
var LockDeviceType = DoorLockDevice.with(
  BasicInformationServer,
  IdentifyServer,
  HomeAssistantEntityBehavior,
  LockServer(lockServerConfig)
);
function LockDevice(homeAssistantEntity) {
  return LockDeviceType.set({ homeAssistantEntity });
}

// src/matter/endpoints/legacy/media-player/index.ts
import { SpeakerDevice } from "@matter/main/devices";

// src/matter/endpoints/legacy/media-player/behaviors/media-player-level-control-server.ts
var MediaPlayerLevelControlServer = LevelControlServer({
  getValuePercent: (state) => {
    const attributes4 = state.attributes;
    if (attributes4.volume_level != null) {
      return attributes4.volume_level;
    }
    return 0;
  },
  moveToLevelPercent: (value) => ({
    action: "media_player.volume_set",
    data: { volume_level: value }
  })
});

// src/matter/behaviors/media-input-server.ts
import { MediaInputServer as Base14 } from "@matter/main/behaviors";
import { MediaInput } from "@matter/main/clusters";
var MediaInputServerBase = class extends Base14 {
  async initialize() {
    super.initialize();
    const homeAssistant = await this.agent.load(HomeAssistantEntityBehavior);
    this.update(homeAssistant.entity);
    this.reactTo(homeAssistant.onChange, this.update);
  }
  update(entity) {
    const config6 = this.state.config;
    let source_idx = 0;
    const sourceList = config6.getSourceList(entity.state, this.agent)?.sort();
    const inputList = sourceList?.map((source) => ({
      index: source_idx++,
      inputType: MediaInput.InputType.Other,
      name: source,
      description: source
    }));
    const currentSource = config6.getCurrentSource(entity.state, this.agent);
    let currentInput = sourceList?.indexOf(currentSource ?? "");
    if (currentInput === -1 || currentInput == null) {
      currentInput = 0;
    }
    applyPatchState(this.state, {
      inputList,
      currentInput
    });
  }
  selectInput(request) {
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    const target = this.state.inputList[request.index];
    homeAssistant.callAction(
      this.state.config.selectSource(target.name, this.agent)
    );
  }
  showInputStatus() {
  }
  hideInputStatus() {
  }
};
((MediaInputServerBase2) => {
  class State extends Base14.State {
    config;
  }
  MediaInputServerBase2.State = State;
})(MediaInputServerBase || (MediaInputServerBase = {}));
function MediaInputServer(config6) {
  return MediaInputServerBase.set({ config: config6 });
}

// src/matter/endpoints/legacy/media-player/behaviors/media-player-media-input-server.ts
var MediaPlayerMediaInputServer = MediaInputServer({
  getCurrentSource: (entity) => entity.attributes.source,
  getSourceList: (entity) => entity.attributes.source_list,
  selectSource: (source) => ({
    action: "media_player.select_source",
    data: { source }
  })
});

// src/matter/endpoints/legacy/media-player/behaviors/media-player-on-off-server.ts
var MediaPlayerOnOffServer = OnOffServer({
  isOn: (state) => {
    return !state.attributes.is_volume_muted;
  },
  turnOn: () => ({
    action: "media_player.volume_mute",
    data: { is_volume_muted: false }
  }),
  turnOff: () => ({
    action: "media_player.volume_mute",
    data: { is_volume_muted: true }
  })
}).with();

// src/matter/endpoints/legacy/media-player/index.ts
var SpeakerEndpointType = SpeakerDevice.with(
  BasicInformationServer,
  IdentifyServer,
  HomeAssistantEntityBehavior
);
function MediaPlayerDevice(homeAssistantEntity) {
  const attributes4 = homeAssistantEntity.entity.state.attributes;
  const supportedFeatures = attributes4.supported_features ?? 0;
  let device = SpeakerEndpointType;
  const supportsMute = testBit(
    supportedFeatures,
    MediaPlayerDeviceFeature.VOLUME_MUTE
  );
  const supportsVolume = testBit(
    supportedFeatures,
    MediaPlayerDeviceFeature.VOLUME_SET
  );
  if (supportsMute) {
    device = device.with(MediaPlayerOnOffServer);
  }
  if (supportsVolume) {
    const volumeFeatures = [];
    if (supportsMute) {
      volumeFeatures.push("OnOff");
    }
    device = device.with(MediaPlayerLevelControlServer.with(...volumeFeatures));
  }
  if (testBit(supportedFeatures, MediaPlayerDeviceFeature.SELECT_SOURCE)) {
    device = device.with(MediaPlayerMediaInputServer);
  }
  return device.set({ homeAssistantEntity });
}

// src/matter/endpoints/legacy/scene/index.ts
import { OnOffPlugInUnitDevice as OnOffPlugInUnitDevice5 } from "@matter/main/devices";
var SceneOnOffServer = OnOffServer({
  isOn: () => false,
  turnOn: () => ({
    action: "scene.turn_on"
  }),
  turnOff: null
}).with("Lighting");
var SceneDeviceType = OnOffPlugInUnitDevice5.with(
  BasicInformationServer,
  IdentifyServer,
  HomeAssistantEntityBehavior,
  SceneOnOffServer
);
function SceneDevice(homeAssistantEntity) {
  return SceneDeviceType.set({ homeAssistantEntity });
}

// src/matter/endpoints/legacy/script/index.ts
import { OnOffPlugInUnitDevice as OnOffPlugInUnitDevice6 } from "@matter/main/devices";
var ScriptOnOffServer = OnOffServer({
  turnOn: () => ({
    action: "script.turn_on"
  }),
  turnOff: () => ({
    action: "script.turn_off"
  })
}).with("Lighting");
var ScriptDeviceType = OnOffPlugInUnitDevice6.with(
  BasicInformationServer,
  IdentifyServer,
  HomeAssistantEntityBehavior,
  ScriptOnOffServer
);
function ScriptDevice(homeAssistantEntity) {
  return ScriptDeviceType.set({ homeAssistantEntity });
}

// src/matter/endpoints/legacy/sensor/devices/humidity-sensor.ts
import { HumiditySensorDevice } from "@matter/main/devices";
var humiditySensorConfig = {
  getValue({ state }) {
    if (state == null || Number.isNaN(+state)) {
      return null;
    }
    return +state;
  }
};
var HumiditySensorType = HumiditySensorDevice.with(
  BasicInformationServer,
  IdentifyServer,
  HomeAssistantEntityBehavior,
  HumidityMeasurementServer(humiditySensorConfig)
);

// src/matter/endpoints/legacy/sensor/devices/illuminance-sensor.ts
import { LightSensorDevice } from "@matter/main/devices";

// src/matter/behaviors/illuminance-measurement-server.ts
import { IlluminanceMeasurementServer as Base15 } from "@matter/main/behaviors";
var IlluminanceMeasurementServerBase = class extends Base15 {
  async initialize() {
    super.initialize();
    const homeAssistant = await this.agent.load(HomeAssistantEntityBehavior);
    this.update(homeAssistant.entity);
    this.reactTo(homeAssistant.onChange, this.update);
  }
  update(entity) {
    const illuminance = this.getIlluminance(this.state.config, entity.state);
    applyPatchState(this.state, { measuredValue: illuminance });
  }
  getIlluminance(config6, entity) {
    const illuminance = config6.getValue(entity, this.agent);
    if (illuminance == null) {
      return null;
    }
    if (illuminance < 1) {
      return 0;
    }
    const measuredValue = Math.round(1e4 * Math.log10(illuminance) + 1);
    return Math.min(65534, Math.max(1, measuredValue));
  }
};
((IlluminanceMeasurementServerBase2) => {
  class State extends Base15.State {
    config;
  }
  IlluminanceMeasurementServerBase2.State = State;
})(IlluminanceMeasurementServerBase || (IlluminanceMeasurementServerBase = {}));
function IlluminanceMeasurementServer(config6) {
  return IlluminanceMeasurementServerBase.set({ config: config6 });
}

// src/matter/endpoints/legacy/sensor/devices/illuminance-sensor.ts
var illuminanceSensorConfig = {
  getValue({ state }) {
    if (state == null || Number.isNaN(+state)) {
      return null;
    }
    return +state;
  }
};
var IlluminanceSensorType = LightSensorDevice.with(
  BasicInformationServer,
  IdentifyServer,
  HomeAssistantEntityBehavior,
  IlluminanceMeasurementServer(illuminanceSensorConfig)
);

// src/matter/endpoints/legacy/sensor/devices/temperature-sensor.ts
import { TemperatureSensorDevice } from "@matter/main/devices";

// src/matter/behaviors/temperature-measurement-server.ts
import { TemperatureMeasurementServer as Base16 } from "@matter/main/behaviors";
var TemperatureMeasurementServerBase = class extends Base16 {
  async initialize() {
    await super.initialize();
    const homeAssistant = await this.agent.load(HomeAssistantEntityBehavior);
    this.update(homeAssistant.entity);
    this.reactTo(homeAssistant.onChange, this.update);
  }
  update(entity) {
    applyPatchState(this.state, {
      measuredValue: this.getTemperature(entity.state) ?? null
    });
  }
  getTemperature(entity) {
    const value = this.state.config.getValue(entity, this.agent);
    if (!value) {
      return void 0;
    }
    return value.celsius(true);
  }
};
((TemperatureMeasurementServerBase2) => {
  class State extends Base16.State {
    config;
  }
  TemperatureMeasurementServerBase2.State = State;
})(TemperatureMeasurementServerBase || (TemperatureMeasurementServerBase = {}));
function TemperatureMeasurementServer(config6) {
  return TemperatureMeasurementServerBase.set({ config: config6 });
}

// src/matter/endpoints/legacy/sensor/devices/temperature-sensor.ts
var temperatureSensorConfig = {
  getValue(entity, agent) {
    const fallbackUnit = agent.env.get(HomeAssistantConfig).unitSystem.temperature;
    const state = entity.state;
    const attributes4 = entity.attributes;
    const temperature = state == null || Number.isNaN(+state) ? null : +state;
    if (temperature == null) {
      return void 0;
    }
    return Temperature.withUnit(
      temperature,
      attributes4.unit_of_measurement ?? fallbackUnit
    );
  }
};
var TemperatureSensorType = TemperatureSensorDevice.with(
  BasicInformationServer,
  IdentifyServer,
  HomeAssistantEntityBehavior,
  TemperatureMeasurementServer(temperatureSensorConfig)
);

// src/matter/endpoints/legacy/sensor/index.ts
function SensorDevice(homeAssistantEntity) {
  const attributes4 = homeAssistantEntity.entity.state.attributes;
  const deviceClass = attributes4.device_class;
  if (deviceClass === SensorDeviceClass.temperature) {
    return TemperatureSensorType.set({ homeAssistantEntity });
  }
  if (deviceClass === SensorDeviceClass.humidity) {
    return HumiditySensorType.set({ homeAssistantEntity });
  }
  if (deviceClass === SensorDeviceClass.illuminance) {
    return IlluminanceSensorType.set({ homeAssistantEntity });
  }
  return void 0;
}

// src/matter/endpoints/legacy/switch/index.ts
import { OnOffPlugInUnitDevice as OnOffPlugInUnitDevice7 } from "@matter/main/devices";
var SwitchOnOffServer = OnOffServer().with("Lighting");
var SwitchEndpointType = OnOffPlugInUnitDevice7.with(
  BasicInformationServer,
  IdentifyServer,
  HomeAssistantEntityBehavior,
  SwitchOnOffServer
);
function SwitchDevice(homeAssistantEntity) {
  return SwitchEndpointType.set({ homeAssistantEntity });
}

// src/matter/endpoints/legacy/vacuum/index.ts
import { RoboticVacuumCleanerDevice } from "@matter/main/devices";

// src/matter/behaviors/rvc-run-mode-server.ts
import { RvcRunModeServer as Base17 } from "@matter/main/behaviors";
import { ModeBase } from "@matter/main/clusters/mode-base";
var RvcRunModeServerBase = class extends Base17 {
  async initialize() {
    const homeAssistant = await this.agent.load(HomeAssistantEntityBehavior);
    this.update(homeAssistant.entity);
    this.reactTo(homeAssistant.onChange, this.update);
    await super.initialize();
  }
  update(entity) {
    applyPatchState(this.state, {
      currentMode: this.state.config.getCurrentMode(entity.state, this.agent),
      supportedModes: this.state.config.getSupportedModes(
        entity.state,
        this.agent
      )
    });
  }
  changeToMode(request) {
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    switch (request.newMode) {
      case 1 /* Cleaning */:
        homeAssistant.callAction(this.state.config.start(void 0, this.agent));
        break;
      case 0 /* Idle */:
        homeAssistant.callAction(
          this.state.config.returnToBase(void 0, this.agent)
        );
        break;
      default:
        homeAssistant.callAction(this.state.config.pause(void 0, this.agent));
        break;
    }
    return {
      status: ModeBase.ModeChangeStatus.Success,
      statusText: "Successfully switched mode"
    };
  }
};
((RvcRunModeServerBase2) => {
  class State extends Base17.State {
    config;
  }
  RvcRunModeServerBase2.State = State;
})(RvcRunModeServerBase || (RvcRunModeServerBase = {}));
function RvcRunModeServer(config6) {
  return RvcRunModeServerBase.set({ config: config6 });
}

// src/matter/endpoints/legacy/vacuum/behaviors/vacuum-rvc-run-mode-server.ts
import { RvcRunMode } from "@matter/main/clusters";
var VacuumRvcRunModeServer = RvcRunModeServer({
  getCurrentMode: (entity) => [VacuumState.cleaning].includes(entity.state) ? 1 /* Cleaning */ : 0 /* Idle */,
  getSupportedModes: () => [
    {
      label: "Idle",
      mode: 0 /* Idle */,
      modeTags: [{ value: RvcRunMode.ModeTag.Idle }]
    },
    {
      label: "Cleaning",
      mode: 1 /* Cleaning */,
      modeTags: [{ value: RvcRunMode.ModeTag.Cleaning }]
    }
  ],
  start: () => ({ action: "vacuum.start" }),
  returnToBase: () => ({ action: "vacuum.return_to_base" }),
  pause: (_, agent) => {
    const supportedFeatures = agent.get(HomeAssistantEntityBehavior).entity.state.attributes.supported_features ?? 0;
    if (testBit(supportedFeatures, VacuumDeviceFeature.PAUSE)) {
      return { action: "vacuum.pause" };
    }
    return { action: "vacuum.stop" };
  }
});

// src/matter/endpoints/legacy/vacuum/behaviors/vacuum-on-off-server.ts
var VacuumOnOffServer = OnOffServer({
  isOn: (_, agent) => agent.get(VacuumRvcRunModeServer).state.currentMode === 1 /* Cleaning */,
  turnOn: () => ({ action: "vacuum.start" }),
  turnOff: () => ({ action: "vacuum.stop" })
}).with();

// src/matter/endpoints/legacy/vacuum/behaviors/vacuum-rvc-operational-state-server.ts
import { RvcOperationalState as RvcOperationalState3 } from "@matter/main/clusters";

// src/matter/behaviors/rvc-operational-state-server.ts
import { RvcOperationalStateServer as Base18 } from "@matter/main/behaviors/rvc-operational-state";
import { RvcOperationalState as RvcOperationalState2 } from "@matter/main/clusters/rvc-operational-state";
var OperationalState = RvcOperationalState2.OperationalState;
var ErrorState = RvcOperationalState2.ErrorState;
var RvcOperationalStateServerBase = class extends Base18 {
  async initialize() {
    const homeAssistant = await this.agent.load(HomeAssistantEntityBehavior);
    this.update(homeAssistant.entity);
    this.reactTo(homeAssistant.onChange, this.update);
    await super.initialize();
  }
  update(entity) {
    const operationalState = this.state.config.getOperationalState(
      entity.state,
      this.agent
    );
    const operationalStateList = Object.values(OperationalState).filter((id) => !Number.isNaN(+id)).map((id) => ({
      operationalStateId: id
    }));
    applyPatchState(this.state, {
      operationalState,
      operationalStateList,
      operationalError: {
        errorStateId: operationalState === OperationalState.Error ? ErrorState.Stuck : ErrorState.NoError
      }
    });
  }
  pause() {
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    homeAssistant.callAction(this.state.config.pause(void 0, this.agent));
    return {
      commandResponseState: {
        errorStateId: ErrorState.NoError
      }
    };
  }
  resume() {
    const homeAssistant = this.agent.get(HomeAssistantEntityBehavior);
    homeAssistant.callAction(this.state.config.resume(void 0, this.agent));
    return {
      commandResponseState: {
        errorStateId: ErrorState.NoError
      }
    };
  }
};
((RvcOperationalStateServerBase2) => {
  class State extends Base18.State {
    config;
  }
  RvcOperationalStateServerBase2.State = State;
})(RvcOperationalStateServerBase || (RvcOperationalStateServerBase = {}));
function RvcOperationalStateServer(config6) {
  return RvcOperationalStateServerBase.set({ config: config6 });
}

// src/matter/endpoints/legacy/vacuum/behaviors/vacuum-rvc-operational-state-server.ts
var VacuumRvcOperationalStateServer = RvcOperationalStateServer({
  getOperationalState(entity) {
    const state = entity.state;
    switch (state) {
      case VacuumState.docked:
        return RvcOperationalState3.OperationalState.Docked;
      case VacuumState.returning:
        return RvcOperationalState3.OperationalState.SeekingCharger;
      case VacuumState.cleaning:
        return RvcOperationalState3.OperationalState.Running;
      case VacuumState.paused:
      case VacuumState.idle:
        return RvcOperationalState3.OperationalState.Paused;
      default:
        return RvcOperationalState3.OperationalState.Error;
    }
  },
  pause: (_, agent) => {
    const supportedFeatures = agent.get(HomeAssistantEntityBehavior).entity.state.attributes.supported_features ?? 0;
    if (testBit(supportedFeatures, VacuumDeviceFeature.PAUSE)) {
      return { action: "vacuum.pause" };
    }
    return { action: "vacuum.stop" };
  },
  resume: () => ({
    action: "vacuum.start"
  })
});

// src/matter/endpoints/legacy/vacuum/index.ts
var VacuumEndpointType = RoboticVacuumCleanerDevice.with(
  BasicInformationServer,
  IdentifyServer,
  HomeAssistantEntityBehavior,
  VacuumRvcOperationalStateServer,
  VacuumRvcRunModeServer
);
function VacuumDevice(homeAssistantEntity) {
  if (homeAssistantEntity.entity.state === void 0) {
    return void 0;
  }
  const attributes4 = homeAssistantEntity.entity.state.attributes;
  const supportedFeatures = attributes4.supported_features ?? 0;
  let device = VacuumEndpointType.set({ homeAssistantEntity });
  if (testBit(supportedFeatures, VacuumDeviceFeature.START)) {
    device = device.with(VacuumOnOffServer);
  }
  return device;
}

// src/matter/endpoints/legacy/create-legacy-endpoint-type.ts
function createLegacyEndpointType(entity) {
  const domain = entity.entity_id.split(".")[0];
  const factory = deviceCtrs[domain];
  if (!factory) {
    return void 0;
  }
  return factory({ entity });
}
var deviceCtrs = {
  light: LightDevice,
  switch: SwitchDevice,
  lock: LockDevice,
  fan: FanDevice,
  binary_sensor: BinarySensorDevice,
  sensor: SensorDevice,
  cover: CoverDevice,
  climate: ClimateDevice,
  input_boolean: SwitchDevice,
  input_button: InputButtonDevice,
  button: ButtonDevice,
  automation: AutomationDevice,
  script: ScriptDevice,
  scene: SceneDevice,
  media_player: MediaPlayerDevice,
  humidifier: HumidifierDevice,
  vacuum: VacuumDevice
};

// src/matter/endpoints/legacy/legacy-endpoint.ts
var LegacyEndpoint = class _LegacyEndpoint extends EntityEndpoint {
  static async create(registry, entityId) {
    const deviceRegistry = registry.deviceOf(entityId);
    const state = registry.initialState(entityId);
    const entity = registry.entity(entityId);
    const payload = {
      entity_id: entityId,
      state,
      registry: entity,
      deviceRegistry
    };
    const type = createLegacyEndpointType(payload);
    if (!type) {
      return;
    }
    return new _LegacyEndpoint(type, entityId);
  }
  constructor(type, entityId) {
    super(type, entityId);
    this.flushUpdate = debounce2(this.flushPendingUpdate.bind(this), 50);
  }
  lastState;
  flushUpdate;
  async delete() {
    this.flushUpdate.clear();
    await super.delete();
  }
  async updateStates(states) {
    const state = states[this.entityId] ?? {};
    if (JSON.stringify(state) === JSON.stringify(this.lastState ?? {})) {
      return;
    }
    this.lastState = state;
    this.flushUpdate(state);
  }
  async flushPendingUpdate(state) {
    try {
      await this.construction.ready;
    } catch {
      return;
    }
    try {
      const current = this.stateOf(HomeAssistantEntityBehavior).entity;
      await this.setStateOf(HomeAssistantEntityBehavior, {
        entity: { ...current, state }
      });
    } catch (error) {
      if (error instanceof TransactionDestroyedError || error instanceof DestroyedDependencyError) {
        return;
      }
      throw error;
    }
  }
};

// src/services/home-assistant/api/subscribe-entities.ts
import crypto4 from "node:crypto";
import {
  getCollection
} from "home-assistant-js-websocket";
import { atLeastHaVersion } from "home-assistant-js-websocket/dist/util.js";
function processEvent(store, updates) {
  const state = { ...store.state };
  if (updates.a) {
    for (const entityId in updates.a) {
      const newState = updates.a[entityId];
      const last_changed = new Date(newState.lc * 1e3).toISOString();
      state[entityId] = {
        entity_id: entityId,
        state: newState.s,
        attributes: newState.a,
        context: typeof newState.c === "string" ? { id: newState.c, parent_id: null, user_id: null } : newState.c,
        last_changed,
        last_updated: newState.lu ? new Date(newState.lu * 1e3).toISOString() : last_changed
      };
    }
  }
  if (updates.r) {
    for (const entityId of updates.r) {
      delete state[entityId];
    }
  }
  if (updates.c) {
    for (const entityId in updates.c) {
      let entityState = state[entityId];
      if (!entityState) {
        console.warn("Received state update for unknown entity", entityId);
        continue;
      }
      entityState = { ...entityState };
      const { "+": toAdd, "-": toRemove } = updates.c[entityId];
      const attributesChanged = toAdd?.a || toRemove?.a;
      const attributes4 = attributesChanged ? { ...entityState.attributes } : entityState.attributes;
      if (toAdd) {
        if (toAdd.s !== void 0) {
          entityState.state = toAdd.s;
        }
        if (toAdd.c) {
          if (typeof toAdd.c === "string") {
            entityState.context = { ...entityState.context, id: toAdd.c };
          } else {
            entityState.context = { ...entityState.context, ...toAdd.c };
          }
        }
        if (toAdd.lc) {
          entityState.last_updated = entityState.last_changed = new Date(
            toAdd.lc * 1e3
          ).toISOString();
        } else if (toAdd.lu) {
          entityState.last_updated = new Date(toAdd.lu * 1e3).toISOString();
        }
        if (toAdd.a) {
          Object.assign(attributes4, toAdd.a);
        }
      }
      if (toRemove?.a) {
        for (const key of toRemove.a) {
          delete attributes4[key];
        }
      }
      if (attributesChanged) {
        entityState.attributes = attributes4;
      }
      state[entityId] = entityState;
    }
  }
  store.setState(state, true);
}
var subscribeUpdates = (conn, store, entityIds) => {
  if (entityIds && entityIds.length === 0) {
    return Promise.resolve(async () => {
    });
  }
  return conn.subscribeMessage((ev) => processEvent(store, ev), {
    type: "subscribe_entities",
    entity_ids: entityIds
  });
};
function createEntitiesHash(entityIds) {
  return crypto4.createHash("sha256").update(entityIds.join(",")).digest("hex").substring(0, 16);
}
var entitiesColl = (conn, entityIds) => {
  if (atLeastHaVersion(conn.haVersion, 2022, 4, 0)) {
    return getCollection(
      conn,
      `_ent_${createEntitiesHash(entityIds)}`,
      void 0,
      (conn2, store) => subscribeUpdates(conn2, store, entityIds)
    );
  }
  throw new Error(`Home Assistant version ${conn.haVersion} is not supported`);
};
var subscribeEntities = (conn, onChange, entityIds) => entitiesColl(conn, entityIds).subscribe(onChange);

// src/services/bridges/bridge-endpoint-manager.ts
var BridgeEndpointManager = class extends Service {
  constructor(client, registry, log) {
    super("BridgeEndpointManager");
    this.client = client;
    this.registry = registry;
    this.log = log;
    this.root = new AggregatorEndpoint2("aggregator");
  }
  root;
  entityIds = [];
  unsubscribe;
  async dispose() {
    this.stopObserving();
  }
  async startObserving() {
    this.stopObserving();
    if (!this.entityIds.length) {
      return;
    }
    this.unsubscribe = subscribeEntities(
      this.client.connection,
      (e) => this.updateStates(e),
      this.entityIds
    );
  }
  stopObserving() {
    this.unsubscribe?.();
    this.unsubscribe = void 0;
  }
  async refreshDevices() {
    this.registry.refresh();
    const endpoints = this.root.parts.map((p) => p);
    this.entityIds = this.registry.entityIds;
    const existingEndpoints = [];
    for (const endpoint of endpoints) {
      if (!this.entityIds.includes(endpoint.entityId)) {
        await endpoint.delete();
      } else {
        existingEndpoints.push(endpoint);
      }
    }
    for (const entityId of this.entityIds) {
      let endpoint = existingEndpoints.find((e) => e.entityId === entityId);
      if (!endpoint) {
        try {
          endpoint = await LegacyEndpoint.create(this.registry, entityId);
        } catch (e) {
          if (e instanceof InvalidDeviceError) {
            this.log.warn(
              `Invalid device detected. Entity: ${entityId} Reason: ${e.message}`
            );
            continue;
          } else {
            this.log.error(
              `Failed to create device ${entityId}. Error: ${e?.toString()}`
            );
            throw e;
          }
        }
        if (endpoint) {
          await this.root.add(endpoint);
        }
      }
    }
    if (this.unsubscribe) {
      this.startObserving();
    }
  }
  async updateStates(states) {
    const endpoints = this.root.parts.map((p) => p);
    for (const endpoint of endpoints) {
      await endpoint.updateStates(states);
    }
  }
};

// src/services/bridges/bridge-registry.ts
import { keys as keys2, pickBy as pickBy2, values as values3 } from "lodash-es";

// src/services/bridges/matcher/matches-entity-filter.ts
function testMatchers(matcher, device, entity) {
  return matcher.some((matcher2) => testMatcher(matcher2, device, entity));
}
function testMatcher(matcher, device, entity) {
  switch (matcher.type) {
    case "domain":
      return entity.entity_id.split(".")[0] === matcher.value;
    case "label":
      return !!entity?.labels && entity?.labels.includes(matcher.value);
    case "entity_category":
      return entity?.entity_category === matcher.value;
    case "platform":
      return entity?.platform === matcher.value;
    case "pattern":
      return patternToRegex(matcher.value).test(entity.entity_id);
    case "area":
      return (entity?.area_id ?? device?.area_id) === matcher.value;
  }
  return false;
}
function escapeRegExp(text) {
  return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
}
function patternToRegex(pattern) {
  const regex = pattern.split("*").map((part) => escapeRegExp(part)).join(".*");
  return new RegExp(`^${regex}$`);
}

// src/services/bridges/bridge-registry.ts
var BridgeRegistry = class {
  constructor(registry, dataProvider) {
    this.registry = registry;
    this.dataProvider = dataProvider;
    this.refresh();
  }
  get entityIds() {
    return keys2(this._entities);
  }
  _devices = {};
  _entities = {};
  _states = {};
  deviceOf(entityId) {
    const entity = this._entities[entityId];
    return this._devices[entity.device_id];
  }
  entity(entityId) {
    return this._entities[entityId];
  }
  initialState(entityId) {
    return this._states[entityId];
  }
  refresh() {
    this._entities = pickBy2(this.registry.entities, (entity) => {
      const device = this.registry.devices[entity.entity_id];
      const isHidden = this.isHiddenOrDisabled(
        this.dataProvider.featureFlags ?? {},
        entity
      );
      const matchesFilter = this.matchesFilter(
        this.dataProvider.filter,
        entity,
        device
      );
      return !isHidden && matchesFilter;
    });
    this._states = pickBy2(
      this.registry.states,
      (e) => !!this._entities[e.entity_id]
    );
    this._devices = pickBy2(
      this.registry.devices,
      (d) => values3(this._entities).map((e) => e.device_id).some((id) => d.id === id)
    );
  }
  isHiddenOrDisabled(featureFlags, entity) {
    const isDisabled = entity.disabled_by != null;
    const isHidden = !featureFlags?.includeHiddenEntities && entity.hidden_by != null;
    return isDisabled || isHidden;
  }
  matchesFilter(filter, entity, device) {
    if (filter.include.length > 0 && !testMatchers(filter.include, device, entity)) {
      return false;
    }
    if (filter.exclude.length > 0 && testMatchers(filter.exclude, device, entity)) {
      return false;
    }
    return true;
  }
};

// src/core/ioc/environment-base.ts
import { Environment as Environment2 } from "@matter/main";
var EnvironmentBase = class extends Environment2 {
  log;
  services = [];
  constructor(options) {
    super(options.id, options.parent);
    this.log = options.log;
  }
  async load(type) {
    const instance = this.get(type);
    if ("construction" in instance) {
      await instance.construction;
    }
    return instance;
  }
  set(type, instance) {
    if (this.isService(instance)) {
      this.services.push(instance);
    }
    return super.set(type, instance);
  }
  async dispose() {
    while (this.services.length > 0) {
      const service = this.services.pop();
      this.log.info(`Disposing ${service.serviceName}`);
      await service.dispose?.();
    }
  }
  isService(instance) {
    return "serviceName" in instance;
  }
};

// src/core/ioc/bridge-environment.ts
var BridgeEnvironment = class _BridgeEnvironment extends EnvironmentBase {
  static async create(parent, initialData) {
    const bridge = new _BridgeEnvironment(parent, initialData);
    await bridge.construction;
    return bridge;
  }
  construction;
  endpointManagerLogger;
  constructor(parent, initialData) {
    const loggerService = parent.get(LoggerService);
    const log = loggerService.get(`BridgeEnvironment / ${initialData.id}`);
    super({ id: initialData.id, parent, log });
    this.endpointManagerLogger = loggerService.get("BridgeEndpointManager");
    this.construction = this.init();
    this.set(BridgeDataProvider, new BridgeDataProvider(initialData));
  }
  async init() {
    this.set(
      BridgeRegistry,
      new BridgeRegistry(
        await this.load(HomeAssistantRegistry),
        this.get(BridgeDataProvider)
      )
    );
    this.set(
      BridgeEndpointManager,
      new BridgeEndpointManager(
        await this.load(HomeAssistantClient),
        this.get(BridgeRegistry),
        this.endpointManagerLogger
      )
    );
  }
};
var BridgeEnvironmentFactory = class extends BridgeFactory {
  constructor(parent) {
    super("BridgeEnvironmentFactory");
    this.parent = parent;
  }
  async create(initialData) {
    const env = await BridgeEnvironment.create(this.parent, initialData);
    class BridgeWithEnvironment extends Bridge {
      async dispose() {
        await super.dispose();
        await env.dispose();
      }
    }
    const bridge = new BridgeWithEnvironment(
      env,
      env.get(LoggerService),
      await env.load(BridgeDataProvider),
      await env.load(BridgeEndpointManager)
    );
    await bridge.initialize();
    return bridge;
  }
};

// src/core/ioc/app-environment.ts
var AppEnvironment = class _AppEnvironment extends EnvironmentBase {
  constructor(rootEnv, options) {
    const logger = rootEnv.get(LoggerService);
    super({
      id: "App",
      log: logger.get("AppContainer"),
      parent: rootEnv
    });
    this.options = options;
    this.construction = this.init();
  }
  static async create(rootEnv, options) {
    const app = new _AppEnvironment(rootEnv, options);
    await app.construction;
    return app;
  }
  construction;
  async init() {
    const logger = this.get(LoggerService);
    this.set(LoggerService, logger);
    this.set(AppStorage, new AppStorage(await this.load(StorageService2)));
    this.set(BridgeStorage, new BridgeStorage(await this.load(AppStorage)));
    this.set(
      HomeAssistantClient,
      new HomeAssistantClient(logger, this.options.homeAssistant)
    );
    this.set(
      HomeAssistantConfig,
      new HomeAssistantConfig(await this.load(HomeAssistantClient))
    );
    this.set(
      HomeAssistantActions,
      new HomeAssistantActions(logger, await this.load(HomeAssistantClient))
    );
    this.set(
      HomeAssistantRegistry,
      new HomeAssistantRegistry(
        await this.load(HomeAssistantClient),
        this.options.homeAssistant
      )
    );
    this.set(BridgeFactory, new BridgeEnvironmentFactory(this));
    this.set(
      BridgeService,
      new BridgeService(
        await this.load(BridgeStorage),
        await this.load(BridgeFactory),
        this.options.bridgeService
      )
    );
    this.set(
      WebApi,
      new WebApi(logger, await this.load(BridgeService), this.options.webApi)
    );
    this.runtime.add({
      [Symbol.asyncDispose]: () => this.dispose()
    });
  }
};

// src/commands/start/start-handler.ts
async function startHandler(startOptions, webUiDist) {
  Object.assign(globalThis, {
    WebSocket: globalThis.WebSocket ?? ws.WebSocket
  });
  const options = new Options({ ...startOptions, webUiDist });
  const rootEnv = configureDefaultEnvironment(options);
  const appEnvironment = await AppEnvironment.create(rootEnv, options);
  const bridgeService$ = appEnvironment.load(BridgeService);
  const webApi$ = appEnvironment.load(WebApi);
  const registry$ = appEnvironment.load(HomeAssistantRegistry);
  const initBridges = bridgeService$.then((b) => b.startAll());
  const initApi = webApi$.then((w) => w.start());
  const enableAutoRefresh = initBridges.then(() => Promise.all([registry$, bridgeService$])).then(([r, b]) => r.enableAutoRefresh(() => b.refreshAll()));
  await Promise.all([initBridges, initApi, enableAutoRefresh]);
}

// src/commands/start/start-options-builder.ts
import fs4 from "node:fs";
function startOptionsBuilder(yargs2) {
  return yargs2.version(false).config(
    "config",
    'Provide the path to a configuration JSON file, which can include all the other command options. You can use kebabcase ("log-level") or camelcase ("logLevel").',
    (configPath) => {
      if (configPath.trim() === "") {
        return {};
      }
      if (!fs4.existsSync(configPath)) {
        throw new Error(`Config file '${configPath}' does not exist!`);
      }
      return JSON.parse(fs4.readFileSync(configPath, "utf-8"));
    }
  ).option("log-level", {
    type: "string",
    choices: ["silly", "debug", "info", "notice", "warn", "error", "fatal"],
    default: "info"
  }).option("disable-log-colors", {
    type: "boolean",
    default: false
  }).option("storage-location", {
    type: "string",
    description: "Path to a directory where the application should store its data. Defaults to $HOME/.home-assistant-matter-hub"
  }).option("http-port", {
    alias: "web-port",
    type: "number",
    description: "Port used by the web application. 'http-port' is recommended, 'web-port' is deprecated and will be removed in the future.",
    default: 8482
  }).option("http-ip-whitelist", {
    type: "array",
    description: "Only allow the specified IPv4, IPv6 or CIDR. You can specify this option multiple times. When configured via ENV variables, you can only specify ONE value. Defaults to allow every IP address."
  }).option("mdns-network-interface", {
    type: "string",
    description: "Limit mDNS to this network interface"
  }).option("home-assistant-url", {
    type: "string",
    description: "The HTTP-URL of your Home Assistant URL"
  }).option("home-assistant-access-token", {
    type: "string",
    description: "A long-lived access token for your Home Assistant Instance"
  }).option("home-assistant-refresh-interval", {
    type: "number",
    description: "The refresh rate (in seconds) to detect new devices & entities or their configurations",
    default: 30
  }).option("http-auth-username", {
    type: "string",
    description: "Username for HTTP basic authentication (optional)"
  }).option("http-auth-password", {
    type: "string",
    description: "Password for HTTP basic authentication (optional)"
  }).demandOption(["home-assistant-url", "home-assistant-access-token"]);
}

// src/commands/start/start-command.ts
function startCommand(webDist) {
  return {
    command: "start",
    describe: "start the application",
    builder: startOptionsBuilder,
    handler: (args) => startHandler(args, webDist)
  };
}

// src/cli.ts
var dirname = import.meta.dirname ?? url.fileURLToPath(new URL(".", import.meta.url));
async function cli(argv) {
  const webDist = process.env.NODE_ENV === "development" ? void 0 : path4.join(dirname, "../frontend");
  const cli2 = yargs(hideBin(argv));
  cli2.env("HAMH_").scriptName("home-assistant-matter-hub").version().strict().recommendCommands().detectLocale(false).help().command(startCommand(webDist)).demandCommand().wrap(Math.min(140, cli2.terminalWidth())).parse();
}
await cli(process.argv);
export {
  cli
};
//# sourceMappingURL=cli.js.map
